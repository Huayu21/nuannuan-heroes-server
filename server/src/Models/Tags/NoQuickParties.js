import { Tag } from "./Tag.js";

// (the answer to a quick quest list: one party number per quest asked; this server has no quick quest parties)
export class NoQuickParties extends Tag {
    static GUID = "A6B1E07E3F4C3B4CBCEBF47712CF92B4";
    static PRESENT = 1;
    static NO_PARTIES = 0;

    /** @param {number} tag the packet's wire code @param {number} questCount the quests the 472 asked for @returns {Buffer} the frame bytes */
    static serial(tag, questCount) {
        const parties = Array.from({ length: questCount }, () => this._u32(this.NO_PARTIES));
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(questCount + 1), ...parties]));
    }
}
