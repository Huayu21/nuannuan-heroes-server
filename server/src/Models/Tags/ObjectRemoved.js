import { Tag } from "./Tag.js";

// (a placed object leaves the view)
export class ObjectRemoved extends Tag {
    static GUID = "EE92CA6D5F1D3B25A31E31DFAE07703E";
    static PRESENT = 1;
    static TAKEN_BACK = Object.freeze({ LEFT_VIEW: 0, BY_OWNER: 1 });

    /**
     * @param {number} tag the packet's wire code
     * @param {{ ownerCharId: string, objectId: string }} object PlacedObjectTopic entry
     * @param {number} takenBack TAKEN_BACK
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, object, takenBack) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(BigInt(object.ownerCharId)),
            this._u64(BigInt(object.objectId)),
            this._u8(takenBack),
        ]));
    }
}
