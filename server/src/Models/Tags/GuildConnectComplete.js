import { Tag } from "./Tag.js";

// (a guild member's guild connection completed)
export class GuildConnectComplete extends Tag {
    static GUID = "06A645FFC14D34FDA2FC027F801E1E96";
    static PRESENT = 1;
    static UNKNOWN1 = 1;
    static UNKNOWN2 = 42;
    static UNKNOWN3 = 1;
    static UNKNOWN4 = 1;
    static BATTLE_COMPLETION_UNKNOWN2 = 44;
    static BATTLE_COMPLETION_UNKNOWN4 = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.UNKNOWN1), this._u32(this.UNKNOWN2), this._u32(this.UNKNOWN3), this._u8(this.UNKNOWN4)]));
    }

    static serialBattleCompletion(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.UNKNOWN1), this._u32(this.BATTLE_COMPLETION_UNKNOWN2), this._u32(this.UNKNOWN3), this._u8(this.BATTLE_COMPLETION_UNKNOWN4)]));
    }
}
