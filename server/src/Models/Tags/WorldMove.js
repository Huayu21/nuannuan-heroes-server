import { Tag } from "./Tag.js";

// (the order to move to another world)
export class WorldMove extends Tag {
    static GUID = "8E9B40D9466630759E2506C86035912F";
    static PRESENT = 1;
    static VILLAGE = 0;
    static QUEST = 4;
    static NO_TEXT = "";
    static NO_XML_SECTOR = 0;

    /** @param {number} tag the packet's wire code @param {number} destination VILLAGE or QUEST @returns {Buffer} the frame bytes */
    static serial(tag, destination) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(destination), this._str(this.NO_TEXT), this._str(this.NO_TEXT), this._cp(this.NO_XML_SECTOR)]));
    }
}
