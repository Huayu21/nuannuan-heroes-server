import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import zlib from "node:zlib";
import { createHash } from "node:crypto";
import { promisify } from "node:util";
import { DatabaseSync } from "node:sqlite";
import { languageRowRule } from "./src/Repos/Db3/Db3Reader.js";
import { Db3Repo } from "./src/Repos/Db3/Db3Repo.js";
import { GmCatalog } from "./src/Models/Gm/GmCatalog.js";
import { FishcatShops } from "./src/Models/Shop/FishcatShops.js";
import { ItemDye } from "./src/Models/Dye/ItemDye.js";

// heroes.db3.gz un-gzipped + the SQL below, built in RAM fresh every run; the built bytes are what the server reads and
// what the resource manifest serves.
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)));
const DB3_GZ = path.join(root, "..", "assets", "__hfs", "sqlite", "heroes.db3.gz");
// the zh-TW game text: an item's name is HEROES_ITEM_NAME_<CLASS>
const TW_GAME_TEXT = path.join(root, "..", "assets", "__hfs_tw", "resource", "localized_text", "taiwan", "heroes_text_taiwan.txt.gz");
// P2-01: the built db3 is cached on disk, keyed by the fingerprint of every input that shapes it (the source db3, the zh-TW
// game text, this file and the modules its build reads); an entry is reused only when its length and sha256 match
const DB3_CACHE_FORMAT = 1;
const DB3_CACHE_DIRECTORIES = [
    path.resolve(root, "..", "..", "Data", "server", "cache", "db3"),
    path.join(root, ".cache", "db3"),
];
const DB3_CACHE_INPUTS = [
    DB3_GZ,
    TW_GAME_TEXT,
    path.join(root, "db3.js"),
    path.join(root, "src", "Repos", "Db3", "Db3Reader.js"),
    path.join(root, "src", "Repos", "Db3", "Db3Repo.js"),
    path.join(root, "src", "Models", "Gm", "GmCatalog.js"),
    path.join(root, "src", "Models", "Shop", "FishcatShops.js"),
    path.join(root, "src", "Models", "Dye", "ItemDye.js"),
];
const ITEM_NAME_TOKEN_PREFIX = "HEROES_ITEM_NAME_";
// a name with Hangul was never localised for zh-TW
const HANGUL = /[\uAC00-\uD7A3]/;
const TW = Db3Repo.LANGUAGE_FEATURES.tw;
// the dressing room rows of a costume package db3 lists for zh-TW without one, as the existing zh-TW package rows are
const PACKAGE_ROW = Object.freeze({ category: Db3Repo.PACKAGE_CATEGORY, weight: 1, isCash: 1, isNew: 0 });
// the price of such a package without a zh-TW CustomizePriceInfo row (placeholders: no price source names one)
const PLACEHOLDER_PACKAGE_PRICE = Object.freeze({ price: 777, durationDays: -1, isEarnMileage: 0 });
// a costume piece a package gives: an item of an ItemClassInfo Category with this prefix, the package category itself excepted
const COSTUME_PIECE_CATEGORY_PREFIX = "AVATAR_";
// a recipe row's class: its item key without the [NAME:value] attributes
const ITEM_KEY_CLASS = /^[^[]+/;

/**
 * the colour channels (0-based) an item has: a dyeable item's (EquipItemInfo Dyeable) dye parts (ItemDye.isDyeablePart), a
 * channel any of its DyeableParts rows marks counting (the rows split by class); none for an item that is not dyeable
 * @param {DatabaseSync} db @returns {(itemClass: string) => (channel: number) => boolean}
 */
function colorChannelsOf(db) {
    const equipInfosByClass = Map.groupBy(db.prepare("SELECT ItemClass AS item_class, Dyeable AS dyeable, UseExColor AS use_ex_color FROM EquipItemInfo ORDER BY rowid;").all(), row => row.item_class);
    const partsByClass = Map.groupBy(db.prepare("SELECT ItemClass AS item_class, channel1, channel2, channel3, channel4, channel5, channel6 FROM DyeableParts ORDER BY rowid;").all(), row => row.item_class);
    return itemClass => {
        const equipInfos = equipInfosByClass.get(itemClass) ?? [];
        const isDyeable = equipInfos.some(row => row.dyeable === 1);
        const usesExtendedColours = equipInfos.some(row => row.use_ex_color === 1);
        const partRows = (partsByClass.get(itemClass) ?? [])
            .map(row => ({ channels: [row.channel1, row.channel2, row.channel3, row.channel4, row.channel5, row.channel6] }));
        const dyeablePartsList = partRows.length === 0 ? [undefined] : partRows;
        return channel => isDyeable && dyeablePartsList.some(dyeableParts => ItemDye.isDyeablePart(dyeableParts, channel, usesExtendedColours));
    };
}

/**
 * the fishcat's added shops (FishcatShops) into ShopInfo: one row per entry in list order after the shop's own rows, the entry's [KEY:value] parts kept in its
 * ItemClass, the shop's colours on the channels the item has, its price, no restriction, on for every language
 * @param {DatabaseSync} db
 */
function insertFishcatShops(db) {
    const insertEntry = db.prepare(`INSERT INTO ShopInfo (ShopID, "Order", ItemClass, Color1, Color2, Color3, Color4, Color5, Color6, Count, PriceItemClass, PriceCount,
    AppearQuestID, CharacterBind, ID, RestrictionResetTime, RestrictionPeriodDay, RestrictionCount, CharacterRestrictionID, GuildGradeRestrictionID, Feature)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, NULL, NULL, 0, 0, NULL, NULL, NULL);`);
    const C = FishcatShops;
    const channelsOf = colorChannelsOf(db);
    const nextOrderOf = db.prepare(`SELECT coalesce(max("Order") + 1, 0) AS nextOrder FROM ShopInfo WHERE ShopID = ?;`);
    db.exec("BEGIN;");
    try {
        for (const shop of C.SHOPS) {
            const { nextOrder } = nextOrderOf.get(shop.shopKey);
            shop.items.forEach((itemClass, at) => insertEntry.run(shop.shopKey, nextOrder + at, itemClass, ...C.colorsOf(shop, channelsOf(itemClass)),
                C.COUNT, C.PRICE_ITEM_CLASS, C.PRICE, C.CHARACTER_BIND));
        }
        db.exec("COMMIT;");
    } catch (error) {
        db.exec("ROLLBACK;");
        throw error;
    }
}

// the SQL below, the zh-TW costume packages with their pieces and the fishcat's shops, into an opened db3
async function completeDb3Async(db) {
    db.exec(SQL);
    const contentsRepo = new Db3Repo(Buffer.from(db.serialize()), "tw");
    try {
        const piecesByPackage = await costumePiecesByPackageAsync(contentsRepo);
        insertCostumePackages(db, GmCatalog.textByTokenOf(zlib.gunzipSync(fs.readFileSync(TW_GAME_TEXT))), piecesByPackage);
        relistPackagePieces(db, piecesByPackage);
    } finally {
        contentsRepo.close();
    }
    insertFishcatShops(db);
}

/**
 * the costume pieces each package gives (Db3Repo.selectPackageContentsAsync, nested recipes walked), in recipe order without repeats:
 * the rows whose class is of a COSTUME_PIECE_CATEGORY_PREFIX category other than the package category
 * @param {Db3Repo} db3Repo @returns {Promise<Map<string, { itemClass: string, category: string }[]>>}
 */
async function costumePiecesByPackageAsync(db3Repo) {
    const categoryOf = new Map((await db3Repo.selectItemClassesAsync()).map(row => [row.item_class_key, row.category]));
    const isPieceCategory = category => category !== undefined && category.startsWith(COSTUME_PIECE_CATEGORY_PREFIX) && category !== Db3Repo.PACKAGE_CATEGORY;
    const itemClassesOf = rows => rows.flatMap(row => (row.nested === null ? [row.item_key.match(ITEM_KEY_CLASS)[0]] : itemClassesOf(row.nested)));
    const piecesByPackage = new Map();
    for (const [packageClass, contents] of await db3Repo.selectPackageContentsAsync()) {
        const pieces = [...new Set(itemClassesOf(contents.rows))].filter(itemClass => isPieceCategory(categoryOf.get(itemClass)))
            .map(itemClass => ({ itemClass, category: categoryOf.get(itemClass) }));
        piecesByPackage.set(packageClass, pieces);
    }
    return piecesByPackage;
}

/** the sha256 of a file's bytes (streamed) @param {string} filename @returns {Promise<string>} */
function sha256FileAsync(filename) {
    return new Promise((resolve, reject) => {
        const hash = createHash("sha256");
        const stream = fs.createReadStream(filename);
        stream.on("error", reject);
        stream.on("data", chunk => hash.update(chunk));
        stream.on("end", () => resolve(hash.digest("hex")));
    });
}

/** the cache fingerprint: the format and every input's sha256, in a fixed order @returns {Promise<string>} */
async function db3CacheFingerprintAsync() {
    const hash = createHash("sha256");
    hash.update(`db3-cache-format:${DB3_CACHE_FORMAT}\n`);
    for (const filename of DB3_CACHE_INPUTS) {
        hash.update(path.relative(root, filename).replaceAll("\\", "/"));
        hash.update(":");
        hash.update(await sha256FileAsync(filename));
        hash.update("\n");
    }
    return hash.digest("hex");
}

/** the cached build for this fingerprint, or null when there is none (or it fails its length/sha256 check) @param {string} fingerprint @returns {Promise<{ bytes: Buffer, file: string } | null>} */
async function readDb3CacheAsync(fingerprint) {
    for (const directory of DB3_CACHE_DIRECTORIES) {
        const dataFile = path.join(directory, `db3-${fingerprint}.bin`);
        const metaFile = path.join(directory, `db3-${fingerprint}.json`);
        try {
            const meta = JSON.parse(await fs.promises.readFile(metaFile, "utf8"));
            if (meta.fingerprint !== fingerprint) continue;
            const bytes = await fs.promises.readFile(dataFile);
            if (bytes.length !== meta.size) continue;
            if (createHash("sha256").update(bytes).digest("hex") !== meta.sha256) continue;
            return { bytes, file: dataFile };
        } catch {
            // missing or unreadable: try the next directory
        }
    }
    return null;
}

/** writes the build into the first writable cache directory (temp file + rename) @param {string} fingerprint @param {Buffer} bytes @returns {Promise<string | null>} the cache file written, or null */
async function writeDb3CacheAsync(fingerprint, bytes) {
    const meta = JSON.stringify({ fingerprint, size: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex"), createdAt: new Date().toISOString() });
    for (const directory of DB3_CACHE_DIRECTORIES) {
        const dataFile = path.join(directory, `db3-${fingerprint}.bin`);
        const metaFile = path.join(directory, `db3-${fingerprint}.json`);
        try {
            await fs.promises.mkdir(directory, { recursive: true });
            const dataTemp = `${dataFile}.tmp-${process.pid}`;
            await fs.promises.writeFile(dataTemp, bytes);
            await fs.promises.rename(dataTemp, dataFile);
            const metaTemp = `${metaFile}.tmp-${process.pid}`;
            await fs.promises.writeFile(metaTemp, meta, "utf8");
            await fs.promises.rename(metaTemp, metaFile);
            return dataFile;
        } catch {
            // not writable: try the next directory
        }
    }
    return null;
}

/**
 * P2-02: the gzip transfer bytes of the built db3, cached on disk beside the build cache as db3-<sha256 of the built bytes>.gz
 * (with a .json meta); generated once and then streamed from the file, so a restart does not recompress the 107MB build
 * @param {Buffer} db3Bytes @returns {Promise<string | null>} the gzip file path, null = no writable cache directory (the caller keeps the bytes in memory)
 */
export async function db3GzipFileAsync(db3Bytes) {
    const gzipAsync = promisify(zlib.gzip);
    const sha256 = createHash("sha256").update(db3Bytes).digest("hex");
    const name = `db3-${sha256}.gz`;
    for (const directory of DB3_CACHE_DIRECTORIES) {
        const dataFile = path.join(directory, name);
        const metaFile = `${dataFile}.json`;
        try {
            const meta = JSON.parse(await fs.promises.readFile(metaFile, "utf8"));
            const stat = await fs.promises.stat(dataFile);
            if (meta.sha256 === sha256 && stat.size === meta.gzipSize) return dataFile;
        } catch {
            // not cached here yet: generate below
        }
        try {
            await fs.promises.mkdir(directory, { recursive: true });
            const gz = await gzipAsync(db3Bytes);
            const temp = `${dataFile}.tmp-${process.pid}`;
            await fs.promises.writeFile(temp, gz);
            await fs.promises.rename(temp, dataFile);
            await fs.promises.writeFile(metaFile, JSON.stringify({ sha256, size: db3Bytes.length, gzipSize: gz.length, createdAt: new Date().toISOString() }), "utf8");
            return dataFile;
        } catch {
            // not writable: try the next directory
        }
    }
    return null;
}

/**
 * the db3, built in RAM; P2-01: the built bytes are cached on disk under Data\server\cache\db3 (or server\.cache\db3) and
 * reused on the next start while the inputs (the source db3, the zh-TW text, the build code) are unchanged
 * @param {{ logger?: { log: (message: string) => void }, onCacheFile?: (file: string) => void }} [options] onCacheFile: told the cache file path (P2-02: Db3Repo opens the bytes from it)
 * @returns {Promise<Buffer>}
 */
export async function buildDb3Async({ logger, onCacheFile } = {}) {
    const started = performance.now();
    let fingerprint = null;
    try {
        fingerprint = await db3CacheFingerprintAsync();
    } catch (error) {
        logger?.log(`db3 cache: fingerprint failed (${error.message}), building without cache`);
    }
    if (fingerprint !== null) {
        const cached = await readDb3CacheAsync(fingerprint);
        if (cached !== null) {
            logger?.log(`db3 cache: hit db3-${fingerprint.slice(0, 16)} (${cached.bytes.length} bytes, ${(performance.now() - started).toFixed(1)}ms)`);
            onCacheFile?.(cached.file);
            return cached.bytes;
        }
        logger?.log(`db3 cache: miss db3-${fingerprint.slice(0, 16)}, building`);
    }
    const db = new DatabaseSync(":memory:");
    let bytes;
    try {
        db.deserialize(zlib.gunzipSync(await fs.promises.readFile(DB3_GZ)));
        await completeDb3Async(db);
        bytes = Buffer.from(db.serialize());
    } finally {
        db.close();
    }
    if (fingerprint !== null) {
        const written = await writeDb3CacheAsync(fingerprint, bytes);
        logger?.log(written !== null ? `db3 cache: stored ${written} (${bytes.length} bytes)` : "db3 cache: store failed, continuing with the in-memory build");
        if (written !== null) onCacheFile?.(written);
    }
    return bytes;
}

/**
 * every zh-TW costume package (ItemClassInfo Category AVATAR_PACKAGE, on for zh-TW, named in the zh-TW game text) into the
 * dressing room: a CustomizeItemInfo zh-TW row for each package without one (Order after every zh-TW package row, newest
 * first = ItemClassInfo rowid descending), each led by a row of every costume piece it gives that has none yet (the pieces just
 * before their package, as the zh-TW package rows are), a CustomizePriceInfo zh-TW row (PLACEHOLDER_PACKAGE_PRICE) for each such
 * package and piece without a price. Rows already there stay as they are
 * @param {DatabaseSync} db @param {Map<string, string>} textByToken
 * @param {Map<string, { itemClass: string, category: string }[]>} piecesByPackage
 */
function insertCostumePackages(db, textByToken, piecesByPackage) {
    const isOn = twRowRuleOf(db);
    const isNamed = itemClass => {
        const name = textByToken.get(ITEM_NAME_TOKEN_PREFIX + itemClass.toUpperCase());
        return name !== undefined && !HANGUL.test(name);
    };
    const firstOn = new Map();
    for (const row of db.prepare("SELECT rowid AS row_id, ItemClass AS item_class, Feature AS feature FROM ItemClassInfo WHERE Category = ? ORDER BY rowid;").all(PACKAGE_ROW.category)) {
        if (isOn(row.feature) && !firstOn.has(row.item_class)) firstOn.set(row.item_class, row.row_id);
    }
    const packages = [...firstOn].filter(([itemClass]) => isNamed(itemClass)).toSorted((a, b) => b[1] - a[1]).map(([itemClass]) => itemClass);
    const listed = new Set(db.prepare("SELECT ItemClass AS item_class, Feature AS feature FROM CustomizeItemInfo WHERE CashShopType = ?;").all(TW.cashShopType)
        .filter(row => isOn(row.feature)).map(row => row.item_class));
    const priced = new Set(db.prepare("SELECT ItemClass AS item_class, Feature AS feature FROM CustomizePriceInfo WHERE CashShopType = ?;").all(TW.cashShopType)
        .filter(row => isOn(row.feature)).map(row => row.item_class));
    const { lastOrder } = db.prepare(`SELECT max("Order") AS lastOrder FROM CustomizeItemInfo WHERE CashShopType = ? AND Category LIKE ?;`).get(TW.cashShopType, `${COSTUME_PIECE_CATEGORY_PREFIX}%`);
    const insertItem = db.prepare(`INSERT INTO CustomizeItemInfo (Category, "Order", ItemClass, Weight, IsCash, IsNew, Description, CashShopType, Feature) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL);`);
    const insertPrice = db.prepare("INSERT INTO CustomizePriceInfo (ItemClass, Duration, Price, IsEarnMileage, CashShopType, Feature) VALUES (?, ?, ?, ?, ?, NULL);");
    db.exec("BEGIN;");
    try {
        let order = lastOrder;
        const listedRows = [];
        for (const itemClass of packages.filter(itemClass => !listed.has(itemClass))) {
            for (const piece of piecesByPackage.get(itemClass) ?? []) {
                if (listed.has(piece.itemClass)) continue;
                listed.add(piece.itemClass);
                order += 1;
                insertItem.run(piece.category, order, piece.itemClass, PACKAGE_ROW.weight, PACKAGE_ROW.isCash, PACKAGE_ROW.isNew, ITEM_NAME_TOKEN_PREFIX + piece.itemClass, TW.cashShopType);
                listedRows.push(piece.itemClass);
            }
            order += 1;
            insertItem.run(PACKAGE_ROW.category, order, itemClass, PACKAGE_ROW.weight, PACKAGE_ROW.isCash, PACKAGE_ROW.isNew, ITEM_NAME_TOKEN_PREFIX + itemClass, TW.cashShopType);
            listedRows.push(itemClass);
        }
        for (const itemClass of [...packages, ...listedRows].filter(itemClass => !priced.has(itemClass))) {
            priced.add(itemClass);
            insertPrice.run(itemClass, PLACEHOLDER_PACKAGE_PRICE.durationDays, PLACEHOLDER_PACKAGE_PRICE.price, PLACEHOLDER_PACKAGE_PRICE.isEarnMileage, TW.cashShopType);
        }
        db.exec("COMMIT;");
    } catch (error) {
        db.exec("ROLLBACK;");
        throw error;
    }
}

/**
 * the zh-TW costume rows (CustomizeItemInfo, on for zh-TW, a COSTUME_PIECE_CATEGORY_PREFIX category) listed again past every
 * zh-TW Order, in their Order: every package led by a row of each costume piece it gives (owner ruling
 * 2026-12-15) - a piece's own row where one is still free, else a copy of its first row, else a new row priced
 * PLACEHOLDER_PACKAGE_PRICE - and a piece row no package takes where it stood
 * @param {DatabaseSync} db @param {Map<string, { itemClass: string, category: string }[]>} piecesByPackage
 */
function relistPackagePieces(db, piecesByPackage) {
    const isOn = twRowRuleOf(db);
    const rows = db.prepare(`SELECT rowid AS row_id, Category AS category, ItemClass AS item_class, Feature AS feature FROM CustomizeItemInfo WHERE CashShopType = ? AND Category LIKE ? ORDER BY "Order", rowid;`)
        .all(TW.cashShopType, `${COSTUME_PIECE_CATEGORY_PREFIX}%`).filter(row => isOn(row.feature));
    const freeRowsByClass = Map.groupBy(rows.filter(row => row.category !== PACKAGE_ROW.category), row => row.item_class);
    const firstRowByClass = new Map([...freeRowsByClass].map(([itemClass, classRows]) => [itemClass, classRows[0]]));
    const placesByPackageRow = new Map();
    const takenRowIds = new Set();
    for (const row of rows.filter(candidate => candidate.category === PACKAGE_ROW.category)) {
        placesByPackageRow.set(row.row_id, (piecesByPackage.get(row.item_class) ?? []).map(piece => {
            const free = freeRowsByClass.get(piece.itemClass)?.shift();
            if (free !== undefined) {
                takenRowIds.add(free.row_id);
                return { rowId: free.row_id };
            }
            const first = firstRowByClass.get(piece.itemClass);
            return first === undefined ? { piece } : { copyOf: first.row_id };
        }));
    }
    const priced = new Set(db.prepare("SELECT ItemClass AS item_class, Feature AS feature FROM CustomizePriceInfo WHERE CashShopType = ?;").all(TW.cashShopType)
        .filter(row => isOn(row.feature)).map(row => row.item_class));
    const setOrder = db.prepare(`UPDATE CustomizeItemInfo SET "Order" = ? WHERE rowid = ?;`);
    const copyRow = db.prepare(`INSERT INTO CustomizeItemInfo (Category, "Order", ItemClass, Weight, IsCash, IsNew, Description, CashShopType, Feature)
SELECT Category, ?, ItemClass, Weight, IsCash, IsNew, Description, CashShopType, Feature FROM CustomizeItemInfo WHERE rowid = ?;`);
    const insertItem = db.prepare(`INSERT INTO CustomizeItemInfo (Category, "Order", ItemClass, Weight, IsCash, IsNew, Description, CashShopType, Feature) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL);`);
    const insertPrice = db.prepare("INSERT INTO CustomizePriceInfo (ItemClass, Duration, Price, IsEarnMileage, CashShopType, Feature) VALUES (?, ?, ?, ?, ?, NULL);");
    db.exec("BEGIN;");
    try {
        let order = db.prepare(`SELECT max("Order") AS lastOrder FROM CustomizeItemInfo WHERE CashShopType = ?;`).get(TW.cashShopType).lastOrder + 1;
        const place = ({ rowId, copyOf, piece }) => {
            if (rowId !== undefined) setOrder.run(order, rowId);
            else if (copyOf !== undefined) copyRow.run(order, copyOf);
            else {
                insertItem.run(piece.category, order, piece.itemClass, PACKAGE_ROW.weight, PACKAGE_ROW.isCash, PACKAGE_ROW.isNew, ITEM_NAME_TOKEN_PREFIX + piece.itemClass, TW.cashShopType);
                if (!priced.has(piece.itemClass)) {
                    priced.add(piece.itemClass);
                    insertPrice.run(piece.itemClass, PLACEHOLDER_PACKAGE_PRICE.durationDays, PLACEHOLDER_PACKAGE_PRICE.price, PLACEHOLDER_PACKAGE_PRICE.isEarnMileage, TW.cashShopType);
                }
            }
            order += 1;
        };
        for (const row of rows) {
            if (row.category === PACKAGE_ROW.category) {
                for (const piecePlace of placesByPackageRow.get(row.row_id)) place(piecePlace);
                place({ rowId: row.row_id });
            } else if (!takenRowIds.has(row.row_id)) {
                place({ rowId: row.row_id });
            }
        }
        db.exec("COMMIT;");
    } catch (error) {
        db.exec("ROLLBACK;");
        throw error;
    }
}

/** whether a zh-TW row's Feature is on (FeatureMatrix, the zh-TW column) @param {DatabaseSync} db @returns {(feature: string | null) => boolean} */
function twRowRuleOf(db) {
    const features = db.prepare(`SELECT Feature AS feature, "${TW.column}" AS value FROM FeatureMatrix;`).all()
        .map(row => ({ feature: row.feature, is_on: row.value !== null && row.value !== "" }));
    return languageRowRule(features, TW.marks);
}

const SQL = `
UPDATE MonsterInfo
SET HP1 = 200000, HP2 = 200000, HP3 = 200000, HP4 = 200000
--WHERE Class IN ('npc_dullahan','npc_romel','npc_medusa','npc_unknown_giant','npc_garvan');
WHERE Class IN ('npc_dullahan','npc_romel','npc_medusa','npc_unknown_giant');

UPDATE StatusEffectGroupInfo SET
Duration=600,RemoveOnDeath=0,RemoveOnSectorChange=0,IsCurse=0,
Effect1='freeze_player',Effect1_Arg1=30,Effect1_Arg2=0,Effect1_Arg3=0,
Effect2='basic_poison1',Effect2_Arg1=500,Effect2_Arg2=0,Effect2_Arg3=0,
Effect3='super_armor',Effect3_Arg1=0,Effect3_Arg2=0,Effect3_Arg3=0
WHERE Type IN (
'freeze_player_second_1',
'freeze_player_second_3',
'freeze_player_second_5',
'freeze_dullahan_player'
);

UPDATE StatusEffectGroupInfo SET
Duration=600,RemoveOnDeath=0,RemoveOnSectorChange=0,IsCurse=0
WHERE Type IN (
'status_medusa_player_stone'
);


UPDATE FeatureMatrix SET "ZH-TW"='2.03.02',"ZH-TW-X-GM"='2.03.02' WHERE Feature='Arena';
UPDATE FeatureMatrix SET "ZH-TW"='2.01.03',"ZH-TW-X-GM"='2.01.03' WHERE Feature='DeathMatch';
UPDATE FeatureMatrix SET "ZH-TW"='2.02.01',"ZH-TW-X-GM"='2.02.01' WHERE Feature='DeathMatch_Guild_Off';
UPDATE FeatureMatrix SET "ZH-TW"='2.02.01',"ZH-TW-X-GM"='2.02.01' WHERE Feature='DeathMatch_Limited_Off';
UPDATE FeatureMatrix SET "ZH-TW"='1.06',"ZH-TW-X-GM"='1.06' WHERE Feature='FreeMatch';
UPDATE FeatureMatrix SET "ZH-TW"='2.01.03',"ZH-TW-X-GM"='2.01.03' WHERE Feature='GodMatch';
UPDATE FeatureMatrix SET "ZH-TW"='4.20.00',"ZH-TW-X-GM"='4.20.00' WHERE Feature='PvP_Tournament';
UPDATE FeatureMatrix SET "ZH-TW"='3.01.00',"ZH-TW-X-GM"='3.01.00' WHERE Feature='Pvp_Launch';
UPDATE FeatureMatrix SET "ZH-TW"='1',"ZH-TW-X-GM"='1' WHERE Feature='Sportsday_Match';
UPDATE FeatureMatrix SET "ZH-TW"='2.02.02',"ZH-TW-X-GM"='2.02.02' WHERE Feature='UI_PvPButton';


-- toy1: tail avatar, copied from the fox tail row then re-keyed (the copy lands at max rowid; never touch the fox row itself).
-- The model rides the "1627" block in scripts/player_costume.txt (models/toys/toy1.mdl); the name/desc ride cfg_localized_texts.
INSERT INTO ItemClassInfo SELECT * FROM ItemClassInfo WHERE ItemClass = 'fox_winter_tail';
UPDATE ItemClassInfo SET
ItemClass='toy1',
Icon='eq_pillar_power',
ExtraData='toy1'
WHERE rowid = (SELECT max(rowid) FROM ItemClassInfo);

INSERT INTO EquipItemInfo SELECT * FROM EquipItemInfo WHERE ItemClass = 'fox_winter_tail';
UPDATE EquipItemInfo SET
ItemClass='toy1',
CostumeType=1627,
Res_Critical=-333,
ATK_Speed=-99,
WILL=-999,
DEX=-999,
STR=-999,
INT=-999,
STAMINA=-99,
LUCK=-999
WHERE rowid = (SELECT max(rowid) FROM EquipItemInfo);

UPDATE EquipItemInfo SET
ATK=99999,
MATK=99999,
Critical=999,
Balance=999,
Immunity=999,
ATK_Absolute=99999,
ATK_LimitOver=99999,
ATK_Speed=99
WHERE ItemClass = 'epaulet_event_cat_202306_global';

-- the top attack and defence awakening potions: usable by every class, a quick slot holds up to 999 of each (the stimulants'
-- QuickSlotMaxStack; theirs is 0), each its own quick slot group
UPDATE ItemClassInfo SET ClassRestriction='all', QuickSlotMaxStack=999
WHERE ItemClass IN ('awakening_atk_potion_lvl3', 'awakening_def_potion_lvl3');
INSERT INTO ConsumableGroupInfo (GroupID, GroupItemClass, Feature)
SELECT (SELECT max(GroupID) FROM ConsumableGroupInfo) + 1, 'awakening_atk_potion_lvl3', NULL;
INSERT INTO ConsumableClassInfo (GroupID, ItemClass)
SELECT GroupID, GroupItemClass FROM ConsumableGroupInfo WHERE GroupItemClass = 'awakening_atk_potion_lvl3';
INSERT INTO ConsumableGroupInfo (GroupID, GroupItemClass, Feature)
SELECT (SELECT max(GroupID) FROM ConsumableGroupInfo) + 1, 'awakening_def_potion_lvl3', NULL;
INSERT INTO ConsumableClassInfo (GroupID, ItemClass)
SELECT GroupID, GroupItemClass FROM ConsumableGroupInfo WHERE GroupItemClass = 'awakening_def_potion_lvl3';
`;
