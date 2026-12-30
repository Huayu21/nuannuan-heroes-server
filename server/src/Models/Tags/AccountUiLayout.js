import { Tag } from "./Tag.js";

// (the account's UI layout as it uploaded it)
export class AccountUiLayout extends Tag {
    static GUID = "9CF3D3EEE8E13BA18F64014714C577ED";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {string} uiLayout the UIInfo document @returns {Buffer} the frame bytes */
    static serial(tag, uiLayout) {
        return this._frame(tag, Buffer.concat([this.ROUTE, this._u8(this.PRESENT), this._str(uiLayout)]));
    }
}
