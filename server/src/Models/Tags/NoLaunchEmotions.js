import { Tag } from "./Tag.js";

// (the launch ship emotions the char uploaded: none)
export class NoLaunchEmotions extends Tag {
    static GUID = "F7C8AF8F10983102AA81C82B5A9869CE";
    static PRESENT = 1;
    static EMPTY_LIST = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(this.EMPTY_LIST)]));
    }
}
