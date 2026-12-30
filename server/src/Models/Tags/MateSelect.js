import { Tag } from "./Tag.js";

// (the mate dialog push of a picked/unpicked mate: the dialog title key, then its one row naming the mate's skill).
// The summon's `[01][01][01][cp 26 "GameUI_Heroes_Mate_Select"]
// [02][cp 17 "skill_mate_epona"]` and the dismiss's the SAME shape with kind 05 and
// "GameUI_Heroes_Mate_Unselect". Three leading bytes, [02] = one row, and the row's 0x11 is the skillKey string's own
// cp prefix, not a row flag.
export class MateSelect extends Tag {
    static GUID = "800AB3FDC9793639BB14B0DD34FE0BA8";
    static PRESENT = 1;
    static SELECT_KIND = 1;
    static UNSELECT_KIND = 5;
    static TITLE_KEY = "GameUI_Heroes_Mate_Select";
    static UNSELECT_TITLE_KEY = "GameUI_Heroes_Mate_Unselect";
    static ONE_ROW = 2;

    /**
     * @param {number} tag the packet's wire code
     * @param {string} skillKey the mate's own skill (MateInfo.SkillID)
     * @param {number} kind 1 = the summon/select dialog, 5 = the dismiss/unselect dialog
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, skillKey, kind) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(kind),
            this._u8(this.PRESENT),
            this._str(kind === this.UNSELECT_KIND ? this.UNSELECT_TITLE_KEY : this.TITLE_KEY),
            this._u8(this.ONE_ROW),
            this._str(skillKey),
        ]));
    }
}
