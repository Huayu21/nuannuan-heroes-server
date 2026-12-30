import { Tag } from "./Tag.js";

// (the relay asks the userDS who it is: it reads -entityID and answers with its login)
export class UserDsIdentify extends Tag {
    static GUID = "47E7B92BA1553E0E867ACCF533B2869B";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this._u8(this.PRESENT));
    }
}
