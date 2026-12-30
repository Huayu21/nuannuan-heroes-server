import { Tag } from "./Tag.js";

// (the tower floor record answering the tower probe; the body is sent as is, its fields are not known by name)
export class TowerFloorRecord extends Tag {
    static GUID = "7EFA0B3B916C3EC48AED43DE6699BEE1";
    static UNKNOWN_BODY = Buffer.from("0100010000004b08df4efafccd400008df67571f9b80000100000001126e70635f676e6f6c6c2072616d70616765ffffffff010000004b0000000101000000000000000000000000", "hex");

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this.UNKNOWN_BODY);
    }
}
