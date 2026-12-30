import { Tag } from "./Tag.js";

// (the retry offer to a ship member: the quest the leader asked to play again; routed by the guid)
export class RetryOffer extends Tag {
    static GUID = "1BF03F6413663B68B7BC5C22F27254E9";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {string} questKey @returns {Buffer} the frame bytes */
    static serial(tag, questKey) {
        return this._frame(tag, Buffer.concat([this.ROUTE, this._u8(this.PRESENT), this._str(questKey)]));
    }
}
