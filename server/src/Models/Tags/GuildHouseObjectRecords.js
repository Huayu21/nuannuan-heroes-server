import { Tag } from "./Tag.js";

// (the records a guild house object answers with: two lists of records, the full form and the short form)
export class GuildHouseObjectRecords extends Tag {
    static GUID = "159E7585A0CB314FA6A322B0846741D7";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static LIST1_CP_FULL = 0;
    static LIST1_CP_SHORT = 1;
    static UNKNOWN_1 = "test";
    static UNKNOWN_2 = "test";
    static UNKNOWN_3 = 2;
    static UNKNOWN_4 = 0;
    static UNKNOWN_5 = 1;
    static UNKNOWN_8 = "test";
    static UNKNOWN_9 = "test";
    static UNKNOWN_10 = null;
    static UNKNOWN_11 = "guild_cooking_supper_lv3";
    static UNKNOWN_12 = 1;
    static UNKNOWN_15 = 0xFFFFFFFFFFFFFFFFn;
    static UNKNOWN_16 = 0xFFFFFFFFFFFFFFFFn;
    static UNKNOWN_17 = 0xFFFFFFFFFFFFFFFFn;
    // [unknown6 = unknown13, unknown7 = unknown14] per record
    static UNKNOWN_6_7_FULL = Object.freeze([
        [0x1352701, 0xc332], [0x1352708, 0xc9b1], [0x135270f, 0xc900], [0x1352716, 0xccf3], [0x1352763, 0xc27b], [0x135276a, 0xc493],
        [0x1352771, 0xcc5f], [0x1352778, 0xcd37], [0x13527c4, 0xd948], [0x13527cb, 0xc7e4], [0x13527d2, 0xc9be], [0x13527d9, 0xc86d],
        [0x1352825, 0xc1da], [0x135282c, 0xc321], [0x135283a, 0xc3a9], [0x1352841, 0xc3ff], [0x135288f, 0xbf30], [0x1352895, 0xc1fd],
        [0x135289c, 0xc5d5], [0x13528a3, 0xc87d], [0x13528ef, 0xc46c], [0x13528f6, 0xd059], [0x13528fd, 0xce9d], [0x1352904, 0xcf53],
    ].map(pair => Object.freeze(pair)));
    static UNKNOWN_6_7_SHORT = Object.freeze([Object.freeze([0x1352958, 0xce06])]);

    /** the full form @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this._body(this.LIST1_CP_FULL, this.UNKNOWN_6_7_FULL));
    }

    /** the short form @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialShort(tag) {
        return this._frame(tag, this._body(this.LIST1_CP_SHORT, this.UNKNOWN_6_7_SHORT));
    }

    /**
     * [route][01][cp list1][list2 {[01][str][str][u32][u32][u32][u32 unknown6][u32 unknown7]}]
     * [list3 {[01][str][str][str][str][u32][u32 unknown13][u32 unknown14][u64][u64][u64]}]
     */
    static _body(list1Cp, pairs) {
        return Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._cp(list1Cp),
            this._cp(pairs.length + 1),
            ...pairs.flatMap(([unknown6, unknown7]) => [
                this._u8(this.PRESENT), this._str(this.UNKNOWN_1), this._str(this.UNKNOWN_2),
                this._u32(this.UNKNOWN_3), this._u32(this.UNKNOWN_4), this._u32(this.UNKNOWN_5), this._u32(unknown6), this._u32(unknown7),
            ]),
            this._cp(pairs.length + 1),
            ...pairs.flatMap(([unknown13, unknown14]) => [
                this._u8(this.PRESENT), this._str(this.UNKNOWN_8), this._str(this.UNKNOWN_9), this._str(this.UNKNOWN_10), this._str(this.UNKNOWN_11),
                this._u32(this.UNKNOWN_12), this._u32(unknown13), this._u32(unknown14), this._u64(this.UNKNOWN_15), this._u64(this.UNKNOWN_16), this._u64(this.UNKNOWN_17),
            ]),
        ]);
    }
}
