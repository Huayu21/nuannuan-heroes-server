import { Tag } from "./Tag.js";

// (the char's notice board options as it uploaded them)
export class NoticeBoardOptions extends Tag {
    static GUID = "737687ADC2643565A9AC2DEFBB782DA8";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    // a char that never uploaded them
    static DEFAULT_OPTION = Object.freeze([1, 0, 1]);

    /** @param {number} tag the packet's wire code @param {number[] | null} option view shown, view mode, option 2; null = never uploaded @returns {Buffer} the frame bytes */
    static serial(tag, option) {
        const [viewShown, viewMode, option2] = option ?? this.DEFAULT_OPTION;
        return this._frame(tag, Buffer.concat([this.ROUTE, this._u8(this.PRESENT), this._u8(viewShown), this._u8(viewMode), this._u8(option2)]));
    }
}
