import { Tag } from "./Tag.js";

export class PatternCollectionGroups extends Tag {
    static GUID = "1CC02223E652371C8EA2FB9A36B0DE90";
    static PRESENT = 1;
    static UNKNOWN_2 = 1;
    static UNKNOWN_3 = 0;
    static UNKNOWN_4 = 0;
    static UNKNOWN_5 = 0;

    /** @param {number} tag the packet's wire code @param {number[]} groupIds the PatternCollectionRecipe groups touched @returns {Buffer} the frame bytes */
    static serial(tag, groupIds) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(groupIds.length + 1),
            ...groupIds.flatMap(groupId => [
                this._u8(this.PRESENT),
                this._u32(groupId),
                this._u32(this.UNKNOWN_2),
                this._u32(this.UNKNOWN_3),
                this._u32(this.UNKNOWN_4),
                this._u8(this.UNKNOWN_5),
            ]),
        ]));
    }
}
