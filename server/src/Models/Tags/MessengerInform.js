import { Tag } from "./Tag.js";

// (a messenger inform: its key, then a message with its arguments)
export class MessengerInform extends Tag {
    static GUID = "90727EE96ABB344E92413E77667CE858";
    static PRESENT = 1;

    /**
     * @param {number} tag the packet's wire code @param {string} messengerInformKey @param {string} unknown2 @param {string[]} unknown4
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, messengerInformKey, unknown2, unknown4) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(messengerInformKey),
            this._u8(this.PRESENT),
            this._str(unknown2),
            this._cp(unknown4.length + 1),
            ...unknown4.map(arg => this._str(arg)),
        ]));
    }
}
