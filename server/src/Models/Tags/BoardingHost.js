import { Tag } from "./Tag.js";

// (the game a member boards: the host's id, the member's slot and key; the other game values stay empty)
export class BoardingHost extends Tag {
    static GUID = "35C16D2D601B369DA4D3597BDEC298FF";
    static PRESENT = 1;
    static NO_TEXT = "";
    static NO_DS_PORT = -1;
    static SKIP_LOBBY = 0;
    static IS_TRANSFER_TO_DS = 0;

    /** @param {number} tag the packet's wire code @param {number} hostId @param {number} slot @param {number} key @returns {Buffer} the frame bytes */
    static serial(tag, hostId, slot, key) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._str(this.NO_TEXT),
            this._str(this.NO_TEXT),
            this._str(this.NO_TEXT),
            this._str(this.NO_TEXT),
            this._u32(hostId),
            this._str(this.NO_TEXT),
            this._i32(this.NO_DS_PORT),
            this._u32(slot),
            this._u32(key),
            this._u8(this.SKIP_LOBBY),
            this._u8(this.IS_TRANSFER_TO_DS),
        ]));
    }
}
