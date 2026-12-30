import { CharLookModel } from "../Char/CharLookModel.js";
import { CostumeTag } from "./CostumeTag.js";
import { ExpeditionEffects } from "./ExpeditionEffects.js";
import { CharStats } from "./CharStats.js";
/** @import { CharAppearanceTable } from "../../Repos/Char/Tables/CharAppearanceTable.js" */
/** @import { WornItemTable } from "../../Repos/Item/Tables/WornItemTable.js" */
/** @import { ItemsTable } from "../../Repos/Item/Tables/ItemsTable.js" */

// (the launch of a ship: the played quest and the char's battle dossier)
export class LaunchShip extends CostumeTag {
    static GUID = "615C0A48474435B6A7DCFF98AB9D7EBE";
    static BOARDING_KEY_LIMIT = 0x7fffffff;
    static IS_ADULT_ROOM = 0;
    static DEFAULT_PRACTICE_HP_PERCENT = 100;
    static NO_PRACTICE_ECHO = Object.freeze({ isPracticeMode: 0, practiceHpPercent: LaunchShip.DEFAULT_PRACTICE_HP_PERCENT, practicePhaseIndex: 0 });
    static EXP_TO_LEVEL_UP = 0n;
    static NO_TITLE_COLOUR = -1;
    static QUEST_ATK_ABSOLUTE = 6000;
    static USED_COUNT = 0;
    static UNKNOWN_B8 = 0;
    static UNKNOWN_B8_PRACTICE = -1;
    static UNKNOWN_D0 = 0;
    static NO_LIST = 0;
    static ARMOR_PARTS = [100, 102, 101, 6, 4, 5, 8, 7, 3, 1, 0, 9, 10, 200];
    static ENCHANT_BUFFS = [["enchant_buff_stamina_recovery", 2]];
    static UNKNOWN_160 = 60;
    static UNKNOWN_168 = 0n;
    static UNKNOWN_FLAG_170 = 1;
    static UNKNOWN_180 = 0;
    static IDLE_EXPEDITION_MEMBER_180 = 1;
    static USE_COUNTERS = ["suicide_squad_rookie", "raid_rookie_revive"];
    static USE_COUNTER_WORD = 0;
    static UNKNOWN_198 = 0;
    static UNKNOWN_19C = 0;

    /** the items its look reads @param {CharAppearanceTable} char @returns {bigint[]} */
    static itemIds(char) {
        return CharLookModel.itemIds(char);
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {string} questKey
     * @param {{ isPracticeMode: number, practiceHpPercent: number, practicePhaseIndex: number }} practiceEcho the join's practice values
     * @param {boolean} isPracticeDossier the dossier carries the practice mark (a solo practice departure)
     * @param {{ slot: number, key: number }} boarding the char's member slot and boarding key
     * @param {CharAppearanceTable} char
     * @param {ItemsTable[]} items the items of its look
     * @param {{ totalAtkLimitOver: number, weaponLevel: number | null }} weaponEffectBasis what its weapon's highest effect comes from
     * @param {number} titleCount
     * @param {Record<string, number>} stats the formula's total
     * @param {{ armorDef: Record<string, number>, armorHp: Record<string, number> }} armor by costume part
     * @param {{ slotNo: number, shortcut: string, count: number, maxCount: number, stackable: number, itemIds: bigint[] }[]} quickSlots the filled slots
     * @param {[string, number][]} skills key and rank
     * @param {Record<string, string> | null} spSkillSlots chars.sp_skill_slots
     * @param {[string, number][]} vocationSkills key and rank
     * @param {WornItemTable[]} worn by part
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, questKey, practiceEcho, isPracticeDossier, { slot, key }, char, items, weaponEffectBasis, titleCount, stats, { armorDef, armorHp }, quickSlots, skills, spSkillSlots, vocationSkills, worn, pet, mate, now, expeditionBuffLevel, homeServices) {
        return this._frame(tag, Buffer.concat([
            this._head(questKey, practiceEcho),
            this._u8(this.PRESENT),
            this._dossier(isPracticeDossier ? this.UNKNOWN_B8_PRACTICE : this.UNKNOWN_B8, { slot, key }, char, items, weaponEffectBasis, titleCount, stats, { armorDef, armorHp }, quickSlots, skills, spSkillSlots, vocationSkills, worn, pet, mate, now, expeditionBuffLevel, homeServices, this.UNKNOWN_180, now),
        ]));
    }

    /**
     * the launch head without a member (the userDS's) @param {number} tag the packet's wire code @param {string} questKey
     * @param {{ isPracticeMode: number, practiceHpPercent: number, practicePhaseIndex: number }} practiceEcho the ship's practice values @returns {Buffer} the frame bytes
     */
    static serialWithoutMember(tag, questKey, practiceEcho) {
        return this._frame(tag, Buffer.concat([this._head(questKey, practiceEcho), this._u8(this.ABSENT)]));
    }

    static _head(questKey, { isPracticeMode, practiceHpPercent, practicePhaseIndex }) {
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._str(questKey),
            this._u8(this.IS_ADULT_ROOM),
            this._u8(isPracticeMode),
            this._u32(practiceHpPercent),
            this._u32(practicePhaseIndex),
        ]);
    }

    /** the member part, from its slot on (the arguments of serial after questKey) @returns {Buffer} */
    static dossier({ slot, key }, char, items, weaponEffectBasis, titleCount, stats, { armorDef, armorHp }, quickSlots, skills, spSkillSlots, vocationSkills, worn, pet, mate, now, expeditionBuffLevel) {
        return this._dossier(this.UNKNOWN_B8, { slot, key }, char, items, weaponEffectBasis, titleCount, stats, { armorDef, armorHp }, quickSlots, skills, spSkillSlots, vocationSkills, worn, pet, mate, now, expeditionBuffLevel, ExpeditionEffects.NO_HOME_SERVICES, this.UNKNOWN_180, now);
    }

    /** a ship member's dossier: on a practice ship with the practice mark @param {boolean} isPracticeDossier */
    static shipDossier(isPracticeDossier, { slot, key }, char, items, weaponEffectBasis, titleCount, stats, { armorDef, armorHp }, quickSlots, skills, spSkillSlots, vocationSkills, worn, pet, mate, now, expeditionBuffLevel, homeServices) {
        return this._dossier(isPracticeDossier ? this.UNKNOWN_B8_PRACTICE : this.UNKNOWN_B8, { slot, key }, char, items, weaponEffectBasis, titleCount, stats, { armorDef, armorHp }, quickSlots, skills, spSkillSlots, vocationSkills, worn, pet, mate, now, expeditionBuffLevel, homeServices, this.UNKNOWN_180, now);
    }

    /**
     * a Hero's Path step's dossier: the dossier, its pet record as the pet's summon answer had it (the summon's time), its unknown180 1
     * while the char is an idle expedition member (at the required level, not dispatched), else 0
     * @param {boolean} isIdleExpeditionMember @param {number} petSummonedAt unix ms
     */
    static dossierOfStep({ slot, key }, char, items, weaponEffectBasis, titleCount, stats, { armorDef, armorHp }, quickSlots, skills, spSkillSlots, vocationSkills, worn, pet, mate, now, expeditionBuffLevel, homeServices, isIdleExpeditionMember, petSummonedAt) {
        const unknown180 = isIdleExpeditionMember ? this.IDLE_EXPEDITION_MEMBER_180 : this.UNKNOWN_180;
        return this._dossier(this.UNKNOWN_B8, { slot, key }, char, items, weaponEffectBasis, titleCount, stats, { armorDef, armorHp }, quickSlots, skills, spSkillSlots, vocationSkills, worn, pet, mate, now, expeditionBuffLevel, homeServices, unknown180, petSummonedAt);
    }

    static _dossier(unknownB8, { slot, key }, char, items, weaponEffectBasis, titleCount, stats, { armorDef, armorHp }, quickSlots, skills, spSkillSlots, vocationSkills, worn, pet, mate, now, expeditionBuffLevel, homeServices, unknown180, petSnapshotAt) {
        const armorList = values => [this._cp(this.ARMOR_PARTS.length + 1), ...this.ARMOR_PARTS.flatMap(part => [this._u32(part), this._u32(values[part] ?? 0)])];
        const statOf = name => (Object.hasOwn(stats, name) ? stats[name] : CharStats.NOT_COMPUTED[name]);
        const abilities = worn.map(({ val }) => val.ability).filter(ability => ability !== undefined);
        const skillSlots = Object.entries(spSkillSlots ?? {}).sort(([a], [b]) => Number(a) - Number(b));
        return Buffer.concat([
            this._u32(slot),
            this._u32(slot),
            this._u32(key),
            this._str(char.char_name),
            this._u8(char.class_id),
            this._u32(char.char_level),
            this._u64(char.exp),
            this._u64(this.EXP_TO_LEVEL_UP),
            this._u32(char.title_id),
            this._u32(titleCount),
            this._i32(this.NO_TITLE_COLOUR),
            this._statList(CharStats.STAT_ORDER.map(name => [name, name === "QUEST_ATK_LIMITOVER" ? statOf("ATK_LimitOver") : name === "QUEST_ATK_ABSOLUTE" ? this.QUEST_ATK_ABSOLUTE : statOf(name)])),
            this._u8(this.PRESENT),
            this._cp(quickSlots.length + 1),
            ...quickSlots.flatMap(entry => [
                this._u32(entry.slotNo),
                this._u8(this.PRESENT),
                this._str(entry.shortcut),
                this._u32(entry.count),
                this._u32(this.USED_COUNT),
                this._u32(entry.stackable),
                this._u32(entry.maxCount),
                this._cp(this.EMPTY_LIST),
                this._cp(entry.itemIds.length + 1),
                ...entry.itemIds.map(itemId => this._u64(itemId)),
            ]),
            this._u8(this.PRESENT),
            this._costume(new CharLookModel(char, items, weaponEffectBasis).current()),
            pet === undefined ? this._u8(this.ABSENT) : this._pet(pet, petSnapshotAt),
            this._mate(mate),
            this._cp(skills.length + 1),
            ...skills.flatMap(([skillKey, rank]) => [this._str(skillKey), this._u32(rank)]),
            this._cp(skillSlots.length + 1),
            ...skillSlots.flatMap(([skillSlot, skillId]) => [this._u32(Number(skillSlot)), this._str(skillId)]),
            this._cp(vocationSkills.length + 1),
            ...vocationSkills.flatMap(([skillKey, rank]) => [this._str(skillKey), this._u32(rank)]),
            this._i32(unknownB8),
            this._cp(this.EMPTY_LIST),
            this._u32(this.UNKNOWN_D0),
            this._cp(this.EMPTY_LIST),
            ...armorList(armorDef),
            ...armorList(armorHp),
            this._cp(worn.length + 1),
            ...worn.flatMap(({ part, val }) => [this._u32(part), this._str(val.item_class_key)]),
            this._cp(abilities.length + 1),
            ...abilities.map(ability => this._u32(Number(ability))),
            this._cp(this.ENCHANT_BUFFS.length + 1),
            ...this.ENCHANT_BUFFS.flatMap(([name, level]) => [this._str(name), this._u32(level)]),
            ExpeditionEffects.effects(expeditionBuffLevel, homeServices),
            this._u32(this.UNKNOWN_160),
            this._u64(this.UNKNOWN_168),
            this._u8(this.UNKNOWN_FLAG_170),
            this._u64(char.id),
            this._u32(unknown180),
            this._cp(this.USE_COUNTERS.length + 1),
            ...this.USE_COUNTERS.flatMap(name => [this._str(name), this._u8(this.PRESENT), this._str(name), this._u32(this.USE_COUNTER_WORD), this._u32(this.USE_COUNTER_WORD)]),
            this._u32(this.UNKNOWN_198),
            this._u32(this.UNKNOWN_19C),
            this._cp(this.NO_LIST),
            this._familyId(char.family_id),
            this._familyName(char.family_name),
        ]);
    }
}
