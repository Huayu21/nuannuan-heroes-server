import { Tag } from "./Tag.js";

// (a coloured ample cleared: the message, then what was used up and what was given, each as (item, count) pairs)
export class DyeClearNotice extends Tag {
    static GUID = "7FAED9B7A43B34BFB9877BEB9132FB58";
    static PRESENT = 1;
    static HAS_MESSAGE = 1;
    static NO_MESSAGE_ARGS = Object.freeze([]);

    /**
     * [01][01][01][str key][cp args+1][str args][used map][given map], a map = [cp n+1] n x [str item][u32 count]
     * @param {number} tag the packet's wire code
     * @param {string} key the message key, e.g. GameUI_Heroes_Dye_Clear_Success
     * @param {readonly [string, number][]} used the item classes used up by the clear, with the pieces used
     * @param {readonly [string, number][]} given the item classes the clear gave (the empty ample), with the pieces given
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, key, used, given) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._u8(this.HAS_MESSAGE),
            this._str(key),
            this._cp(this.NO_MESSAGE_ARGS.length + 1),
            this._map(used),
            this._map(given),
        ]));
    }

    /** @param {readonly [string, number][]} entries @returns {Buffer} */
    static _map(entries) {
        return Buffer.concat([this._cp(entries.length + 1), ...entries.flatMap(([item, count]) => [this._str(item), this._u32(count)])]);
    }
}
