export class Tag {
    static ROUTE_TAG = 0;

    static get guid() {
        return this.GUID;
    }

    /** [00 x 8][cp tag][cp body length] body @param {number} tag the packet's wire code @param {Buffer} body @returns {Buffer} */
    static _frame(tag, body) {
        return Buffer.concat([Buffer.alloc(8), this._cp(tag), this._cp(body.length), body]);
    }

    /** @param {number} value @returns {Buffer} the compact length form: utf-8 shaped, 1 to 4 bytes */
    static _cp(value) {
        if (value < 0x80) return Buffer.from([value]);
        if (value < 0x800) return Buffer.from([0xC0 | (value >> 6), 0x80 | (value & 0x3F)]);
        if (value < 0x10000) return Buffer.from([0xE0 | (value >> 12), 0x80 | ((value >> 6) & 0x3F), 0x80 | (value & 0x3F)]);
        return Buffer.from([0xF0 | (value >> 18), 0x80 | ((value >> 12) & 0x3F), 0x80 | ((value >> 6) & 0x3F), 0x80 | (value & 0x3F)]);
    }

    /** @param {number} value @param {number} min @param {number} max @returns {number} value, refused when it is not a whole number in min..max */
    static _whole(value, min, max) {
        if (!Number.isInteger(value) || value < min || value > max) throw new RangeError(`${this.name}: ${value} is not a whole number in ${min}..${max}`);
        return value;
    }

    /** @param {number} value @returns {Buffer} */
    static _u8(value) {
        return Buffer.from([this._whole(value, 0, 0xFF)]);
    }

    /** @param {number | string} value a number, or "0x..." the 4 bytes as they came (-0, NaN) @returns {Buffer} big-endian */
    static _f32(value) {
        if (typeof value === "string") return Buffer.from(value.slice(2), "hex");
        if (typeof value !== "number" || Number.isNaN(value)) throw new RangeError(`${this.name}: ${value} is not a number`);
        const bytes = Buffer.alloc(4);
        bytes.writeFloatBE(value);
        return bytes;
    }

    /** @param {number} value @returns {Buffer} big-endian */
    static _i32(value) {
        const bytes = Buffer.alloc(4);
        bytes.writeInt32BE(this._whole(value, -0x80000000, 0x7FFFFFFF));
        return bytes;
    }

    /** @param {number} value @returns {Buffer} big-endian */
    static _u16(value) {
        const bytes = Buffer.alloc(2);
        bytes.writeUInt16BE(this._whole(value, 0, 0xFFFF));
        return bytes;
    }

    /** @param {number} value @returns {Buffer} big-endian */
    static _u32(value) {
        const bytes = Buffer.alloc(4);
        bytes.writeUInt32BE(this._whole(value, 0, 0xFFFFFFFF));
        return bytes;
    }

    /** @param {bigint} value @returns {Buffer} big-endian */
    static _u64(value) {
        const bytes = Buffer.alloc(8);
        bytes.writeBigUInt64BE(value);
        return bytes;
    }

    /** L([str name][i32 value]) @param {[string, number][]} stats @returns {Buffer} */
    static _statList(stats) {
        return Buffer.concat([this._cp(stats.length + 1), ...stats.flatMap(([stat, value]) => [this._str(stat), this._i32(value)])]);
    }

    /** [cp byte length + 1] bytes @param {string} hex @returns {Buffer} */
    static _idHex(hex) {
        const bytes = Buffer.from(hex, "hex");
        return Buffer.concat([this._cp(bytes.length + 1), bytes]);
    }

    /** @param {string | null} familyName none = "" @returns {Buffer} */
    static _familyName(familyName) {
        return this._str(familyName ?? "");
    }

    /** @param {bigint | null} familyId none = all ones @returns {Buffer} */
    static _familyId(familyId) {
        return this._u64(familyId ?? 0xFFFFFFFFFFFFFFFFn);
    }

    /** [cp utf8 length + 1] utf8, null = cp 0 @param {string | null} text @returns {Buffer} */
    static _str(text) {
        if (text === null) return this._cp(0);
        const bytes = Buffer.from(text, "utf8");
        return Buffer.concat([this._cp(bytes.length + 1), bytes]);
    }
}
