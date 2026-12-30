// Channel B (srcds <-> DSService, loopback TCP 27018) codec.
// The encoder salt is an explicit parameter (ChannelBEncoder.randomSalt()).
// Message field order = wire order.
// Stream grammar (per direction):
//   wire[0:8]  = 00 00 00 00 + BE32(salt)       first frame's iid overwritten after encryption
//   keystream  = SeedoneKeystream(salt), XORed over the whole stream from wire[0]
//   frame      = [8B iid][cat cp][len cp][body]  iid = 00x8 before encryption (frame 2+)
//   cat 0 body = [16B TypeGUID][01][payload]     generic object channel
//   cp         = 6-bit big-endian count: lead carries high bits
//                1B <= 0x7F; 2B C0|v>>6, 80|v&3F; 3B E0..; 4B F0..; 5B F8..; 6B FC..
//   int        = BE32; string = cp(utf8 length + 1) + utf8 (null = cp 0)
//   object     = [01] + fields | [00] = null   (written per nested class;
//                the [01] after the TypeGUID is the same marker for the message itself)
//   dictionary = cp(count + 1) (null = cp 0) + count x (key, value)
// x64 field layouts below.
import { randomBytes } from "node:crypto";
import { SeedoneKeystream } from "./SeedoneKeystream.js";

const KEYING_BYTES = 8;
const GENERIC_CATEGORY = 0;
const GENERIC_MARKER = 0x01;
const TYPE_GUID_BYTES = 16;

const CP_LEAD_MASK = { 2: 0x1f, 3: 0x0f, 4: 0x07, 5: 0x03, 6: 0x03 };
const CP_LEAD_PREFIX = { 2: 0xc0, 3: 0xe0, 4: 0xf0, 5: 0xf8, 6: 0xfc };
const CP_CAPACITY = { 2: 2 ** 11, 3: 2 ** 16, 4: 2 ** 21, 5: 2 ** 26, 6: 2 ** 32 };

function cpByteCount(lead) {
    if ((lead & 0x80) === 0) return 1;
    if ((lead & 0xe0) === 0xc0) return 2;
    if ((lead & 0xf0) === 0xe0) return 3;
    if ((lead & 0xf8) === 0xf0) return 4;
    if ((lead & 0xfc) === 0xf8) return 5;
    if ((lead & 0xfc) === 0xfc) return 6;
    return -1;
}

// { value, end } | null (needs more bytes); throws on an invalid lead/continuation
export function decodeCount(buffer, position) {
    if (position >= buffer.length) return null;
    const width = cpByteCount(buffer[position]);
    if (width < 0) throw new Error(`invalid cp lead 0x${buffer[position].toString(16)} at ${position}`);
    if (position + width > buffer.length) return null;
    if (width === 1) return { value: buffer[position], end: position + 1 };
    let value = (buffer[position] & CP_LEAD_MASK[width]) * 2 ** (6 * (width - 1));
    for (let k = 0; k < width - 1; k += 1) {
        const continuation = buffer[position + 1 + k];
        if ((continuation & 0xc0) !== 0x80) throw new Error(`invalid cp continuation at ${position + 1 + k}`);
        value += (continuation & 0x3f) * 2 ** (6 * (width - 2 - k));
    }
    return { value, end: position + width };
}

export function encodeCount(value) {
    if (!Number.isInteger(value) || value < 0 || value > 0xffffffff) throw new Error(`cp value out of range: ${value}`);
    if (value < 0x80) return Buffer.from([value]);
    let width = 2;
    while (width < 6 && value >= CP_CAPACITY[width]) width += 1;
    const out = Buffer.alloc(width);
    out[0] = CP_LEAD_PREFIX[width] | Math.floor(value / 2 ** (6 * (width - 1)));
    for (let k = 0; k < width - 1; k += 1) out[width - 1 - k] = 0x80 | (Math.floor(value / 2 ** (6 * k)) & 0x3f);
    return out;
}

function tryParseFrame(plain, position) {
    if (position + KEYING_BYTES > plain.length) return null;
    const category = decodeCount(plain, position + KEYING_BYTES);
    if (!category) return null;
    const length = decodeCount(plain, category.end);
    if (!length) return null;
    const bodyEnd = length.end + length.value;
    if (bodyEnd > plain.length) return null;
    return {
        frame: {
            instanceId: Buffer.from(plain.subarray(position, position + KEYING_BYTES)),
            category: category.value,
            body: Buffer.from(plain.subarray(length.end, bodyEnd)),
        },
        end: bodyEnd,
    };
}

export class ChannelBDecoder {
    constructor() {
        this._salt = null;
        this._keystream = null;
        this._pendingKeying = Buffer.alloc(0);
        this._plainTail = Buffer.alloc(0);
    }

    get salt() { return this._salt; }

    // feed wire chunks in arrival order; returns every frame completed so far
    feed(chunk) {
        if (this._salt === null) {
            this._pendingKeying = Buffer.concat([this._pendingKeying, chunk]);
            if (this._pendingKeying.length < KEYING_BYTES) return [];
            chunk = this._pendingKeying;
            this._pendingKeying = Buffer.alloc(0);
            this._salt = chunk.readUInt32BE(4);
            this._keystream = new SeedoneKeystream(this._salt);
        }
        const plain = this._keystream.xorInPlace(Buffer.from(chunk));
        this._plainTail = this._plainTail.length ? Buffer.concat([this._plainTail, plain]) : plain;
        const frames = [];
        let position = 0;
        for (;;) {
            const parsed = tryParseFrame(this._plainTail, position);
            if (!parsed) break;
            frames.push(parsed.frame);
            position = parsed.end;
        }
        this._plainTail = this._plainTail.subarray(position);
        return frames;
    }
}

export class ChannelBEncoder {
    // salt shape on the wire = rand() & 0xFFFF (engine EncryptWithAutoSalt)
    static randomSalt() {
        return randomBytes(2).readUInt16BE(0);
    }

    constructor(salt) {
        if (!Number.isInteger(salt)) throw new Error("salt is a caller parameter");
        this._salt = salt >>> 0;
        this._keystream = new SeedoneKeystream(this._salt);
        this._keyingSent = false;
    }

    get salt() { return this._salt; }

    // frames: [{ category, body, instanceId? }] -> wire bytes
    encode(frames) {
        const plain = Buffer.concat(frames.map((f) => Buffer.concat([
            f.instanceId ?? Buffer.alloc(KEYING_BYTES),
            encodeCount(f.category),
            encodeCount(f.body.length),
            f.body,
        ])));
        const wire = this._keystream.xorInPlace(plain);
        if (!this._keyingSent) {
            wire.writeUInt32BE(0, 0);
            wire.writeUInt32BE(this._salt, 4);
            this._keyingSent = true;
        }
        return wire;
    }
}

export function buildGenericBody(typeGuidHex, payload) {
    const guid = Buffer.from(typeGuidHex, "hex");
    if (guid.length !== TYPE_GUID_BYTES) throw new Error(`TypeGUID must be 16 bytes of hex: ${typeGuidHex}`);
    return Buffer.concat([guid, Buffer.from([GENERIC_MARKER]), payload]);
}

// { typeGuid, payload } | null when the frame is not a generic object frame
export function parseGenericFrame(frame) {
    if (frame.category !== GENERIC_CATEGORY) return null;
    const body = frame.body;
    if (body.length < TYPE_GUID_BYTES + 1 || body[TYPE_GUID_BYTES] !== GENERIC_MARKER) return null;
    return { typeGuid: body.subarray(0, TYPE_GUID_BYTES).toString("hex"), payload: body.subarray(TYPE_GUID_BYTES + 1) };
}

export function genericFrame(typeGuidHex, payload) {
    return { category: GENERIC_CATEGORY, body: buildGenericBody(typeGuidHex, payload) };
}

// GameInfo field order: the engine's RegisterServer order
const GAME_INFO_SCHEMA = [
    ["Name", "string"], ["Map", "string"], ["GameDir", "string"], ["Description", "string"],
    ["HostID", "int"], ["DSIP", "string"], ["DSPort", "int"],
];

// GameJoinMemberInfo is not modelled: only null is encodable
const NULL_ONLY_GAME_JOIN_MEMBER_INFO = Object.freeze({ nullOnly: "GameJoinMemberInfo" });

export const MESSAGE_SCHEMAS = Object.freeze({
    PingMessage: [["Tag", "int"]],
    PongMessage: [["Tag", "int"]],
    DSHostConnectionEstablish: [["DSID", "int"]],
    DSCommandMessage: [["CommandType", "int"], ["Command", "string"]],
    PvpCommandMessage: [["CommandInt", "int"], ["Arg", "string"]],
    PvpReportMessage: [["EventInt", "int"], ["Subject", "int"], ["Object", "int"], ["Arg", "string"]],
    RegisterServerMessage: [["TheInfo", { object: GAME_INFO_SCHEMA }]],
    // x64: no PvpGameInfo field
    PvpGameHostedMessage: [["HostInfo", NULL_ONLY_GAME_JOIN_MEMBER_INFO], ["TeamID", "int"], ["Tag", "int"], ["Config", "stringDictionary"]],
    KickMessage: [["Slot", "int"], ["NexonSN", "int"]],
});

function encodeString(text) {
    if (text === null || text === undefined) return encodeCount(0);
    const utf8 = Buffer.from(String(text), "utf8");
    return Buffer.concat([encodeCount(utf8.length + 1), utf8]);
}

function encodeFields(schema, value) {
    const parts = [];
    for (const [field, kind] of schema) {
        const fieldValue = value[field];
        if (kind === "int") {
            const b = Buffer.alloc(4);
            b.writeInt32BE(fieldValue | 0, 0);
            parts.push(b);
        } else if (kind === "string") {
            parts.push(encodeString(fieldValue));
        } else if (kind === "stringDictionary") {
            if (fieldValue === null || fieldValue === undefined) {
                parts.push(encodeCount(0));
            } else {
                const entries = Object.entries(fieldValue);
                parts.push(encodeCount(entries.length + 1));
                for (const [k, v] of entries) parts.push(encodeString(k), encodeString(v));
            }
        } else if (kind.nullOnly) {
            if (fieldValue !== null && fieldValue !== undefined) throw new Error(`${kind.nullOnly} encoding not modelled; pass null`);
            parts.push(Buffer.from([0]));
        } else if (fieldValue === null || fieldValue === undefined) {
            parts.push(Buffer.from([0]));
        } else {
            parts.push(Buffer.from([1]), encodeFields(kind.object, fieldValue));
        }
    }
    return Buffer.concat(parts);
}

function decodeString(payload, position) {
    let count;
    try { count = decodeCount(payload, position); } catch { return null; }
    if (!count) return null;
    if (count.value === 0) return { value: null, end: count.end };
    if (count.end + count.value - 1 > payload.length) return null;
    return { value: payload.subarray(count.end, count.end + count.value - 1).toString("utf8"), end: count.end + count.value - 1 };
}

function decodeFields(schema, payload, position) {
    const value = {};
    for (const [field, kind] of schema) {
        if (kind === "int") {
            if (position + 4 > payload.length) return null;
            value[field] = payload.readInt32BE(position);
            position += 4;
        } else if (kind === "string") {
            const s = decodeString(payload, position);
            if (!s) return null;
            value[field] = s.value;
            position = s.end;
        } else if (kind === "stringDictionary") {
            let count;
            try { count = decodeCount(payload, position); } catch { return null; }
            if (!count) return null;
            position = count.end;
            if (count.value === 0) { value[field] = null; continue; }
            const dictionary = {};
            for (let k = 0; k < count.value - 1; k += 1) {
                const key = decodeString(payload, position);
                if (!key) return null;
                const entry = decodeString(payload, key.end);
                if (!entry) return null;
                dictionary[key.value] = entry.value;
                position = entry.end;
            }
            value[field] = dictionary;
        } else {
            if (position >= payload.length) return null;
            const marker = payload[position];
            position += 1;
            if (marker === 0) { value[field] = null; continue; }
            if (marker !== 1 || kind.nullOnly) return null;
            const nested = decodeFields(kind.object, payload, position);
            if (!nested) return null;
            value[field] = nested.value;
            position = nested.end;
        }
    }
    return { value, end: position };
}

export function encodeMessage(schemaName, value) {
    return encodeFields(MESSAGE_SCHEMAS[schemaName], value);
}

// strict: the payload must be consumed exactly, otherwise null (= not this shape)
export function decodeMessage(schemaName, payload) {
    const decoded = decodeFields(MESSAGE_SCHEMAS[schemaName], payload, 0);
    return decoded && decoded.end === payload.length ? decoded.value : null;
}
