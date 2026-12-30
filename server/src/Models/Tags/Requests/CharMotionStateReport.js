// [token][01][u64 charId][u8 unknown2][u32 unknown3][u32 unknown4][cp entry count + 1] entries: [str stateName][u32 value]: the motions a
// char's client played since its last report
export class CharMotionStateReport {
    static GUID = "3D9F7FC8935F39DAB45E2CE27C53D301";
    static PRESENT = 1;

    /**
     * @param {Buffer} body
     * @returns {{ charId: bigint, unknown2: number, unknown3: number, unknown4: number, entries: { stateName: string | null, value: number }[] } | null}
     *   null = not that grammar
     */
    static read(body) {
        try {
            if (body.length < 35 || body[16] !== CharMotionStateReport.PRESENT) return null;
            const charId = body.readBigUInt64BE(17);
            const unknown2 = body[25];
            const unknown3 = body.readUInt32BE(26);
            const unknown4 = body.readUInt32BE(30);
            const count = CharMotionStateReport._readCp(body, 34);
            let at = count.end;
            const entries = [];
            for (let index = 0; index < count.value - 1; index += 1) {
                const stateName = CharMotionStateReport._readStr(body, at);
                if (stateName.end + 4 > body.length) return null;
                entries.push({ stateName: stateName.text, value: body.readUInt32BE(stateName.end) });
                at = stateName.end + 4;
            }
            if (at !== body.length) return null;
            return { charId, unknown2, unknown3, unknown4, entries };
        } catch {
            return null;
        }
    }

    // [cp] 1 to 4 bytes, utf-8 shaped
    static _readCp(body, at) {
        const lead = body[at];
        if (lead === undefined) throw new RangeError(`cp past the body at ${at}`);
        const size = lead < 0x80 ? 1 : (lead & 0xE0) === 0xC0 ? 2 : (lead & 0xF0) === 0xE0 ? 3 : 4;
        if (at + size > body.length) throw new RangeError(`cp past the body at ${at}`);
        let value = size === 1 ? lead : lead & (0xFF >> (size + 1));
        for (let index = 1; index < size; index += 1) value = (value << 6) | (body[at + index] & 0x3F);
        return { value, end: at + size };
    }

    // [cp utf8 length + 1] utf8, cp 0 = null
    static _readStr(body, at) {
        const { value, end: start } = CharMotionStateReport._readCp(body, at);
        if (value === 0) return { text: null, end: start };
        const end = start + value - 1;
        if (end > body.length) throw new RangeError(`string past the body at ${start}`);
        return { text: body.subarray(start, end).toString("utf8"), end };
    }
}
