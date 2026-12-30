// [token][01][str unknown1][str featherKey][u32 unknown2][u32 unknown3][cp member count + 1] members: [u32 unknown4][bool hasObject] and, when
// it has the object, [str targetName][u8 unknown5][bool unknown6][bool unknown7]: a revived client's notice of the feather (featherKey, the
// ReviveEffects item it got) that landed on the character named targetName
export class WorldReviveRequest {
    static GUID = "942FF8D4F6F53EC6BEC4E208BA0108D9";
    static PRESENT = 1;

    /**
     * @param {Buffer} body
     * @returns {{ unknown1: string | null, featherKey: string | null, unknown2: number, unknown3: number,
     *   members: { unknown4: number, hasObject: boolean, targetName: string | null, unknown5: number | null, unknown6: boolean | null, unknown7: boolean | null }[] } | null}
     *   null = not that grammar
     */
    static read(body) {
        try {
            if (body.length < 17 || body[16] !== WorldReviveRequest.PRESENT) return null;
            const unknown1 = WorldReviveRequest._readStr(body, 17);
            const featherKey = WorldReviveRequest._readStr(body, unknown1.end);
            let at = featherKey.end;
            if (at + 8 > body.length) return null;
            const unknown2 = body.readUInt32BE(at);
            const unknown3 = body.readUInt32BE(at + 4);
            const count = WorldReviveRequest._readCp(body, at + 8);
            at = count.end;
            const members = [];
            for (let index = 0; index < count.value - 1; index += 1) {
                if (at + 5 > body.length) return null;
                const unknown4 = body.readUInt32BE(at);
                const hasObject = body[at + 4] !== 0;
                at += 5;
                if (!hasObject) {
                    members.push({ unknown4, hasObject, targetName: null, unknown5: null, unknown6: null, unknown7: null });
                    continue;
                }
                const targetName = WorldReviveRequest._readStr(body, at);
                if (targetName.end + 3 > body.length) return null;
                members.push({ unknown4, hasObject, targetName: targetName.text, unknown5: body[targetName.end], unknown6: body[targetName.end + 1] !== 0, unknown7: body[targetName.end + 2] !== 0 });
                at = targetName.end + 3;
            }
            if (at !== body.length) return null;
            return { unknown1: unknown1.text, featherKey: featherKey.text, unknown2, unknown3, members };
        } catch {
            return null;
        }
    }

    // [cp] 1 to 4 bytes, utf-8 shaped (this class is loaded by WorldWire, so it reads its own cps)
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
        const { value, end: start } = WorldReviveRequest._readCp(body, at);
        if (value === 0) return { text: null, end: start };
        const end = start + value - 1;
        if (end > body.length) throw new RangeError(`string past the body at ${start}`);
        return { text: body.subarray(start, end).toString("utf8"), end };
    }
}
