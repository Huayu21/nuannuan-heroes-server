import { Tag } from "./Tag.js";

export class CharDeleteCancelResult extends Tag {
    static GUID = "1B26B5CC696738E29276A5E40C57F8BA";
    static PRESENT = 1;
    static CANCELED = 1;
    static NO_SUCH_CHARACTER = 2;
    static INVALID_STATUS = 3;
    static FAILED = 4;

    static serial(tag, createdAt, result) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(createdAt), this._u32(result)]));
    }
}
