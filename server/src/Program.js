import http from "node:http";
import https from "node:https";
import net from "node:net";
import dgram from "node:dgram";
import { Readable } from "node:stream";
import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import { createHash } from "node:crypto";
import { gunzipSync, gzip } from "node:zlib";
import { promisify } from "node:util";
import { StartupHandler } from "./Handlers/StartupHandler.js";
import { ActivityManager } from "./Models/Activity/ActivityManager.js";

import { HttpController, HttpRange } from "./Controllers/Http/HttpController.js";
import { tableCharId } from "./Models/Char/Ids.js";
import { GMApiController } from "./Controllers/Http/GMApiController.js";
import { UserService } from "./Services/User/UserService.js";
import { ShareService } from "./Services/Share/ShareService.js";
import { StaticContent } from "./Models/Share/StaticContent.js";
import { CashShopCatalog } from "./Models/Shop/CashShopCatalog.js";
import { GmGameText } from "./Models/Gm/GmGameText.js";
import { GmService } from "./Services/Gm/GmService.js";
import { RegsTCPController } from "./Controllers/TCP/Regs/RegsTCPController.js";
import { NmcoTCPController } from "./Controllers/TCP/Nmco/NmcoTCPController.js";
import { WorldTCPController } from "./Controllers/TCP/World/WorldTCPController.js";
import { VillageTCPController } from "./Controllers/TCP/Village/VillageTCPController.js";
import { CoordTCPController } from "./Controllers/TCP/Coord/CoordTCPController.js";
import { UserDsTCPController } from "./Controllers/TCP/UserDs/UserDsTCPController.js";

import { WorldService } from "./Services/World/WorldService.js";
import { NPC_SCRIPTS } from "./Models/Village/NpcScripts.js";
import { BattleService } from "./Services/Battle/BattleService.js";
import { CoordService } from "./Services/Battle/CoordService.js";
import { UdpMirrorService } from "./Services/Battle/UdpMirrorService.js";
import { CoordTopic } from "./Topics/Coord/CoordTopic.js";
import { MicroPlayTopic } from "./Topics/Coord/MicroPlayTopic.js";
import { UserDsTopic } from "./Topics/UserDs/UserDsTopic.js";

import { UserRepo } from "./Repos/User/UserRepo.js";
import { ItemRepo } from "./Repos/Item/ItemRepo.js";
import { ActivityRepo } from "./Repos/Activity/ActivityRepo.js";
import { CharRepo } from "./Repos/Char/CharRepo.js";
import { ShareRepo } from "./Repos/Share/ShareRepo.js";
import { StatRanking } from "./Models/Ranking/StatRanking.js";
import { BattleRepo } from "./Repos/Battle/BattleRepo.js";
import { EventRepo } from "./Repos/Event/EventRepo.js";
import { Db3Repo } from "./Repos/Db3/Db3Repo.js";
import { WorldTopic } from "./Topics/World/WorldTopic.js";
import { NmcoTopic } from "./Topics/Nmco/NmcoTopic.js";
import { TopicStore } from "./Topics/TopicStore.js";
import { PlacedObjectTopic } from "./Topics/Village/PlacedObjectTopic.js";
import { VillageTopic } from "./Topics/Village/VillageTopic.js";
import { HotSpringTopic } from "./Topics/Village/HotSpringTopic.js";
import { PartyTopic } from "./Topics/Party/PartyTopic.js";
import { FurnitureUseTopic } from "./Topics/Furniture/FurnitureUseTopic.js";
import { ItemIdTopic } from "./Topics/Item/ItemIdTopic.js";
import { CharService } from "./Services/Char/CharService.js";
import { PvpService } from "./Services/Pvp/PvpService.js";
import { PvpDsLauncher } from "./Services/Pvp/PvpDsLauncher.js";
import { PvpTopic } from "./Topics/Pvp/PvpTopic.js";
import { PvpModes } from "./Models/Pvp/PvpModes.js";
import { buildDb3Async, db3GzipFileAsync } from "../db3.js";
import { Cron } from "croner";
import { EvQueue } from "./Services/Sch/EvQueue.js";
import { SchService } from "./Services/Sch/SchService.js";
import { TodayMissionSystem } from "./Services/Sch/Systems/TodayMissionSystem.js";
import { AttendanceRaceSystem } from "./Services/Sch/Systems/AttendanceRaceSystem.js";
import { BattlePassSystem } from "./Services/Sch/Systems/BattlePassSystem.js";
import { OnlineTimeSystem } from "./Services/Sch/Systems/OnlineTimeSystem.js";
import { BattlePassOnlineSystem } from "./Services/Sch/Systems/BattlePassOnlineSystem.js";
import { VendingSystem } from "./Services/Sch/Systems/VendingSystem.js";
import { VvipGrantSystem } from "./Services/Sch/Systems/VvipGrantSystem.js";
import { EmotionActionSystem } from "./Services/Sch/Systems/EmotionActionSystem.js";

const gzipAsync = promisify(gzip);

export class Program {
    static LANGUAGES = Object.freeze(["en", "cn", "tw", "kr"]);
    static GAME_TEXT_PATH = path.join("resource", "localized_text", "taiwan", "heroes_text_taiwan.txt.gz");
    static RESOURCE_MANIFEST = "resources.json";
    // USER_DS = the userDS relay port; MIRROR (UDP) = the room mirror port 29036
    // (any port works, the coordination leg hands it out)
    static PORT = Object.freeze({ HTTP: 80, HTTPS: 443, REGS: 8913, NMCO: 47611, WORLD: 27015, VILLAGE: 27003, COORD: 27005, USER_DS: 28018, MIRROR: 29036 });
    // every port listens on all addresses; the LAN IP (runtime.bootHost()) is only what clients are told
    static LISTEN_HOST = "0.0.0.0";
    // the event scheduler's tick: every 5 seconds
    static SCH_TICK_PATTERN = "*/5 * * * * *";
    // the scheduler's minute tick (periodic work, no events): every minute at second 0
    static SCH_MINUTE_TICK_PATTERN = "0 * * * * *";
    // TLS SNI log lines are aggregated per name: the first hit of a window is logged at once, further hits only count,
    // and one summary line (window count + total count) is written when the window closes; beyond SNI_MAX_KEYS distinct
    // names the rest shares the "other" bucket
    static SNI_WINDOW_MS = 60000;
    static SNI_MAX_KEYS = 512;
    static SNI_OTHER_KEY = "(other)";
    // graceful shutdown (shutdownAsync): stop taking connections, wait this long at most for the client work already
    // received (the connection task chains, the world offline handlers, the scheduler), save the settings still pending,
    // close the database, then exit
    static SHUTDOWN_DRAIN_TIMEOUT_MS = 8000;
    static SHUTDOWN_CLOSE_TIMEOUT_MS = 5000;
    // a client logout: the frames it sent on the world connection just before the logout may still be on the wire
    static LOGOUT_SETTLE_MS = 400;
    static LOGOUT_DRAIN_TIMEOUT_MS = 3000;
    // a world connection closed without a logout (the client was killed or crashed): a reconnect this soon cancels the shutdown
    static CLIENT_GONE_GRACE_MS = 2000;
    // the static HTTP files, under their URL paths
    static PUBLIC_DIRECTORY = url.fileURLToPath(new URL("./public/", import.meta.url));
    // heroes.db3 and the game text of each language (GmGameText)
    static ASSETS_DIRECTORY = url.fileURLToPath(new URL("../../assets/", import.meta.url));
    // HTTPS certificate files (cert.pfx with this passphrase, cert.pem): a self-signed LAN certificate made by the README's
    // certificate step
    static CERT_PFX_FILE = "cert.pfx";
    static CERT_PEM_FILE = "cert.pem";
    static CERT_PFX_PASSPHRASE = "server_261001-lan-cert";
    // optional: without the file the server starts clean
    static DEV_FILE = new URL("./dev.js", import.meta.url);
    // the stored cash-shop catalog body the world lane serves (the catalog ask's answer);
    // an absent file = that ask answers nothing and the boot names it

    // gameDirectory = the game folder that holds srcds_x64.exe (the srcds working directory), null = PvP unavailable
    // db = the tables (PgliteDbServer); language = the game text GmGameText reads
    // bootStart = the monotonic origin of the boot timings (index.js); absent = this call starts the clock
    static async createAsync({ logger, runtime, db, certificatePemPath, gameDirectory, language, bootStart }) {
        const bootOrigin = bootStart ?? performance.now();
        // P1-15: each boot stage logs its own elapsed ms once done; a failing stage logs that it failed and rethrows
        const timed = async (stage, action) => {
            const start = performance.now();
            try {
                const result = await action();
                logger.log(`boot: ${stage} ${(performance.now() - start).toFixed(1)}ms`);
                return result;
            } catch (error) {
                logger.log(`boot: ${stage} failed after ${(performance.now() - start).toFixed(1)}ms`);
                throw error;
            }
        };
        // P2-02: the built bytes live in the cache file; Db3Repo reads them from there on each open instead of keeping the 107MB buffer
        let db3CacheFile = null;
        const db3Bytes = await timed("db3 build", () => buildDb3Async({ logger, onCacheFile: (file) => { db3CacheFile = file; } }));
        const [staticContents, gmText, resources, certificatePem, packageJson] = await Promise.all([
            timed("static contents", () => Program.loadStaticContentsAsync()),
            timed("game text", () => Program.loadGmGameTextAsync(language)),
            timed("resources manifest", () => Program.loadResourcesAsync(language, runtime.bootHost(), db3Bytes)),
            timed("certificate", () => fs.promises.readFile(certificatePemPath)),
            timed("version", () => fs.promises.readFile(new URL("../package.json", import.meta.url), "utf8")),
        ]);
        const version = JSON.parse(packageJson).version;
        return new Program({ logger, runtime, db, certificatePem, gameDirectory, language, db3Bytes, db3CacheFile, staticContents, gmText, resources, version, bootStart: bootOrigin });
    }

    static async loadStaticContentsAsync() {
        const contents = new Map();
        for (const [pathname, content_type, body] of StaticContent.BODIES) {
            contents.set(pathname, { content_type, content: Buffer.from(body, "utf8") });
        }
        const files = await Promise.all(StaticContent.FILES.map(async ([pathname, content_type, status, headers]) => {
            const content = await fs.promises.readFile(path.join(Program.PUBLIC_DIRECTORY, pathname));
            return [pathname, { content_type, status, headers, content }];
        }));
        for (const [pathname, content] of files) contents.set(pathname, content);
        return contents;
    }

    static async loadGmGameTextAsync(language) {
        const file = path.join(Program.ASSETS_DIRECTORY, "__hfs_" + language, Program.GAME_TEXT_PATH);
        return new GmGameText(gunzipSync(await fs.promises.readFile(file)));
    }

    /**
     * every resource as the launcher fetches it: P2-02 keeps only metadata (unpacked size and sha256, the gzip transfer flag)
     * and a way to open the wire bytes on demand - a file resource streams from assets/, the db3 from its gzip cache file
     * (db3GzipFileAsync), a template is rendered in memory; the manifest fields and the wire bytes are unchanged
     */
    static async loadResourcesAsync(language, serverIp, db3Bytes) {
        const manifest = JSON.parse(await fs.promises.readFile(path.join(Program.ASSETS_DIRECTORY, Program.RESOURCE_MANIFEST), "utf8"));
        const resources = new Map();
        for (const entry of [...(manifest.resources.shared ?? []), ...(manifest.resources[language] ?? [])]) {
            if (entry.db3 === true) {
                const sha256 = createHash("sha256").update(db3Bytes).digest("hex");
                const gzipFile = await db3GzipFileAsync(db3Bytes);
                // no writable cache directory: keep the gzip bytes in memory as before
                const gzipBuffer = gzipFile === null ? await gzipAsync(db3Bytes) : null;
                resources.set(entry.dst, {
                    isGzip: true, size: db3Bytes.length, sha256,
                    wireSizeAsync: async () => gzipFile !== null ? (await fs.promises.stat(gzipFile)).size : gzipBuffer.length,
                    openWireAsync: async (range) => gzipFile !== null
                        ? fs.createReadStream(gzipFile, HttpRange.optionsOf(range))
                        : Readable.from([HttpRange.slice(gzipBuffer, range)]),
                });
                continue;
            }
            const filename = path.join(Program.ASSETS_DIRECTORY, entry.src ?? entry.dst);
            const file = await fs.promises.readFile(filename);
            const isGzip = filename.endsWith(".gz");
            let bytes = isGzip ? gunzipSync(file) : file;
            if (entry.template) {
                bytes = Program.renderTemplate(file, isGzip, language, serverIp);
                resources.set(entry.dst, {
                    isGzip: false, size: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex"),
                    wireSizeAsync: async () => bytes.length,
                    openWireAsync: async (range) => Readable.from([HttpRange.slice(bytes, range)]),
                });
                continue;
            }
            resources.set(entry.dst, {
                isGzip, size: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex"),
                wireSizeAsync: async () => (await fs.promises.stat(filename)).size,
                openWireAsync: async (range) => fs.createReadStream(filename, HttpRange.optionsOf(range)),
            });
        }
        return resources;
    }

    /** a template resource's bytes: the file (gunzipped when .gz) with ${serverIp} and ${language} substituted @param {Buffer} file @param {boolean} isGzip @returns {Buffer} */
    static renderTemplate(file, isGzip, language, serverIp) {
        const text = (isGzip ? gunzipSync(file) : file).toString("utf8").replace(/\$\{(\w+)\}/g, (whole, name) =>
            name === "serverIp" ? (serverIp ?? "") : name === "language" ? language : whole);
        return Buffer.from(text, "utf8");
    }

    constructor({ logger, runtime, db, certificatePem, gameDirectory, language, db3Bytes, db3CacheFile, staticContents, gmText, resources, version, bootStart }) {
        this._language = language;
        this._logger = logger;
        this._runtime = runtime;
        // P1-15: boot timing origin (monotonic ms) and how many listeners are still to report ready
        this._bootStart = bootStart ?? performance.now();
        this._listenersPending = 0;
        this._sniHello = new Map();
        this._sniFailed = new Map();
        // graceful shutdown state: the database, the listeners and the background tasks to drain (shutdownAsync)
        this._db = db;
        this._servers = [];
        this._udpMirrorSocket = null;
        this._shutdownPromise = null;
        this._backgroundTasks = new Set();
        this._clientGoneTimer = null;

        // P2-02: with a db3 cache file the reader opens the bytes from the file on each use (no 107MB buffer kept); else the Buffer is passed as before
        const db3Repo = new Db3Repo(db3CacheFile ?? db3Bytes, language);
        const shareRepo = new ShareRepo(db, language);
        const eventRepo = new EventRepo(db);
        const userRepo = new UserRepo(db);
        const charRepo = new CharRepo(db);
        const itemRepo = new ItemRepo(db);
        const battleRepo = new BattleRepo(db);
        const activityRepo = new ActivityRepo(db);
        const nmcoTopic = new NmcoTopic({ logger, runtime });
        const worldTopic = new WorldTopic({ logger, runtime, nmcoTopic, topicStore: new TopicStore() });
        const villageTopic = new VillageTopic({ logger, worldTopic });
        this._villageTopic = villageTopic;
        const itemIdTopic = new ItemIdTopic();
        // rankings by stat type (StatRanking.STAT_TYPE): memory only, built at start (CharService.rebuildStatRankings2Async), never written to the tables
        const statRankings = [new StatRanking(StatRanking.CAPACITY), new StatRanking(StatRanking.CAPACITY)];

        this._nmcoTopic = nmcoTopic;
        this._worldTopic = worldTopic;
        this._itemIdTopic = itemIdTopic;
        this._itemRepo = itemRepo;
        this._charRepo = charRepo;
        this._shareRepo = shareRepo;
        this._eventRepo = eventRepo;
        this._battleRepo = battleRepo;
        this._db3Repo = db3Repo;
        this._gmText = gmText;

        const partyTopic = new PartyTopic({ subjectMembers: worldTopic.subjectMembers });
        partyTopic.onTransition(line => logger.log(line));
        const cashShopProducts = CashShopCatalog.productsByNo();
        logger.log(`cash shop products: ${cashShopProducts.size}`);
        const userService = new UserService({ logger, runtime, nmcoTopic, worldTopic, villageTopic, partyTopic, db, userRepo, charRepo, itemRepo, shareRepo, db3Repo, activityRepo });
        this._userService = userService;
        const hotSpringTopic = new HotSpringTopic();
        const evQueue = new EvQueue();
        const charService = new CharService({ logger, runtime, worldTopic, villageTopic, partyTopic, db, userRepo, charRepo, itemRepo, shareRepo, eventRepo, db3Repo, activityRepo, statRankings, evQueue });
        const placedObjectTopic = new PlacedObjectTopic();
        const worldService = new WorldService({ logger, runtime, worldTopic, villageTopic, placedObjectTopic, furnitureUseTopic: new FurnitureUseTopic(), hotSpringTopic, db, userRepo, charRepo, itemRepo, shareRepo, eventRepo, db3Repo, activityRepo, gameText: gmText, cashShopProducts, npcScripts: NPC_SCRIPTS, dev: null, evQueue });
        this._worldService = worldService;
        const microPlayTopic = new MicroPlayTopic();
        this._activitys = [];
        const battleService = new BattleService({ logger, runtime, worldTopic, partyTopic, microPlayTopic, userDsTopic: new UserDsTopic(), itemIdTopic, userDsRelayPort: Program.PORT.USER_DS, db, battleRepo, userRepo, charRepo, itemRepo, shareRepo, eventRepo, db3Repo, activityRepo, evQueue });
        this._schService = new SchService({
            evQueue,
            systems: [
                new TodayMissionSystem({ logger, db, charRepo, db3Repo, eventRepo, worldTopic }),
                new AttendanceRaceSystem({ logger, db, userRepo, eventRepo, activityRepo, db3Repo, worldTopic }),
                new BattlePassSystem({ logger, runtime, db, userRepo, eventRepo, db3Repo, worldTopic }),
                new VendingSystem({ logger, db3Repo, eventRepo }),
            ],
            minuteSystems: [
                new VvipGrantSystem({ logger, runtime, db, charRepo, itemRepo, db3Repo, activityRepo, worldTopic }),
                new EmotionActionSystem({ logger, eventRepo, worldTopic }),
                new OnlineTimeSystem({ logger, runtime, db, userRepo, eventRepo, activityRepo, db3Repo, worldTopic }),
                new BattlePassOnlineSystem({ logger, db, userRepo, eventRepo, db3Repo, worldTopic }),
            ],
            runtime,
        });
        // nothing PVP runs until a player registers (srcds and its channel-B listener start from the matching flow)
        const pvpService = new PvpService({
            logger, host: runtime.bootHost(), worldTopic, villageTopic, pvpTopic: new PvpTopic(),
            dsLauncher: new PvpDsLauncher({ logger, gameDirectory }), hostInfoDelayMs: PvpService.HOST_INFO_DELAY_MS, userRepo, charRepo, itemRepo, shareRepo, db3Repo,
        });
        this._charService = charService;
        if (gameDirectory) logger.log(`pvp ready: modes ${Object.keys(PvpModes).join(", ")}, dsIp ${runtime.bootHost()}, srcds cwd ${gameDirectory}`);
        else logger.log("pvp disabled: no game dir argument");
        this._udpMirrorService = new UdpMirrorService({ logger, runtime, microPlayTopic });
        this._coordService = new CoordService({ logger, runtime, nmcoTopic, worldTopic, coordTopic: new CoordTopic({ logger, worldTopic }), partyTopic, microPlayTopic, udpMirrorService: this._udpMirrorService, mirrorPort: Program.PORT.MIRROR });

        this._staticContents = staticContents;
        this._resources = resources;
        const shareService = new ShareService({ db, shareRepo, staticContents, resources, language, version, runtime, userRepo, charRepo, itemRepo, cashShopProducts });
        const gmService = new GmService({ logger, runtime, worldTopic, villageTopic, hotSpringTopic, db, shareRepo, gmText, userRepo, charRepo, itemRepo, staticContents, db3Repo, activityRepo, eventRepo, charService, battleService });
        this._gmService = gmService;
        this._httpController = new HttpController({
            logger, runtime, certificatePem, version, worldPort: Program.PORT.WORLD, userService, shareService,
        });
        this._gmApiController = new GMApiController({ logger, gmService });
        this._regsTCPController = new RegsTCPController({ logger, nmcoTopic });
        this._nmcoTCPController = new NmcoTCPController({
            logger, nmcoTopic, userService,
            drainClientAsync: (sn) => this._drainLogoutAsync(sn),
            onClientExit: (sn, reason) => this._onClientExit(sn, reason),
        });
        this._worldTCPController = new WorldTCPController({
            logger, runtime, worldTopic, userService, worldService, battleService, charService, pvpService,
            onWorldAttached: (sn) => this._onWorldAttached(sn),
            onClientGone: (sn) => this._onClientGone(sn),
        });
        this._villageTCPController = new VillageTCPController({ logger, villageTopic, worldService });
        this._coordTCPController = new CoordTCPController({ logger, coordService: this._coordService });
        this._userDsTCPController = new UserDsTCPController({ logger, runtime, battleService });
    }

    async initAsync() {
        await StartupHandler.loadDb3Async(this._db3Repo);
        await StartupHandler.loadShareAsync(this._shareRepo);
        this._logger.log(`client resources prepared: ${this._resources.size} files for language ${this._language}`);
        this._logger.log(`http static endpoints loaded: ${this._staticContents.size}`);
        await this._gmService.initAsync();
        this._logger.log(`gm data loaded: ${this._gmService.selectItemClasses().length} item classes, ${this._gmText.selectCharClasses().length} char classes`);
        await StartupHandler.loadEventsAsync(this._eventRepo);
        const enabledKeys = await StartupHandler.enabledActivityKeysAsync({ db3Repo: this._db3Repo, eventRepo: this._eventRepo }, this._runtime.nowUnixMs());
        const missingKeys = [];
        for (const key of enabledKeys) {
            if (ActivityManager.of(key) === null) {
                missingKeys.push(key);
                this._logger.debug(`activity ${key}: no class`);
            }
        }
        if (missingKeys.length > 0) this._logger.log(`activitys without class: ${missingKeys.length} (${missingKeys.join(", ")})`);
        const activitys = enabledKeys.map(key => ActivityManager.of(key)).filter(activity => activity !== null);
        this._activitys.push(...activitys);
        this._logger.log(`activitys enabled: ${activitys.length === 0 ? "none" : activitys.map(activity => activity.KEY).join(", ")}`);
        await StartupHandler.loadBattlesAsync(this._battleRepo);
        await this._charService.rebuildStatRankings2Async();
        this._itemIdTopic.reserve((await this._itemRepo.selectItemIdsAsync()).map(row => row.id.toString()));
        if (fs.existsSync(Program.DEV_FILE)) await (await import(Program.DEV_FILE.href)).startAsync({ worldService: this._worldService, gmService: this._gmService, villageTopic: this._villageTopic, db3Repo: this._db3Repo, language: this._language, logger: this._logger });
    }

    async startAsync({ pfxPath, passphrase }) {
        process.on("uncaughtException", (error) => {
            this._logger.logError("uncaught (fatal exit)", error);
            process.exit(1);
        });
        process.on("unhandledRejection", (reason) => {
            this._logger.logError("unhandled rejection (fatal exit)", reason);
            process.exit(1);
        });
        // Ctrl+C / a service stop: the same graceful shutdown as a client exit (drain the client work, save the settings, close the database)
        for (const signal of ["SIGINT", "SIGTERM", "SIGBREAK"]) {
            process.on(signal, () => {
                this._logger.log(`state: ${signal} received -> shutdown`);
                void this.shutdownAsync(`signal ${signal}`);
            });
        }

        const initStart = performance.now();
        try {
            await this.initAsync();
            this._logger.log(`boot: init ${(performance.now() - initStart).toFixed(1)}ms`);
        } catch (error) {
            this._logger.log(`boot: init failed after ${(performance.now() - initStart).toFixed(1)}ms`);
            throw error;
        }
        this._schCron = new Cron(Program.SCH_TICK_PATTERN, { protect: true }, () => { this._trackBackground(this._schService.runAsync()); });
        this._schMinuteCron = new Cron(Program.SCH_MINUTE_TICK_PATTERN, { protect: true }, () => { this._trackBackground(this._schService.runMinuteAsync()); });

        const { LISTEN_HOST: host, PORT } = Program;
        const httpHandler = this._httpHandler();
        this._listen(http.createServer(httpHandler), host, PORT.HTTP);
        this._listen(this._httpsServer(pfxPath, passphrase, httpHandler), host, PORT.HTTPS);
        this._listen(this._netServer(this._regsTCPController.listen()), host, PORT.REGS);
        this._listen(this._netServer(this._nmcoTCPController.listen()), host, PORT.NMCO);
        this._listen(this._netServer(this._worldTCPController.listen()), host, PORT.WORLD);
        this._listen(this._netServer(this._villageTCPController.listen()), host, PORT.VILLAGE);
        this._listen(this._netServer(this._coordTCPController.listen()), host, PORT.COORD);
        this._listen(this._netServer(this._userDsTCPController.listen()), host, PORT.USER_DS);
        this._listenUdpMirror(host, PORT.MIRROR);
    }

    _httpHandler() {
        const answer = this._httpController.handle();
        return (req, res) => this._gmApiController.handles(req)
            ? void this._gmApiController.answerAsync(req, res)
            : answer(req, res);
    }

    _httpsServer(pfxPath, passphrase, httpHandler) {
        const logRequestedHost = (serverName, useDefaultCertificate) => {
            this._sniLog(this._sniHello, "hello", serverName, `https <- tls hello sni=${serverName}`);
            useDefaultCertificate(null, null);
        };
        const server = https.createServer(
            { pfx: fs.readFileSync(pfxPath), passphrase, SNICallback: logRequestedHost },
            httpHandler,
        );
        server.on("tlsClientError", (error, socket) => {
            const sni = socket.servername || "-";
            this._sniLog(this._sniFailed, "failed", sni, `https <- tls failed sni=${sni}: ${error.code ?? error.message}`);
        });
        return server;
    }

    // P1-05: one line for the first event of a key in the window, the rest of the window only counted, one summary
    // line when the window closes (or at the first event after it); the first line always keeps its own detail
    // (for a TLS failure that is the error code)
    _sniLog(state, kind, key, firstLine) {
        const now = Date.now();
        let bucket = key;
        let entry = state.get(bucket);
        if (entry === undefined && state.size >= Program.SNI_MAX_KEYS) {
            bucket = Program.SNI_OTHER_KEY;
            entry = state.get(bucket);
        }
        if (entry === undefined) {
            entry = { kind, bucket, windowStart: now, windowCount: 0, total: 0, timer: null };
            state.set(bucket, entry);
        } else if (now - entry.windowStart >= Program.SNI_WINDOW_MS) {
            this._flushSniLog(entry, now);
        }
        entry.windowCount += 1;
        entry.total += 1;
        if (entry.windowCount !== 1) return;
        this._logger.log(firstLine);
        entry.timer = setTimeout(() => {
            entry.timer = null;
            this._flushSniLog(entry, Date.now());
        }, Program.SNI_WINDOW_MS);
        if (typeof entry.timer.unref === "function") entry.timer.unref();
    }

    _flushSniLog(entry, now) {
        if (entry.timer !== null) {
            clearTimeout(entry.timer);
            entry.timer = null;
        }
        if (entry.windowCount > 1) {
            const seconds = Math.round(Program.SNI_WINDOW_MS / 1000);
            this._logger.log(`https <- tls ${entry.kind} sni=${entry.bucket} (${entry.windowCount} events in ${seconds}s window, total ${entry.total})`);
        }
        entry.windowStart = now;
        entry.windowCount = 0;
    }

    _netServer({ onConnect, onData, onEnd, onError, onClose }) {
        return net.createServer((socket) => {
            onConnect(socket);
            socket.on("data", (data) => onData(socket, data));
            socket.on("end", () => onEnd(socket));
            socket.on("error", (error) => onError(socket, error));
            socket.on("close", (hadError) => onClose(socket, hadError));
        });
    }

    _listenUdpMirror(host, port) {
        const socket = dgram.createSocket("udp4");
        this._udpMirrorSocket = socket;
        const start = performance.now();
        this._listenersPending += 1;
        this._udpMirrorService.bind(socket);
        socket.on("message", (datagram, remote) => {
            try {
                this._udpMirrorService.receive(datagram, remote, (entity, frame) => this._coordService.answerMirrorFrame(entity, frame));
            } catch (error) {
                this._logger.logError(`udp mirror <- ${remote.address}:${remote.port}`, error, datagram);
            }
        });
        socket.on("error", (error) => this._logger.logError(`udp mirror ${host}:${port}`, error));
        socket.bind(port, host, () => {
            this._logger.log(`listening on udp ${host}:${port}`);
            this._logger.log(`boot: listen udp ${port} ${(performance.now() - start).toFixed(1)}ms`);
            this._listenerReady();
        });
    }

    _listen(server, host, port) {
        const start = performance.now();
        this._listenersPending += 1;
        this._servers.push(server);
        server.listen(port, host, () => {
            this._logger.log(`listening on ${host}:${port}`);
            this._logger.log(`boot: listen ${port} ${(performance.now() - start).toFixed(1)}ms`);
            this._listenerReady();
        });
    }

    // P1-15: when the last listener reports ready the boot is complete: one total line from the monotonic origin
    _listenerReady() {
        this._listenersPending -= 1;
        if (this._listenersPending === 0) this._logger.log(`boot: startup complete ${(performance.now() - this._bootStart).toFixed(1)}ms`);
    }

    // ---- graceful shutdown: a client exit (logout, world connection closed) or a signal stops the server ----------------
    // order: stop the timers and the listeners, wait for the client work already received, write again the settings whose
    // save did not complete and log the persisted settings of the chars picked this run, close the database, exit

    /** idempotent: the first call runs the shutdown; the returned promise settles only when the process exits */
    shutdownAsync(reason) {
        if (this._shutdownPromise === null) this._shutdownPromise = this._shutdownOnceAsync(reason);
        return this._shutdownPromise;
    }

    async _shutdownOnceAsync(reason) {
        const startedAt = performance.now();
        this._logger.log(`state: server shutdown requested (${reason})`);
        if (this._clientGoneTimer !== null) {
            clearTimeout(this._clientGoneTimer);
            this._clientGoneTimer = null;
        }
        this._stopScheduling();
        this._stopListening();
        const drained = await Program.drainAsync(() => this._pendingWork(), Program.SHUTDOWN_DRAIN_TIMEOUT_MS);
        this._logger.log(`state: server shutdown drain ${drained ? "complete" : "timed out"} with ${this._pendingWork().length} task(s) pending after ${(performance.now() - startedAt).toFixed(1)}ms`);
        await this._saveSettingsBeforeExitAsync();
        const dbClosed = await this._closeDatabaseAsync();
        this._logger.log(`state: server shutdown complete (database closed=${dbClosed}) after ${(performance.now() - startedAt).toFixed(1)}ms`);
        process.exit(dbClosed ? 0 : 1);
    }

    // the client logout (nmco type53): the client uploads its last settings on the world connection and logs out on the
    // nmco connection; let the world connection finish the frames it already received (and those still on the wire) before
    // the session drops, so the saves run while the session still names the char
    async _drainLogoutAsync(sn) {
        const worldSocket = this._worldTopic.session(sn)?.worldSocket ?? null;
        if (worldSocket === null) return;
        await Program.delayAsync(Program.LOGOUT_SETTLE_MS);
        const drained = await Program.drainAsync(() => this._worldTCPController.pendingWork(), Program.LOGOUT_DRAIN_TIMEOUT_MS);
        if (!drained) this._logger.log(`state: logout of sn=${sn}: world tasks still running after ${Program.LOGOUT_DRAIN_TIMEOUT_MS}ms`);
    }

    // the nmco logout of sn: the server stops when no other client is attached (a LAN server with other players stays up)
    _onClientExit(sn, reason) {
        if (this._shutdownPromise !== null) return;
        if (this._worldTopic.attachedSns().some(other => other !== sn)) {
            this._logger.log(`state: client logout of sn=${sn}: other clients attached -> server stays up`);
            return;
        }
        setImmediate(() => { void this.shutdownAsync(reason); });
    }

    // a world connection logged in: a pending client-gone shutdown was only a reconnect
    _onWorldAttached(sn) {
        if (this._clientGoneTimer === null) return;
        clearTimeout(this._clientGoneTimer);
        this._clientGoneTimer = null;
        this._logger.log(`state: world login of sn=${sn} -> client-gone shutdown cancelled`);
    }

    // a world leg went offline without a logout (the client was killed or crashed): with no other client attached the
    // server shuts down after a short grace in which a reconnect cancels it
    _onClientGone(sn) {
        if (this._shutdownPromise !== null || this._clientGoneTimer !== null) return;
        if (this._worldTopic.attachedSns().some(other => other !== sn)) return;
        this._clientGoneTimer = setTimeout(() => {
            this._clientGoneTimer = null;
            if (this._shutdownPromise !== null || this._worldTopic.attachedSns().length > 0) return;
            void this.shutdownAsync("client world connection closed");
        }, Program.CLIENT_GONE_GRACE_MS);
    }

    _stopScheduling() {
        try { this._schCron?.stop(); } catch (error) { this._logger.logError("shutdown: stopping the tick cron failed", error); }
        try { this._schMinuteCron?.stop(); } catch (error) { this._logger.logError("shutdown: stopping the minute cron failed", error); }
    }

    _stopListening() {
        for (const server of this._servers) {
            try { server.close(); } catch (error) { this._logger.logError("shutdown: closing a listener failed", error); }
            try { server.closeIdleConnections?.(); } catch {}
        }
        this._servers = [];
        if (this._udpMirrorSocket !== null) {
            try { this._udpMirrorSocket.close(); } catch (error) { this._logger.logError("shutdown: closing the udp mirror failed", error); }
            this._udpMirrorSocket = null;
        }
    }

    // the work still running: the connection task chains, the pending world offline handlers and the tracked background tasks
    _pendingWork() {
        return [
            ...this._worldTCPController.pendingWork(),
            ...this._nmcoTCPController.pendingWork(),
            ...this._userDsTCPController.pendingWork(),
            ...this._villageTopic.pendingWork(),
            ...this._backgroundTasks,
        ];
    }

    _trackBackground(promise) {
        if (promise === null || promise === undefined || typeof promise.then !== "function") return promise;
        const tracked = Promise.resolve(promise).catch((error) => this._logger.logError("background task failed", error));
        this._backgroundTasks.add(tracked);
        const release = () => { this._backgroundTasks.delete(tracked); };
        tracked.then(release, release);
        return tracked;
    }

    // the settings the client uploaded but the server could not write yet are written again, then the persisted settings of
    // the chars picked this run are read back and logged; the database closes only after this resolves
    async _saveSettingsBeforeExitAsync() {
        try {
            const chars = await this._charService.flushPendingSettingsAsync();
            const layouts = await this._userService.flushPendingUiLayoutsAsync();
            this._logger.log(`state: shutdown settings saved: char settings ${chars.saved} saved, ${chars.failed} failed; ui layout ${layouts.saved} saved, ${layouts.failed} failed`);
            for (const [sn, charId] of this._worldTopic.lastPickedChars()) {
                const row = await this._charRepo.selectCharSettingsAsync(tableCharId(charId));
                const kept = row === null
                    ? "no row"
                    : Object.entries(row).filter(([key, value]) => key !== "char_id" && value !== null).map(([key]) => key).join(",");
                this._logger.log(`state: shutdown settings persisted for char ${charId} (sn=${sn}): ${kept}`);
            }
        } catch (error) {
            this._logger.logError("shutdown: saving the settings failed", error);
        }
    }

    async _closeDatabaseAsync() {
        if (this._db === null || this._db === undefined) return true;
        try {
            const closed = await Program.waitAsync(this._db.closeAsync(), Program.SHUTDOWN_CLOSE_TIMEOUT_MS);
            if (!closed) this._logger.logError("shutdown: closing the database timed out", new Error(`still open after ${Program.SHUTDOWN_CLOSE_TIMEOUT_MS}ms`));
            return closed;
        } catch (error) {
            this._logger.logError("shutdown: closing the database failed", error);
            return false;
        }
    }

    static delayAsync(ms) {
        return new Promise((resolve) => { setTimeout(resolve, ms); });
    }

    /** true = the promise settled before the timeout, false = still pending at the timeout */
    static async waitAsync(promise, timeoutMs) {
        let timer = null;
        const timeout = new Promise((resolve) => { timer = setTimeout(() => resolve(false), timeoutMs); });
        try {
            return await Promise.race([promise.then(() => true, () => true), timeout]);
        } finally {
            if (timer !== null) clearTimeout(timer);
        }
    }

    /** waits until every promise collect() returns (and any it adds meanwhile) has settled; false = still pending at the timeout */
    static async drainAsync(collect, timeoutMs) {
        const deadline = performance.now() + timeoutMs;
        const settled = new WeakSet();
        for (;;) {
            const pending = collect().filter((promise) => promise !== null && promise !== undefined && typeof promise.then === "function" && !settled.has(promise));
            if (pending.length === 0) return true;
            const remaining = deadline - performance.now();
            if (remaining <= 0) return false;
            const finished = await Program.waitAsync(Promise.allSettled(pending), remaining);
            if (!finished) return false;
            for (const promise of pending) settled.add(promise);
        }
    }
}
