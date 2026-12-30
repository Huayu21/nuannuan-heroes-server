import { isDeepStrictEqual } from "node:util";
import { WorldWire } from "../Wires/WorldWire.js";

/*
 * Encodings (key suffix):
 *   Byte u8; U16 U32 I32 U64 F32 F64 big-endian (little-endian when static littleEndian);
 *   Cp = world varint (UTF-8 style code point); Scalar = [u8 size 1|2|4|8][signed LE value]; Varint = 7-bit length varint;
 *   IpV4 = 4 bytes in network order; Utf8 = [cp byteLength + 1 (0 = null)] bytes; Latin1 = [varint byteLength] bytes;
 *   Hex = raw bytes: fixed (bytes: n), [cp byteLength + 1] (lengthPlusOneCp), or to the end of the region (rest).
 * Layout entries:
 *   { record: "key", fields }              [u8 present] fields when present = 1
 *   { list: "key", present, fields }       [cp n + 1 (0 = null)] n x ([u8 present] when present) fields
 *   { list: "key", count: "U32", fields }  [u32 n] n x fields
 *   { items: "key", field }                list of one field
 *   { sized: "lengthKey", fields }         [length] region
 */
export class TagLayout {
    static HEADER_HEX = "0000000000000000";

    // [00 x 8][cp tag][cp bodyLength] body
    static worldFrame(tag, body) {
        return [
            { field: "frame.headerHex", bytes: 8, equals: TagLayout.HEADER_HEX },
            { field: "frame.tagCp", equals: tag },
            { sized: "frame.bodyLengthCp", fields: body },
        ];
    }

    // route frame: [16-byte route GUID] body
    static routeFrame(guidHex, body) {
        return TagLayout.worldFrame(0, [{ field: "frame.routeGuidHex", bytes: 16, equals: guidHex }, ...body]);
    }

    // [13 57][scalar payloadLength][u8 messageType]([u16 LE rmiId] when messageType 1 = RMI) args
    static proudNetFrame(messageType, rmiId, args) {
        return [
            { field: "frame.magicHex", bytes: 2, equals: "1357" },
            { sized: "frame.payloadLengthScalar", fields: [
                { field: "frame.messageTypeByte", equals: messageType },
                ...(rmiId === null ? [] : [{ field: "frame.rmiIdU16", equals: rmiId }]),
                ...args,
            ] },
        ];
    }

    static assertObject(value, label) {
        if (value === null || typeof value !== "object" || Array.isArray(value)) throw new TypeError(`${label} must be an object`);
    }

    static read(Cls, input) {
        if (!Buffer.isBuffer(input) && !(input instanceof Uint8Array)) throw new TypeError(`${Cls.name}.deserialize requires a Buffer or Uint8Array`);
        const buf = Buffer.from(input);
        const cursor = { buf, pos: 0, end: buf.length, Cls };
        const data = {};
        TagLayout._readEntries(cursor, data, Cls.layout, "");
        if (cursor.pos !== cursor.end) throw new Error(`${Cls.name}: unexpected bytes after the last field at ${cursor.pos}`);
        return data;
    }

    static write(Cls, data) {
        TagLayout.assertObject(data, Cls.name);
        const used = new Set();
        const parts = TagLayout._writeEntries(Cls, data, Cls.layout, "", used, Cls.name);
        TagLayout._assertUsed(data, used, Cls.name);
        const bin = Buffer.concat(parts);
        const reread = TagLayout.read(Cls, bin);
        if (!isDeepStrictEqual(JSON.parse(JSON.stringify(reread)), JSON.parse(JSON.stringify({ ...data })))) {
            throw new Error(`${Cls.name}: the written bytes do not read back as the same data`);
        }
        return bin;
    }

    static withDerivedLengths(Cls, data) {
        TagLayout.assertObject(data, Cls.name);
        const out = structuredClone({ ...data });
        TagLayout._derive(Cls, out, Cls.layout, "");
        return out;
    }

    static _readEntries(cursor, target, entries, prefix) {
        for (const entry of entries) {
            if (typeof entry === "string") {
                TagLayout._readField(cursor, target, { field: entry }, prefix);
            } else if (entry.field !== undefined && entry.items === undefined) {
                TagLayout._readField(cursor, target, entry, prefix);
            } else if (entry.record !== undefined) {
                const key = `${prefix}${entry.record}`;
                if (TagLayout._readPresent(cursor, target, `${key}.presentFlagByte`)) TagLayout._readEntries(cursor, target, TagLayout._fields(entry), `${key}.`);
            } else if (entry.list !== undefined || entry.items !== undefined) {
                TagLayout._readList(cursor, target, entry, prefix);
            } else if (entry.sized !== undefined) {
                const lengthKey = `${prefix}${entry.sized}`;
                TagLayout._readField(cursor, target, { field: entry.sized }, prefix);
                const length = target[lengthKey];
                TagLayout._need(cursor, length, lengthKey);
                const inner = { ...cursor, end: cursor.pos + length };
                TagLayout._readEntries(inner, target, TagLayout._fields(entry), prefix);
                if (inner.pos !== inner.end) throw new Error(`${cursor.Cls.name}: ${lengthKey} ${length} leaves ${inner.end - inner.pos} bytes unread`);
                cursor.pos = inner.pos;
            } else {
                throw new Error(`${cursor.Cls.name}: unknown layout entry ${JSON.stringify(entry)}`);
            }
        }
    }

    static _readPresent(cursor, target, key) {
        TagLayout._readField(cursor, target, { field: key }, "");
        if (target[key] > 1) throw new Error(`${cursor.Cls.name}: presence byte ${target[key]} in ${key}`);
        return target[key] === 1;
    }

    static _readList(cursor, target, entry, prefix) {
        const key = `${prefix}${entry.list ?? entry.items}`;
        const countKey = entry.count === "U32" ? `${key}.countU32` : `${key}.countPlusOneCp`;
        TagLayout._readField(cursor, target, { field: countKey }, "");
        let count = target[countKey];
        if (entry.count !== "U32") {
            if (count === 0) {
                target[key] = null;
                return;
            }
            count -= 1;
        }
        if (count > cursor.end - cursor.pos) throw new Error(`${cursor.Cls.name}: ${countKey} ${count} cannot fit`);
        const list = [];
        for (let index = 0; index < count; index += 1) {
            const element = {};
            if (entry.items !== undefined) {
                TagLayout._readField(cursor, element, { ...TagLayout._spec(entry.field) }, "");
                list.push(TagLayout._itemIsObject(entry) ? element : element[TagLayout._name(entry.field)]);
                continue;
            }
            if (!entry.present || TagLayout._readPresent(cursor, element, "presentFlagByte")) TagLayout._readEntries(cursor, element, TagLayout._fields(entry), "");
            list.push(element);
        }
        target[key] = list;
    }

    static _readField(cursor, target, spec, prefix) {
        const key = `${prefix}${spec.field}`;
        const type = TagLayout.type(key);
        const label = cursor.Cls.name;
        if (type === "Utf8" || type === "Latin1" || (type === "Hex" && spec.lengthPlusOneCp)) {
            const lengthKey = TagLayout.lengthKey(key, type);
            TagLayout._readField(cursor, target, { field: lengthKey }, "");
            const lengthValue = target[lengthKey];
            if (type !== "Latin1" && lengthValue === 0) {
                target[key] = null;
                return;
            }
            const size = type === "Latin1" ? lengthValue : lengthValue - 1;
            TagLayout._need(cursor, size, key);
            const bytes = cursor.buf.subarray(cursor.pos, cursor.pos + size);
            cursor.pos += size;
            if (type === "Hex") target[key] = bytes.toString("hex").toUpperCase();
            else {
                const value = bytes.toString(type === "Utf8" ? "utf8" : "latin1");
                if (!Buffer.from(value, type === "Utf8" ? "utf8" : "latin1").equals(bytes)) throw new Error(`${label}: ${key} does not re-encode`);
                target[key] = spec.text ? spec.text.parse(value) : value;
            }
        } else {
            target[key] = TagLayout._readScalar(cursor, key, type, spec);
        }
        if (spec.equals !== undefined && target[key] !== spec.equals) {
            throw new Error(`${label}: ${key} is ${JSON.stringify(target[key])}, the supported form has ${JSON.stringify(spec.equals)}`);
        }
    }

    static _readScalar(cursor, key, type, spec) {
        const { buf } = cursor;
        const le = cursor.Cls.littleEndian === true;
        const label = cursor.Cls.name;
        if (type === "Cp") {
            TagLayout._need(cursor, 1, key);
            const first = buf[cursor.pos];
            const size = first < 0x80 ? 1 : (first & 0xE0) === 0xC0 ? 2 : (first & 0xF0) === 0xE0 ? 3 : (first & 0xF8) === 0xF0 ? 4 : 0;
            if (size === 0) throw new Error(`${label}: invalid cp prefix in ${key} at ${cursor.pos}`);
            TagLayout._need(cursor, size, key);
            const bytes = buf.subarray(cursor.pos, cursor.pos + size);
            const { value } = WorldWire._decodeCp(bytes, 0);
            if (!WorldWire._encodeCp(value).equals(bytes)) throw new Error(`${label}: noncanonical cp in ${key}`);
            cursor.pos += size;
            return value;
        }
        if (type === "Scalar") {
            TagLayout._need(cursor, 1, key);
            const size = buf[cursor.pos];
            if (![1, 2, 4, 8].includes(size)) throw new Error(`${label}: scalar size byte ${size} in ${key}`);
            TagLayout._need(cursor, 1 + size, key);
            const at = cursor.pos + 1;
            const value = size === 1 ? buf.readInt8(at) : size === 2 ? buf.readInt16LE(at) : size === 4 ? buf.readInt32LE(at) : Number(buf.readBigInt64LE(at));
            if (!TagLayout._scalarBytes(value).equals(buf.subarray(cursor.pos, at + size))) throw new Error(`${label}: noncanonical scalar in ${key}`);
            cursor.pos = at + size;
            return value;
        }
        if (type === "Varint") {
            let value = 0;
            for (let shift = 0; ; shift += 7) {
                TagLayout._need(cursor, 1, key);
                const byte = buf[cursor.pos];
                cursor.pos += 1;
                value += (byte & 0x7F) * 2 ** shift;
                if ((byte & 0x80) === 0) break;
                if (shift > 28) throw new Error(`${label}: varint too long in ${key}`);
            }
            return value;
        }
        let size = { Byte: 1, U16: 2, U32: 4, I32: 4, U64: 8, F32: 4, F64: 8, IpV4: 4 }[type];
        if (type === "Hex") size = spec.rest ? cursor.end - cursor.pos : spec.bytes;
        if (!Number.isInteger(size)) throw new Error(`${label}: no byte count for ${key}`);
        TagLayout._need(cursor, size, key);
        const bytes = buf.subarray(cursor.pos, cursor.pos + size);
        cursor.pos += size;
        switch (type) {
            case "Hex": return bytes.toString("hex").toUpperCase();
            case "IpV4": return [...bytes].join(".");
            case "Byte": return bytes[0];
            case "U16": return le ? bytes.readUInt16LE() : bytes.readUInt16BE();
            case "U32": return le ? bytes.readUInt32LE() : bytes.readUInt32BE();
            case "I32": return le ? bytes.readInt32LE() : bytes.readInt32BE();
            case "U64": {
                const integer = le ? bytes.readBigUInt64LE() : bytes.readBigUInt64BE();
                return integer <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(integer) : integer.toString();
            }
            default: {
                const value = type === "F32" ? (le ? bytes.readFloatLE() : bytes.readFloatBE()) : (le ? bytes.readDoubleLE() : bytes.readDoubleBE());
                return Number.isFinite(value) && !Object.is(value, -0) ? value : `0x${bytes.toString("hex").toUpperCase()}`;
            }
        }
    }

    static _writeEntries(Cls, source, entries, prefix, used, label) {
        const parts = [];
        for (const entry of entries) {
            if (typeof entry === "string" || (entry.field !== undefined && entry.items === undefined)) {
                parts.push(...TagLayout._writeField(Cls, source, TagLayout._spec(entry), prefix, used, label));
            } else if (entry.record !== undefined) {
                const presentKey = `${prefix}${entry.record}.presentFlagByte`;
                parts.push(...TagLayout._writePresent(Cls, source, presentKey, used, label));
                if (source[presentKey] === 1) parts.push(Buffer.concat(TagLayout._writeEntries(Cls, source, TagLayout._fields(entry), `${prefix}${entry.record}.`, used, label)));
            } else if (entry.list !== undefined || entry.items !== undefined) {
                parts.push(Buffer.concat(TagLayout._writeList(Cls, source, entry, prefix, used, label)));
            } else if (entry.sized !== undefined) {
                const lengthKey = `${prefix}${entry.sized}`;
                const region = Buffer.concat(TagLayout._writeEntries(Cls, source, TagLayout._fields(entry), prefix, used, label));
                TagLayout._has(source, lengthKey, label);
                if (source[lengthKey] !== region.length) throw new Error(`${label}: ${lengthKey} ${source[lengthKey]} does not match the ${region.length}-byte region`);
                parts.push(...TagLayout._writeField(Cls, source, { field: entry.sized }, prefix, used, label), region);
            } else {
                throw new Error(`${label}: unknown layout entry ${JSON.stringify(entry)}`);
            }
        }
        return parts;
    }

    static _writePresent(Cls, source, key, used, label) {
        TagLayout._has(source, key, label);
        if (source[key] !== 0 && source[key] !== 1) throw new RangeError(`${label}: ${key} must be 0 or 1`);
        return TagLayout._writeField(Cls, source, { field: key }, "", used, label);
    }

    static _writeList(Cls, source, entry, prefix, used, label) {
        const key = `${prefix}${entry.list ?? entry.items}`;
        const countKey = entry.count === "U32" ? `${key}.countU32` : `${key}.countPlusOneCp`;
        TagLayout._has(source, key, label);
        TagLayout._has(source, countKey, label);
        used.add(key);
        const list = source[key];
        if (list === null && entry.count !== "U32") {
            if (source[countKey] !== 0) throw new Error(`${label}: ${countKey} must be 0 for a null ${key}`);
            return TagLayout._writeField(Cls, source, { field: countKey }, "", used, label);
        }
        if (!Array.isArray(list)) throw new TypeError(`${label}: ${key} must be an array${entry.count === "U32" ? "" : " or null"}`);
        const expected = entry.count === "U32" ? list.length : list.length + 1;
        if (source[countKey] !== expected) throw new Error(`${label}: ${countKey} ${source[countKey]} does not match ${list.length} elements`);
        const parts = TagLayout._writeField(Cls, source, { field: countKey }, "", used, label);
        list.forEach((element, index) => {
            const elementLabel = `${label}.${key}[${index}]`;
            if (entry.items !== undefined) {
                const spec = TagLayout._spec(entry.field);
                if (!TagLayout._itemIsObject(entry)) {
                    parts.push(...TagLayout._writeField(Cls, { [spec.field]: element }, spec, "", new Set(), elementLabel));
                    return;
                }
                TagLayout.assertObject(element, elementLabel);
                const itemUsed = new Set();
                parts.push(...TagLayout._writeField(Cls, element, spec, "", itemUsed, elementLabel));
                TagLayout._assertUsed(element, itemUsed, elementLabel);
                return;
            }
            TagLayout.assertObject(element, elementLabel);
            const elementUsed = new Set();
            if (entry.present) {
                parts.push(...TagLayout._writePresent(Cls, element, "presentFlagByte", elementUsed, elementLabel));
                if (element.presentFlagByte === 1) parts.push(Buffer.concat(TagLayout._writeEntries(Cls, element, TagLayout._fields(entry), "", elementUsed, elementLabel)));
            } else {
                parts.push(Buffer.concat(TagLayout._writeEntries(Cls, element, TagLayout._fields(entry), "", elementUsed, elementLabel)));
            }
            TagLayout._assertUsed(element, elementUsed, elementLabel);
        });
        return parts;
    }

    static _writeField(Cls, source, spec, prefix, used, label) {
        const key = `${prefix}${spec.field}`;
        const type = TagLayout.type(key);
        TagLayout._has(source, key, label);
        used.add(key);
        const value = source[key];
        if (spec.equals !== undefined && value !== spec.equals) throw new Error(`${label}: ${key} must be ${JSON.stringify(spec.equals)}`);
        if (type === "Utf8" || type === "Latin1" || (type === "Hex" && spec.lengthPlusOneCp)) {
            const lengthKey = TagLayout.lengthKey(key, type);
            TagLayout._has(source, lengthKey, label);
            used.add(lengthKey);
            if (value === null && type !== "Latin1") {
                if (source[lengthKey] !== 0) throw new Error(`${label}: ${lengthKey} must be 0 for a null ${key}`);
                return [TagLayout._scalar(Cls, 0, lengthKey, "Cp", {}, label)];
            }
            let bytes;
            if (type === "Hex") bytes = TagLayout._hex(value, key, label);
            else {
                const text = spec.text ? spec.text.format(value) : value;
                if (typeof text !== "string") throw new TypeError(`${label}: ${key} must be a string`);
                bytes = Buffer.from(text, type === "Utf8" ? "utf8" : "latin1");
                if (bytes.toString(type === "Utf8" ? "utf8" : "latin1") !== text) throw new Error(`${label}: ${key} cannot be encoded`);
            }
            const expected = type === "Latin1" ? bytes.length : bytes.length + 1;
            if (source[lengthKey] !== expected) throw new Error(`${label}: ${lengthKey} ${source[lengthKey]} does not match ${key} (${bytes.length} bytes)`);
            return [TagLayout._scalar(Cls, expected, lengthKey, TagLayout.type(lengthKey), {}, label), bytes];
        }
        return [TagLayout._scalar(Cls, value, key, type, spec, label)];
    }

    static _scalar(Cls, value, key, type, spec, label) {
        const le = Cls.littleEndian === true;
        if (type === "Hex") {
            const bytes = TagLayout._hex(value, key, label);
            if (spec.bytes !== undefined && bytes.length !== spec.bytes) throw new Error(`${label}: ${key} must hold ${spec.bytes} bytes`);
            if (spec.bytes === undefined && !spec.rest) throw new Error(`${label}: no byte count for ${key}`);
            return bytes;
        }
        if (type === "IpV4") {
            const octets = typeof value === "string" ? value.split(".").map(Number) : [];
            if (octets.length !== 4 || !octets.every((octet) => Number.isInteger(octet) && octet >= 0 && octet <= 255)) {
                throw new TypeError(`${label}: ${key} must be "a.b.c.d"`);
            }
            return Buffer.from(octets);
        }
        if (type === "U64") {
            if (!(typeof value === "number" && Number.isSafeInteger(value) && value >= 0) && !(typeof value === "string" && /^(0|[1-9][0-9]*)$/.test(value))) {
                throw new TypeError(`${label}: ${key} must be a safe integer or a decimal integer string`);
            }
            const integer = BigInt(value);
            if (integer > 0xFFFFFFFFFFFFFFFFn) throw new RangeError(`${label}: ${key} exceeds u64`);
            const bytes = Buffer.alloc(8);
            if (le) bytes.writeBigUInt64LE(integer); else bytes.writeBigUInt64BE(integer);
            return bytes;
        }
        if (type === "F32" || type === "F64") {
            const size = type === "F32" ? 4 : 8;
            if (typeof value === "string" && new RegExp(`^0x[0-9A-Fa-f]{${size * 2}}$`).test(value)) return Buffer.from(value.slice(2), "hex");
            if (typeof value !== "number" || !Number.isFinite(value) || Object.is(value, -0) || (type === "F32" && Math.fround(value) !== value)) {
                throw new TypeError(`${label}: ${key} must be an exact finite ${type.toLowerCase()} or "0x" + ${size * 2} hex digits`);
            }
            const bytes = Buffer.alloc(size);
            if (type === "F32") { if (le) bytes.writeFloatLE(value); else bytes.writeFloatBE(value); } else if (le) bytes.writeDoubleLE(value); else bytes.writeDoubleBE(value);
            return bytes;
        }
        const ranges = {
            Byte: [0, 0xFF], U16: [0, 0xFFFF], U32: [0, 0xFFFFFFFF], I32: [-0x80000000, 0x7FFFFFFF], Cp: [0, 0x10FFFF],
            Scalar: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER], Varint: [0, 0x7FFFFFFF],
        };
        if (!ranges[type]) throw new Error(`${label}: unknown encoding of ${key}`);
        const [min, max] = ranges[type];
        if (!Number.isInteger(value) || value < min || value > max) throw new RangeError(`${label}: ${key} out of range (${JSON.stringify(value)})`);
        if (type === "Cp") return WorldWire._encodeCp(value);
        if (type === "Scalar") return TagLayout._scalarBytes(value);
        if (type === "Varint") {
            const out = [];
            let rest = value;
            do { out.push((rest & 0x7F) | (rest > 0x7F ? 0x80 : 0)); rest = Math.floor(rest / 128); } while (rest > 0);
            return Buffer.from(out);
        }
        const bytes = Buffer.alloc({ Byte: 1, U16: 2 }[type] ?? 4);
        if (type === "Byte") bytes[0] = value;
        if (type === "U16") { if (le) bytes.writeUInt16LE(value); else bytes.writeUInt16BE(value); }
        if (type === "U32") { if (le) bytes.writeUInt32LE(value); else bytes.writeUInt32BE(value); }
        if (type === "I32") { if (le) bytes.writeInt32LE(value); else bytes.writeInt32BE(value); }
        return bytes;
    }

    static _derive(Cls, data, entries, prefix) {
        for (const entry of entries) {
            if (typeof entry === "string" || (entry.field !== undefined && entry.items === undefined)) {
                const spec = TagLayout._spec(entry);
                const key = `${prefix}${spec.field}`;
                const type = TagLayout.type(key);
                if (spec.equals !== undefined && !Object.hasOwn(data, key)) data[key] = spec.equals;
                if (type === "Utf8" || type === "Latin1" || (type === "Hex" && spec.lengthPlusOneCp)) {
                    const value = data[key];
                    const text = value !== null && spec.text ? spec.text.format(value) : value;
                    const size = value === null ? -1 : type === "Hex" ? value.length / 2 : Buffer.byteLength(text, type === "Utf8" ? "utf8" : "latin1");
                    data[TagLayout.lengthKey(key, type)] = type === "Latin1" ? size : size + 1;
                }
            } else if (entry.record !== undefined) {
                const presentKey = `${prefix}${entry.record}.presentFlagByte`;
                if (!Object.hasOwn(data, presentKey) && Object.keys(data).some((key) => key.startsWith(`${prefix}${entry.record}.`))) data[presentKey] = 1;
                if (data[presentKey] === 1) TagLayout._derive(Cls, data, TagLayout._fields(entry), `${prefix}${entry.record}.`);
            } else if (entry.list !== undefined || entry.items !== undefined) {
                const key = `${prefix}${entry.list ?? entry.items}`;
                const list = data[key];
                if (entry.count === "U32") data[`${key}.countU32`] = list.length;
                else data[`${key}.countPlusOneCp`] = list === null ? 0 : list.length + 1;
                if (entry.list !== undefined && list !== null) {
                    for (const element of list) {
                        if (entry.present && !Object.hasOwn(element, "presentFlagByte")) element.presentFlagByte = 1;
                        if (!entry.present || element.presentFlagByte === 1) TagLayout._derive(Cls, element, TagLayout._fields(entry), "");
                    }
                }
                if (entry.items !== undefined && list !== null && TagLayout._itemIsObject(entry)) {
                    for (const element of list) TagLayout._derive(Cls, element, [entry.field], "");
                }
            } else if (entry.sized !== undefined) {
                TagLayout._derive(Cls, data, TagLayout._fields(entry), prefix);
                const region = Buffer.concat(TagLayout._writeEntries(Cls, data, TagLayout._fields(entry), prefix, new Set(), Cls.name));
                data[`${prefix}${entry.sized}`] = region.length;
            }
        }
    }

    static fromOrdered(entries, values, prefix, out) {
        TagLayout.assertObject(values, `fromOrdered ${prefix || "record"}`);
        const keys = Object.keys(values);
        let index = 0;
        const next = (what) => {
            if (index >= keys.length) throw new Error(`fromOrdered: no value for ${prefix}${what}`);
            return values[keys[index++]];
        };
        for (const entry of typeof entries === "function" ? entries() : entries) {
            if (typeof entry !== "string" && entry.equals !== undefined) continue;
            if (typeof entry === "string" || (entry.field !== undefined && entry.items === undefined)) {
                const field = TagLayout._spec(entry).field;
                out[`${prefix}${field}`] = next(field);
            } else if (entry.record !== undefined) {
                const value = next(entry.record);
                out[`${prefix}${entry.record}.presentFlagByte`] = value === null ? 0 : 1;
                if (value !== null) TagLayout.fromOrdered(TagLayout._fields(entry), value, `${prefix}${entry.record}.`, out);
            } else if (entry.list !== undefined) {
                const value = next(entry.list);
                out[`${prefix}${entry.list}`] = value === null ? null : value.map((element) => {
                    if (element === null) return { presentFlagByte: 0 };
                    return TagLayout.fromOrdered(TagLayout._fields(entry), element, "", entry.present ? { presentFlagByte: 1 } : {});
                });
            } else if (entry.items !== undefined) {
                const value = next(entry.items);
                const field = TagLayout._name(entry.field);
                out[`${prefix}${entry.items}`] = value === null || !TagLayout._itemIsObject(entry) ? value : value.map((item) => ({ [field]: item }));
            } else {
                throw new Error(`fromOrdered: unsupported entry ${JSON.stringify(entry)}`);
            }
        }
        if (index !== keys.length) throw new Error(`fromOrdered: ${keys.length - index} value(s) left over in ${prefix || "record"} (${keys.slice(index).join(", ")})`);
        return out;
    }

    static type(key) {
        const match = key.match(/(Hex|Utf8|Latin1|Byte|U16|U32|I32|U64|F32|F64|Cp|Scalar|Varint|IpV4)$/);
        if (!match) throw new Error(`TagLayout: unknown field encoding ${key}`);
        return match[1];
    }

    static lengthKey(key, type) {
        if (type === "Latin1") return key.replace(/Latin1$/, "LengthVarint");
        return key.replace(type === "Hex" ? /Hex$/ : /Utf8$/, "LengthPlusOneCp");
    }

    static _fields(entry) {
        return typeof entry.fields === "function" ? entry.fields() : entry.fields;
    }

    static _spec(entry) {
        return typeof entry === "string" ? { field: entry } : entry;
    }

    static _itemIsObject(entry) {
        const spec = TagLayout._spec(entry.field);
        const type = TagLayout.type(spec.field);
        return type === "Utf8" || type === "Latin1" || (type === "Hex" && spec.lengthPlusOneCp === true);
    }

    static _name(entry) {
        return TagLayout._spec(entry).field;
    }

    static _hex(value, key, label) {
        if (typeof value !== "string" || !/^(?:[0-9A-Fa-f]{2})*$/.test(value)) throw new TypeError(`${label}: ${key} must be an even-length HEX string`);
        return Buffer.from(value, "hex");
    }

    static _scalarBytes(value) {
        if (value >= -0x80 && value <= 0x7F) { const b = Buffer.alloc(2); b[0] = 1; b.writeInt8(value, 1); return b; }
        if (value >= -0x8000 && value <= 0x7FFF) { const b = Buffer.alloc(3); b[0] = 2; b.writeInt16LE(value, 1); return b; }
        if (value >= -0x80000000 && value <= 0x7FFFFFFF) { const b = Buffer.alloc(5); b[0] = 4; b.writeInt32LE(value, 1); return b; }
        const b = Buffer.alloc(9); b[0] = 8; b.writeBigInt64LE(BigInt(value), 1); return b;
    }

    static _need(cursor, size, key) {
        if (!Number.isInteger(size) || size < 0 || cursor.pos + size > cursor.end) {
            throw new RangeError(`${cursor.Cls.name}: truncated ${key} at byte ${cursor.pos}, need ${size} bytes`);
        }
    }

    static _has(source, key, label) {
        if (!Object.hasOwn(source, key)) throw new Error(`${label}: missing ${key}`);
    }

    static _assertUsed(object, used, label) {
        for (const key of Object.keys(object)) if (!used.has(key)) throw new Error(`${label}: unexpected ${key}`);
    }
}
