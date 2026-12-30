import { CharLookModel } from "../Char/CharLookModel.js";
import { CharDeletion } from "../Char/CharDeletion.js";
import { CostumeTag } from "./CostumeTag.js";
/** @import { CharAppearanceTable } from "../../Repos/Char/Tables/CharAppearanceTable.js" */

// what the packets with a whole character share: the CHARACTER record
export class CharRecordTag extends CostumeTag {
    /** the items its look reads @param {CharAppearanceTable} char @returns {bigint[]} */
    static itemIds(char) {
        return CharLookModel.itemIds(char);
    }

    static EXP_TO_LEVEL_UP = 0n;
    static DAILY_FREE_PLAY_COUNT = 0;
    static PROFILE_QUOTE = "";
    static TOTAL_USED_AP = 0;
    static IS_PREMIUM = 0;
    static SHOULD_CHANGE_NAME = 0;
    static FREE_MATCH_WINS = 0;
    static FREE_MATCH_LOSSES = 0;
    static NO_PATTERN = -1;
    static PATTERN_DISPLAY_OPTION = 0;
    static ARENA_WINS = 0;
    static ARENA_LOSSES = 0;
    static ARENA_STREAK = 0;
    static PVP_TOURNAMENT_MATCH = 0;
    static PARROT_SUMMONED = 0;
    static UNKNOWN_TEXT_200 = "";
    static UNKNOWN_FIELD_224 = 0;
    static NOT_TOWN_CRAFTING = 0;
    static TOWN_CRAFTING = 1;
    static NO_CRAFT_AD = "";
    static UNKNOWN_FIELD_250 = 0;
    static DELETION_SECONDS_LEFT = 0;

    /** the crafting flag and the ad over the char's head @param {{ adBalloonText: string } | undefined} townCraft none = not crafting in town @returns {Buffer} */
    static _townCraftAd(townCraft) {
        return townCraft === undefined
            ? Buffer.concat([this._u8(this.NOT_TOWN_CRAFTING), this._str(this.NO_CRAFT_AD)])
            : Buffer.concat([this._u8(this.TOWN_CRAFTING), this._str(townCraft.adBalloonText)]);
    }

    /**
     * @param {CharAppearanceTable} char
     * @param {Buffer} currentCostume the current look's costume record
     * @param {object} baseLook
     * @param {number} titleCount
     * @param {object | null} pet the summoned pet
     * @param {object | null} mate the selected mate
     * @param {number} now unix ms (the pet's snapshot)
     * @returns {Buffer}
     */
    static _charRecord(char, currentCostume, baseLook, titleCount, pet, mate, now) {
        return Buffer.concat([
            this._u64(char.id),
            this._u32(char.user_id),
            this._str(char.char_name),
            this._u32(Number(char.created_at / 1000n)),
            this._u8(char.class_id),
            this._u32(char.char_level),
            this._u64(char.exp),
            this._u64(this.EXP_TO_LEVEL_UP),
            this._u32(char.title_id),
            this._u32(titleCount),
            this._i32(char.title_color_idx),
            this._u8(this.PRESENT),
            currentCostume,
            this._u8(this.PRESENT),
            this._costume(baseLook),
            this._charTail(char, char, char.family_id, char.family_name, pet, mate, now),
        ]);
    }

    /**
     * what follows the looks
     * @param {object} char
     * @param {{ cafe_type: number, care_mark_flags: number }} owner where these two are read
     * @param {bigint} familyId
     * @param {string} familyName
     * @param {object | null} pet
     * @param {object | null} mate
     * @param {number} now unix ms
     * @returns {Buffer}
     */
    static _charTail(char, owner, familyId, familyName, pet, mate, now) {
        const pattern = char.equipped_pattern_id;
        return Buffer.concat([
            this._u32(char.quest_clear_count),
            this._u32(this.DAILY_FREE_PLAY_COUNT),
            this._str(this.PROFILE_QUOTE),
            this._u32(this.TOTAL_USED_AP),
            this._u64(char.guild_id ?? 0n),
            this._str(char.guild_name ?? ""),
            this._u32(owner.cafe_type),
            this._u8(this.IS_PREMIUM),
            this._u8(CharDeletion.isDeleting(char.deleting_at) ? 1 : 0),
            this._u32(this.DELETION_SECONDS_LEFT),
            this._u8(this.SHOULD_CHANGE_NAME),
            this._u32(char.vocation >>> 0),
            this._u32(this.FREE_MATCH_WINS),
            this._u32(this.FREE_MATCH_LOSSES),
            this._pet(pet, now),
            this._mate(mate),
            this._str(char.free_title),
            this._i32(pattern ?? this.NO_PATTERN),
            this._i32(pattern === null ? this.NO_PATTERN : char.equipped_pattern_side ?? this.PATTERN_DISPLAY_OPTION),
            this._i32(this.ARENA_WINS),
            this._i32(this.ARENA_LOSSES),
            this._i32(this.ARENA_STREAK),
            this._i32(this.PVP_TOURNAMENT_MATCH),
            this._i32(this.PARROT_SUMMONED),
            this._str(this.UNKNOWN_TEXT_200),
            this._u8(owner.care_mark_flags), // bit 0 newbie, bit 1 returning (CareMark)
            this._u32(this.UNKNOWN_FIELD_224),
            this._townCraftAd(char.town_craft),
            this._familyId(familyId),
            this._familyName(familyName),
            this._u32(this.UNKNOWN_FIELD_250),
        ]);
    }
}
