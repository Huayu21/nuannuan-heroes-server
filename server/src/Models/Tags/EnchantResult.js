import { Tag } from "./Tag.js";

// (an enchant's result: the line written, the target's key before and after, the scroll used)
export class EnchantResult extends Tag {
    static GUID = "5FEEDBAD326730BDADD58ADD309F03B7";
    static PRESENT = 1;
    static UNKNOWN_WORD = -1;
    static SUCCESS = 0;
    static PREFIX_SIDE = 0;
    static SUFFIX_SIDE = 1;
    static NO_RUNE_TEXT = "";
    static NO_FAIL_WORD = -1;
    static EMPTY_LIST = 1;

    /**
     * [01][i32 -1][i32 -1][u32 0 = success][str enchant class][u32 0 prefix / 1 suffix][u64 target uid][str key before][str key after]
     * [str scroll key][str rune text][i32 -1][i32 -1][lst(str) the used scroll keys][lst(str, u32) empty]
     * @param {number} tag the packet's wire code @param {string} enchantClass @param {boolean} isSuffix @param {bigint} targetUid
     * @param {string} keyBefore @param {string} keyAfter @param {string} scrollKey
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, enchantClass, isSuffix, targetUid, keyBefore, keyAfter, scrollKey) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT), this._i32(this.UNKNOWN_WORD), this._i32(this.UNKNOWN_WORD), this._u32(this.SUCCESS),
            this._str(enchantClass), this._u32(isSuffix ? this.SUFFIX_SIDE : this.PREFIX_SIDE), this._u64(targetUid),
            this._str(keyBefore), this._str(keyAfter), this._str(scrollKey), this._str(this.NO_RUNE_TEXT),
            this._i32(this.NO_FAIL_WORD), this._i32(this.NO_FAIL_WORD), this._cp([scrollKey].length + 1), this._str(scrollKey), this._cp(this.EMPTY_LIST),
        ]));
    }
}
