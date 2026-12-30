import { ItemAttributes } from "../Item/ItemAttributes.js";
import { CharRecordTag } from "./CharRecordTag.js";
import { CharStats } from "./CharStats.js";
import { QUICK_SLOT_CONSTANTS } from "../Char/QuickSlots.js";
/** @import { CharAppearanceTable } from "../../Repos/Char/Tables/CharAppearanceTable.js" */
/** @import { WornItemTable } from "../../Repos/Item/Tables/WornItemTable.js" */

export class CharDossier extends CharRecordTag {
    static GUID = "C916A171F87532E7AF52B931553F1E6C";
    static COLOURS = 5;
    static UNKNOWN_WORD_34 = 0xFFFFFFFF;
    static MAX_DURABILITY = 0;
    static DURABILITY = 0;
    static NOT_RANKED = 0xFFFFFFFF;
    static IS_FAKE = 0;
    static UNKNOWN_WORD_68 = 0;
    static UNKNOWN_WORD_6C = 0;
    static EMPTY_LOOK = Object.freeze({
        costumeTypes: new Map(), colours: new Map(), secondColours: new Map(), avatarWorn: new Map(), pollution: new Map(), enhanceEffects: new Map(),
        decorationTypes: new Map(), decorationColours: new Map(), decorationSecondColours: new Map(), morphs: new Map(), innerColours: [],
        eyebrowBrightness: -1, beardBrightness: -1, faceShininess: -1, bodyShininess: -1, height: 0xFFFFFFFF, bust: 0xFFFFFFFF,
        facePaintX: -1, facePaintY: -1, facePaintRotate: -1, facePaintScale: -1, hideHelmet: 0, weaponEffectPlaceholder: 0, hideWeapon: 0, hideSubWeapon: 0, weaponEffect: 0,
        bodyPaintX: -1, bodyPaintY: -1, bodyPaintRotate: -1, bodyPaintScale: -1, bodyPaintSurface: -1, bodyPaintClip: -1, bodyPaintBlend: -1,
    });

    /**
     * @param {number} tag the packet's wire code
     * @param {CharAppearanceTable} char
     * @param {number} titleCount
     * @param {object | null} pet the summoned pet
     * @param {object | null} mate the selected mate
     * @param {number} now unix ms (the pet's snapshot)
     * @param {{ total: Record<string, number>, bonus: Record<string, number> }} stats
     * @param {Record<string, string>} bar slot no -> shortcut, "" = empty
     * @param {WornItemTable[]} worn by part
     * @param {number} statRankScore
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, char, titleCount, pet, mate, now, { total, bonus }, bar, worn, statRankScore) {
        const { STAT_ORDER, NOT_COMPUTED } = CharStats;
        const slots = Object.entries(bar);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(char.id),
            this._u8(this.PRESENT),
            this._charRecord(char, this._costume(this.EMPTY_LOOK), this.EMPTY_LOOK, titleCount, pet, mate, now),
            this._statList(STAT_ORDER.map(stat => [stat, stat === "QUEST_ATK_LIMITOVER" ? (total.ATK_LimitOver ?? 0) : (total[stat] ?? NOT_COMPUTED[stat])])),
            this._u8(this.PRESENT),
            this._cp(slots.length + 1),
            ...slots.flatMap(([slot, shortcut]) => [this._i32(Number(slot)), this._str(shortcut)]),
            this._cp(worn.length + 1),
            ...worn.flatMap(row => [
                this._u32(row.part),
                this._u8(this.PRESENT),
                this._str(ItemAttributes.text(row.val, row.category, char.class_id)),
                ...ItemAttributes.coloursInUse(row.val).slice(0, this.COLOURS).map(colour => this._u32(colour)),
                this._u32(this.UNKNOWN_WORD_34),
            ]),
            this._cp(worn.length + 1),
            ...worn.flatMap(row => [this._u32(row.part), this._u8(this.PRESENT), this._u32(this.MAX_DURABILITY), this._u32(this.DURABILITY)]),
            this._u8(this.PRESENT),
            this._u64(char.id),
            this._cp(this.EMPTY_LIST),
            this._u8(this.PRESENT),
            this._u32(this.NOT_RANKED),
            this._u32(statRankScore),
            this._u8(this.IS_FAKE),
            this._statList(STAT_ORDER.filter(stat => (bonus[stat] ?? 0) !== 0).map(stat => [stat, bonus[stat]])),
            this._u32(this.UNKNOWN_WORD_68),
            this._u32(this.UNKNOWN_WORD_6C),
        ]));
    }

    static NOT_FAKE = 0;
    static UNKNOWN257 = 0;
    static UNKNOWN258 = 0;
    static ICON_PAD = Buffer.alloc(2, 0);
    static DRESS_POINT_CATEGORIES = Object.freeze(["AVATAR_BOOTS", "AVATAR_DOLL", "AVATAR_GLOVES", "AVATAR_HELM", "AVATAR_PANTS", "AVATAR_REAR", "AVATAR_TAIL", "AVATAR_TUNIC", "OBJECT"]);
    static ICON_TYPE_BY_SLOT = new Map([[1, 2000], [4, 2000], [5, 2000], [6, 2000], [8, 4000]]);
    static ICON_TYPE_OTHER_SLOTS = 0;
    static ECHO_VALUE2 = 0;
    static DYE_COLOUR_SLOTS = 6;
    // identity-tail / mate-record slots with no store source yet, named by slot until their semantics are bound
    static UNKNOWN11 = 1028;
    static UNKNOWN12 = -1;
    static PRIVATE_INFO_UNKNOWN149 = 0;
    static PRIVATE_INFO_UNKNOWN150 = 0;
    static UNKNOWN161 = 83;
    static UNKNOWN162 = 139;
    static UNKNOWN_MATE_STAT_1 = 0;
    static UNKNOWN_MATE_STAT_2 = 0;
    static NO_GUILD_ID = 0n;

    /**
     * the selected mate's dossier record (the identity tail's mate block): the mate's id, its stats (the
     * unmodelled exp/intimacy pair as 0), its skill table (own + shared group, ShowOrder) at the learned
     * ranks and its body groups
     * @param {bigint} charId the owner's id (the record's echo)
     * @param {{ mate_id: number, balance: number, crit_factor: number, atk: number, motion_speed: number }} mate
     * @param {{ mate_skill_id: number, sort_order: number }[]} skills
     * @param {Map<number, { skill_rank: number, balance: number, crit_factor: number }>} rankOf skill -> learned rank row
     * @param {{ body_group1_idx: number, body_group2_idx: number, body_group3_idx: number, body_group4_idx: number }} bodyGroups
     * @returns {Buffer}
     */
    static mateRecord(charId, mate, skills, rankOf, bodyGroups) {
        let balance = mate.balance, critFactor = mate.crit_factor;
        for (const skill of skills) {
            const rank = rankOf.get(skill.mate_skill_id);
            if (rank !== undefined) { balance += rank.balance; critFactor += rank.crit_factor; }
        }
        return Buffer.concat([
            this._u32(mate.mate_id),
            this._u8(this.PRESENT),
            this._u32(this.UNKNOWN_MATE_STAT_1),
            this._u32(balance),
            this._u32(this.UNKNOWN_MATE_STAT_2),
            this._u32(critFactor),
            this._u32(mate.atk),
            this._u32(mate.motion_speed),
            this._cp(skills.length + 1),
            ...skills.flatMap(skill => [this._u8(this.PRESENT), this._u32(skill.mate_skill_id), this._u32(rankOf.get(skill.mate_skill_id)?.skill_rank ?? 0)]),
            this._u8(this.PRESENT),
            this._u8(bodyGroups.body_group1_idx), this._u8(bodyGroups.body_group2_idx), this._u8(bodyGroups.body_group3_idx), this._u8(bodyGroups.body_group4_idx),
            this._u32(0xFFFFFFFF),
            this._u64(charId),
            this._u32(0),
        ]);
    }

    static _collections() {
        return Buffer.concat([
            this._u8(this.PRESENT),
            ...Array.from({ length: 14 }, () => this._cp(1)),
            ...Array.from({ length: 10 }, () => this._u32(0xFFFFFFFF)),
            ...Array.from({ length: 2 }, () => this._u32(0)),
            ...Array.from({ length: 7 }, () => this._u32(0xFFFFFFFF)),
            this._u8(1),
            ...Array.from({ length: 2 }, () => this._u32(0)),
            this._u32(0xFFFFFFFF),
        ]);
    }

    static identityTail(char, mateRecord, totalUsedAp) {
        const collections = this._collections();
        return Buffer.concat([
            this._u64(0n),
            this._u64(0n),
            this._u32(char.title_id),
            this._u32(this.UNKNOWN11),
            this._i32(this.UNKNOWN12),
            collections,
            collections,
            this._u32(this.PRIVATE_INFO_UNKNOWN149),
            this._u32(this.PRIVATE_INFO_UNKNOWN150),
            this._str(""),
            this._u32(totalUsedAp),
            this._u64(char.guild_id === null ? this.NO_GUILD_ID : BigInt(char.guild_id)),
            this._str(char.guild_name ?? ""),
            this._u32(3),
            this._u8(0),
            this._u8(0),
            this._u32(604800),
            this._u8(0),
            this._u32(1),
            this._u32(this.UNKNOWN161),
            this._u32(this.UNKNOWN162),
            this._u8(0),
            this._u8(mateRecord === null ? 0 : 1),
            ...(mateRecord === null ? [] : [mateRecord]),
            this._str(char.free_title),
            this._u32(char.equipped_pattern_id ?? 0xFFFFFFFF),
            ...Array.from({ length: 6 }, () => this._u32(0)),
            this._str(""),
            this._u8(0),
            this._u32(0),
            this._townCraftAd(char.town_craft),
            this._u64(BigInt(char.family_id)),
            this._str(char.family_name),
            this._u32(0),
        ]);
    }

    /** the assignment bar as the client reads it: [01][cp slots+1][slots x ([u32 slot][cp key])] @param {Record<string, string>} bar QuickSlots.bar */
    static skillBlock(bar) {
        const slotNos = QUICK_SLOT_CONSTANTS.slotNos;
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(slotNos.length + 1),
            ...slotNos.map(slot => Buffer.concat([this._u32(slot), this._str(bar[String(slot)] ?? "")])),
        ]);
    }

    /** @param {Map<string, number>} pointsByCategory the char's dress points by category @returns {[string, number][]} a category with 0 points stays out */
    static dressPointRows(pointsByCategory) {
        return this.DRESS_POINT_CATEGORIES.filter(category => pointsByCategory.has(category)).map(category => [category, pointsByCategory.get(category)]);
    }

    /** @param {number} slot @returns {number} the slot's item-icon image id */
    static iconTypeOfSlot(slot) {
        return this.ICON_TYPE_BY_SLOT.get(slot) ?? this.ICON_TYPE_OTHER_SLOTS;
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {{ uid: bigint, userWord: number, name: string, createdAt: number, classId: number, level: number }} target
     * @param {Buffer} identityTail the identity block after the level (wire bytes of the target)
     * @param {[string, number][]} stats stat sheet #1
     * @param {Buffer} skillBlock the assignment bar block after stat sheet #1
     * @param {{ slot: number, key: string, dyeColourSlots: number[] }[]} items appearance + equipment records, six dye colour slots each
     * @param {{ slot: number, iconType: number, value2: number }[]} echo one row per item, in item order
     * @param {[string, number][]} dressPoints the char's dress points by category
     * @param {{ rank: number, score: number, bonus: [string, number][] }} rankScore
     * @returns {Buffer} the frame bytes
     */
    static serialInspect(tag, target, identityTail, stats, skillBlock, items, echo, dressPoints, rankScore) {
        if (echo.length !== items.length) throw new Error(`inspect dossier: ${echo.length} echo rows for ${items.length} items`);
        for (const item of items) if (item.dyeColourSlots.length !== this.DYE_COLOUR_SLOTS) throw new Error(`inspect dossier: ${item.dyeColourSlots.length} dye colour slots on slot ${item.slot}`);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(target.uid),
            this._u8(this.PRESENT),
            this._u64(target.uid),
            this._u32(target.userWord),
            this._str(target.name),
            this._u32(target.createdAt),
            this._u8(target.classId),
            this._u32(target.level),
            identityTail,
            this._statList(stats),
            skillBlock,
            this._cp(items.length + 1),
            ...items.flatMap(item => [
                this._u32(item.slot),
                this._u8(this.PRESENT),
                this._str(item.key),
                ...item.dyeColourSlots.map(colour => this._u32(colour)),
            ]),
            this._cp(echo.length + 1),
            ...echo.flatMap(row => [this._u32(row.slot), this._u8(this.PRESENT), this._u32(row.iconType), this._u32(row.value2)]),
            this._u8(this.PRESENT),
            this._u64(target.uid),
            this._cp(dressPoints.length + 1),
            ...dressPoints.flatMap(([category, points]) => [this._str(category), this.ICON_PAD, this._u16(points)]),
            this._u8(this.PRESENT),
            this._u32(rankScore.rank),
            this._u32(rankScore.score),
            this._u8(this.NOT_FAKE),
            this._statList(rankScore.bonus),
            this._u32(this.UNKNOWN257),
            this._u32(this.UNKNOWN258),
        ]));
    }
}
