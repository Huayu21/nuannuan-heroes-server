import { publicEncrypt, constants as cryptoConstants } from "node:crypto";

const hexUpper = (buf) => buf.toString("hex").toUpperCase();

// :27005 frame: [13 57][type][len][payload]; type 01 = u8 length, type 02 = u16LE length.
// Session secret: 5B RC4 secret, RSA-1024 PKCS#1 v1.5 wrapped with the client's PUBLICKEYBLOB modulus,
// ciphertext reversed to little-endian (CryptImportKey SIMPLEBLOB). pong = [1c][client clock f64 echo][server clock f64LE].
export class DsWire {
    static DS_MAGIC = Buffer.from([0x13, 0x57]);
    static DS_SIMPLEBLOB_PAYLOAD_HEAD_HEX = "06028C00010200000168000000A40000";
    static DS_STATUS_POLL_REPLY = Buffer.from("13570103" + "01FCFB", "hex");
    static DS_CLOSE_ACK = Buffer.from("13570103" + "0101FC", "hex");
    static SERVER_CLOCK_BASE = 685000;
    static SERVER_CLOCK_RATE_PER_SEC = 1.016;

    static dsFrameLengthAt(buf, offset) {
        if (offset === undefined) throw new Error("offset is a caller parameter");
        if (buf.length - offset < 4) return null;
        if (buf[offset] !== 0x13 || buf[offset + 1] !== 0x57) return -1;
        const type = buf[offset + 2];
        let total;
        if (type === 0x02) {
            if (buf.length - offset < 5) return null;
            total = 5 + buf.readUInt16LE(offset + 3);
        } else if (type === 0x01) {
            total = 4 + buf[offset + 3];
        } else {
            return -1;
        }
        if (offset + total > buf.length) return null;
        return total;
    }

    static isPingFrame(frame) { return frame.length === 21 && frame[3] === 0x11 && frame[4] === 0x1a; }
    static isKeepaliveFrame(frame) { return frame.length === 5 && frame[3] === 0x01 && frame[4] === 0x1b; }
    static isPollFrame(frame) { return frame.length === 11 && frame[3] === 0x07 && frame[4] === 0x01; }

    static isStatusPollFrame(frame) { return DsWire.isPollFrame(frame) && frame[5] === 0x01; }
    static isAcceptFrame(frame) { return frame.length === 35 && frame[3] === 0x1f && frame[4] === 0x07 && frame[5] === 0x01; }
    static isPortsFrame(frame) { return frame.length === 20 && frame[3] === 0x10; }
    static isCloseFrame(frame) { return frame.length === 9 && frame[3] === 0x05 && frame[4] === 0x01; }
    static isCloseFinalFrame(frame) { return frame.length === 7 && frame[3] === 0x03 && frame[4] === 0x01 && frame[5] === 0x07; }
    static isPublicKeyFrame(frame) { return frame.length === 157 && frame[2] === 0x02; }

    static deserializeDsPublicKeyBlob(frame) {
        if (frame.length !== 157 || frame[2] !== 0x02) throw new Error(`pubkey frame ${frame.length}B type 0x${frame[2]?.toString(16)}, want 157B type 2`);
        const b = frame.subarray(5);
        if (b.length !== 152) throw new Error(`pubkey payload ${b.length}B, want 152`);
        if (b[0] !== 0x05 || b[1] !== 0x02 || b.readUInt16LE(2) !== 0x0094) throw new Error("inner TLV tag05/type02/len148 mismatch");
        const body = b.subarray(4);
        if (body[0] !== 0x06 || body[1] !== 0x02 || body.readUInt16LE(2) !== 0 || body.readUInt32LE(4) !== 0x0000a400) throw new Error("BLOBHEADER mismatch");
        if (body.subarray(8, 12).toString("latin1") !== "RSA1") throw new Error("magic != RSA1");
        const bitlen = body.readUInt32LE(12);
        const pubexp = body.readUInt32LE(16);
        if (bitlen !== 1024 || pubexp !== 65537) throw new Error(`unexpected key shape bitlen=${bitlen} e=${pubexp}`);
        return { modulusHex: hexUpper(Buffer.from(body.subarray(20, 148)).reverse()) };
    }

    static _derLen(n) {
        if (n < 0x80) return Buffer.from([n]);
        const bytes = [];
        let v = n;
        while (v > 0) { bytes.unshift(v & 0xff); v = Math.floor(v / 256); }
        return Buffer.from([0x80 | bytes.length, ...bytes]);
    }

    static _derInt(buf) {
        let b = buf;
        while (b.length > 1 && b[0] === 0) b = b.subarray(1);
        if (b[0] & 0x80) b = Buffer.concat([Buffer.from([0]), b]);
        return Buffer.concat([Buffer.from([0x02]), DsWire._derLen(b.length), b]);
    }

    static _derSeq(parts) {
        const body = Buffer.concat(parts);
        return Buffer.concat([Buffer.from([0x30]), DsWire._derLen(body.length), body]);
    }

    static _rsaSpkiFromRaw(modulusBE, pubexp) {
        const rsaPub = DsWire._derSeq([DsWire._derInt(modulusBE), DsWire._derInt(Buffer.from([0x01, 0x00, 0x01]))]);
        const alg = DsWire._derSeq([Buffer.from("06092a864886f70d010101", "hex"), Buffer.from("0500", "hex")]);
        const bits = Buffer.concat([Buffer.from([0x00]), rsaPub]);
        return DsWire._derSeq([alg, Buffer.concat([Buffer.from([0x03]), DsWire._derLen(bits.length), bits])]);
    }

    static dsWrapSessionSecretPayload(secret5, modulusHex, pubexp) {
        if (secret5 === undefined) throw new Error("secret5 is a caller parameter");
        if (modulusHex === undefined) throw new Error("modulusHex is a caller parameter");
        if (secret5.length !== 5) throw new Error(`RC4 secret must be 5B, got ${secret5.length}`);
        const ct = publicEncrypt(
            { key: DsWire._rsaSpkiFromRaw(Buffer.from(modulusHex, "hex"), pubexp), format: "der", type: "spki", padding: cryptoConstants.RSA_PKCS1_PADDING },
            Buffer.isBuffer(secret5) ? secret5 : Buffer.from(secret5, "hex"),
        );
        if (ct.length !== 128) throw new Error(`wrap produced ${ct.length}B`);
        return Buffer.concat([Buffer.from(DsWire.DS_SIMPLEBLOB_PAYLOAD_HEAD_HEX, "hex"), Buffer.from(ct).reverse()]);
    }

    static packDsSimpleBlobFrame(payload) {
        if (payload === undefined) throw new Error("payload is a caller parameter");
        if (payload.length !== 144) throw new Error(`SIMPLEBLOB payload ${payload.length}B, want 144`);
        const head = Buffer.alloc(5);
        DsWire.DS_MAGIC.copy(head, 0);
        head[2] = 0x02;
        head.writeUInt16LE(payload.length, 3);
        return Buffer.concat([head, payload]);
    }

    static buildDsPong(pingFrame, serverClockF64) {
        if (pingFrame === undefined) throw new Error("pingFrame is a caller parameter");
        if (serverClockF64 === undefined) throw new Error("serverClockF64 is a caller parameter");
        if (!DsWire.isPingFrame(pingFrame)) throw new Error("not a 21B 1a ping frame");
        const body = Buffer.concat([Buffer.from([0x1c]), Buffer.from(pingFrame.subarray(5, 13)), (() => { const b = Buffer.alloc(8); b.writeDoubleLE(serverClockF64, 0); return b; })()]);
        const head = Buffer.alloc(4);
        DsWire.DS_MAGIC.copy(head, 0);
        head[2] = 0x01;
        head[3] = body.length;
        return Buffer.concat([head, body]);
    }

    static serverClock(t0Ms, nowMs) {
        if (t0Ms === undefined || nowMs === undefined) throw new Error("t0Ms/nowMs are caller parameters");
        return DsWire.SERVER_CLOCK_BASE + ((nowMs - t0Ms) / 1000) * DsWire.SERVER_CLOCK_RATE_PER_SEC;
    }
}
