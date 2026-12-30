import { Tag } from "./Tag.js";

export class AmpleNewCandidateAck extends Tag {
    static GUID = "1614CF73F1373478BD3724BA9E4D454E";
    static PRESENT = 1;

    static serial(tag, boxUid) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(boxUid)]));
    }
}
