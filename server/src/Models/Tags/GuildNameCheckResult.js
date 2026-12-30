import { Tag } from "./Tag.js";

// (the guild name check result: the client shows GameUI_InGameGuild_Name_Check_<result>)
export class GuildNameCheckResult extends Tag {
    static GUID = "FC417FFF681D3736AF9042F10CBF4E1E";
    static PRESENT = 1;
    static SUCCESS = "Success";
    static DUPLICATED_NAME = "DuplicatedName";

    /** [01][str checkResult] @param {number} tag the packet's wire code @param {string} checkResult @returns {Buffer} the frame bytes */
    static serial(tag, checkResult) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(checkResult)]));
    }
}
