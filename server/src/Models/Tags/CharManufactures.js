import { Tag } from "./Tag.js";

// (the char's manufacture board; the shared form lists the shared manufactures)
export class CharManufactures extends Tag {
    static GUID = "6C388F85A25D31C0BAC1F203554991B5";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static SHARED = 1;
    static NOT_SHARED = 0;

    /**
     * [01][list {[str key][u32 schoolExp]}][list {[str key][u32 grade]}][empty list][empty list][u8 0]
     * @param {number} tag the packet's wire code
     * @param {{ manufactureKey: string, schoolExp: number, grade: number }[]} manufactures ManufactureLevels.charSchoolExpsOf
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, manufactures) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(manufactures.length + 1),
            ...manufactures.flatMap(({ manufactureKey, schoolExp }) => [this._str(manufactureKey), this._u32(schoolExp)]),
            this._cp(manufactures.length + 1),
            ...manufactures.flatMap(({ manufactureKey, grade }) => [this._str(manufactureKey), this._u32(grade)]),
            this._cp(this.EMPTY_LIST),
            this._cp(this.EMPTY_LIST),
            this._u8(this.NOT_SHARED),
        ]));
    }

    /**
     * the shared board, laid out as the char's
     * @param {number} tag the packet's wire code
     * @param {{ manufactureKey: string, schoolExp: number, grade: number }[]} manufactures ManufactureLevels.sharedSchoolExpsOf
     * @returns {Buffer} the frame bytes
     */
    static serialShared(tag, manufactures) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(manufactures.length + 1),
            ...manufactures.flatMap(({ manufactureKey, schoolExp }) => [this._str(manufactureKey), this._u32(schoolExp)]),
            this._cp(manufactures.length + 1),
            ...manufactures.flatMap(({ manufactureKey, grade }) => [this._str(manufactureKey), this._u32(grade)]),
            this._cp(this.EMPTY_LIST),
            this._cp(this.EMPTY_LIST),
            this._u8(this.SHARED),
        ]));
    }
}
