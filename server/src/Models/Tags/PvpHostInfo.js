import { Tag } from "./Tag.js";
/** @import { CharsTable } from "../../Repos/Char/Tables/CharsTable.js" */

/**
 * @typedef {{ char: CharsTable, expToLevelUp: bigint, slot: number, key: number, teamId: number, memberBytes?: Buffer | null }} PvpMember
 * @typedef {{ name: string, map: string, gameDir: string, description: string, hostId: number, dsIp: string, dsPort: number }} PvpGameInfo
 */

// (the transfer to the srcds of a PvP play: its game, the char as a game member, the game config). The client reads the member's
// slot and key before it connects; srcds gets the same member bytes first.
export class PvpHostInfo extends Tag {
    static GUID = "964B6991165735438228D73232ABBF8C";
    static PRESENT = 1;
    static NO_TEAM = -1;
    static NO_TRANSFORM_COOLDOWN = -1;
    static EMPTY_LIST = 1;
    static NO_OBJECT = 0;
    static NO_TITLE_COUNT = 0;
    static UNKNOWN_WORD_11 = 0;
    static UNKNOWN_WORD_21 = 0;
    static EMPTY_LISTS_AFTER_WORD_21 = 7;
    static DESTROYED_DEF = 0;
    static UNKNOWN_WORD_30 = 0n;
    static UNKNOWN_FLAG_31 = 0;
    static UNKNOWN_WORD_32 = 0n;
    static UNKNOWN_WORD_33 = 0;
    static UNKNOWN_WORD_35 = 0;
    static UNKNOWN_WORD_36 = 0;
    static UNKNOWN_WORD_38 = 0n;

    /**
     * @param {number} tag the packet's wire code
     * @param {PvpGameInfo} gameInfo
     * @param {PvpMember} member
     * @param {Record<string, string>} config
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, gameInfo, member, config) {
        const entries = Object.entries(config);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._str(gameInfo.name),
            this._str(gameInfo.map),
            this._str(gameInfo.gameDir),
            this._str(gameInfo.description),
            this._u32(gameInfo.hostId),
            this._str(gameInfo.dsIp),
            this._u32(gameInfo.dsPort),
            this._u8(this.PRESENT),
            member.memberBytes ?? this._member(member),
            this._cp(entries.length + 1),
            ...entries.flatMap(([key, value]) => [this._str(key), this._str(value)]),
        ]));
    }

    /** what srcds gets of a member @param {PvpMember} member @returns {Buffer} no frame head */
    static memberPayload(member) {
        return Buffer.concat([this._u8(this.PRESENT), member.memberBytes ?? this._member(member), this._i32(member.teamId)]);
    }

    /** the game member: only what the server knows, every list empty and every object null @param {PvpMember} member @returns {Buffer} */
    static _member(member) {
        const { char } = member;
        return Buffer.concat([
            this._u32(member.slot),
            this._u32(member.slot),
            this._u32(member.key),
            this._str(char.char_name),
            this._u8(char.class_id),
            this._u32(char.char_level),
            this._u64(char.exp),
            this._u64(member.expToLevelUp),
            this._u32(char.title_id),
            this._u32(this.NO_TITLE_COUNT),
            this._u32(this.UNKNOWN_WORD_11),
            this._u8(this.EMPTY_LIST),
            this._u8(this.NO_OBJECT),
            this._u8(this.NO_OBJECT),
            this._u8(this.NO_OBJECT),
            this._u8(this.EMPTY_LIST),
            this._u8(this.EMPTY_LIST),
            this._u8(this.EMPTY_LIST),
            this._i32(this.NO_TRANSFORM_COOLDOWN),
            this._u8(this.EMPTY_LIST),
            this._u32(this.UNKNOWN_WORD_21),
            Buffer.alloc(this.EMPTY_LISTS_AFTER_WORD_21, this.EMPTY_LIST),
            this._u32(this.DESTROYED_DEF),
            this._u64(this.UNKNOWN_WORD_30),
            this._u8(this.UNKNOWN_FLAG_31),
            this._u64(this.UNKNOWN_WORD_32),
            this._u32(this.UNKNOWN_WORD_33),
            this._u8(this.EMPTY_LIST),
            this._u32(this.UNKNOWN_WORD_35),
            this._u32(this.UNKNOWN_WORD_36),
            this._u8(this.EMPTY_LIST),
            this._u64(this.UNKNOWN_WORD_38),
        ]);
    }
}
