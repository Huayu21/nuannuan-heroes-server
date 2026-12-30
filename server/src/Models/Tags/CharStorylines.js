import { Tag } from "./Tag.js";
/** @import { CharsHasStorylinesTable } from "../../Repos/Char/Tables/CharsHasStorylinesTable.js" */

// (the char's storylines in the order they were started)
export class CharStorylines extends Tag {
    static GUID = "440418FCC516340CA2CF2CA62A26561E";
    static PRESENT = 1;
    static SEASON = 0;

    /** @param {number} tag the packet's wire code @param {CharsHasStorylinesTable[]} storylines @returns {Buffer} the frame bytes */
    static serial(tag, storylines) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(storylines.length + 1),
            ...storylines.flatMap(storyline => [
                this._u8(this.PRESENT),
                this._str(storyline.storyline_key),
                this._str(storyline.phase),
                this._u8(storyline.story_state),
                this._str(storyline.goal_text_key),
            ]),
            this._u32(this.SEASON),
        ]));
    }
}
