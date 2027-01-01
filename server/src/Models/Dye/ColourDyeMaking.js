/** @import { ColourAmpleMakeTable } from "../../Repos/Db3/Tables/ColourAmpleMakeTable.js" */

// a colour dye made from an empty dye with a chosen colour (DyeSelectDialog): db3 MakeColorAmpleInfo names the colour dye of the
// empty dye and its bind type; the new dye carries the colour on all six channels of its one colour set and as its VALUE
export class ColourDyeMaking {
    static MADE_MESSAGE_KEY = "GameUI_Heroes_Select_Dye_System_Make_Success";
    static BOUND_TYPE = 1;
    static EMPTY_DYES_USED = 1;
    static COLOUR_DYES_MADE = 1;
    static COLOUR_CHANNELS = 6;
    // a random empty ample's use rolls one colour out of this many candidates (the item's "以均等機率從6種顏色中選擇一種")
    static CANDIDATE_COLOURS = 6;

    /** @param {ColourAmpleMakeTable[]} rows @param {string} emptyClass @returns {ColourAmpleMakeTable | null} */
    static makeOf(rows, emptyClass) {
        return rows.find(row => row.empty_ample_item_class === emptyClass) ?? null;
    }

    /** @param {ColourAmpleMakeTable} make @returns {boolean} */
    static isBound(make) {
        return make.color_ample_bind_type === this.BOUND_TYPE;
    }

    /** @param {number} r @param {number} g @param {number} b @returns {number} */
    static colourOf(r, g, b) {
        // colour = R << 16 | G << 8 | B
        return ((r << 16) | (g << 8) | b) >>> 0;
    }

    /** the new colour dye's val @param {string} colourClass @param {number} colour @returns {object} */
    static colourDyeVal(colourClass, colour) {
        return { item_class_key: colourClass, color_sets: [Array(this.COLOUR_CHANNELS).fill(colour)], color_set_idx: 0, stored_value: String(colour) };
    }
}
