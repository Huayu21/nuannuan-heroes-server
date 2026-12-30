// NMCO (:47611) frame: [BE16 total-4][BE16 type][0x18][BE24 total-8][02][BE24 plainLength][nonce 8B][body].
// body lanes (u32LE): wire[j] = plain[j] ^ plain[j-1] ^ T[j & 15] ^ key32, plain[-1] = 0, key32 = nonce[0:4] BE;
// the unaligned trailing 1-3 bytes pass through unchanged. nonce = [4B random][4B per-type constant].
export class NmcoFlow {
    static TYPE_HELLO = 24;
    static TYPE_MINT_REPLY = 22;
    static TYPE_SIGN_IN = 45;
    static TYPE_SIGN_IN_ACK = 46;
    static TYPE_LOGOUT = 53;
    static TYPE_LOGOUT_ACK = 54;

    static LOGOUT_ACK_PLAIN_HEX = "02000000000000000000";
    // the same for every account
    static SIGN_IN_ACK = Object.freeze({ token: "000000000000", tailHex: "0000000000" });
    static PASSPORT_FAMILY = "NP12:tw:0:";
    static MINT_TAIL_LENGTH = 275;
    static MINT_TAIL_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_~";
    static MINT_TAG = 80;
    static FRAME_MARKER = 0x18;
    static OBFUSCATION_FLAG = 0x02;
    static FRAME_HEADER_BYTES = 20;
    static SIGN_IN_ACK_ZERO_TAIL_BYTES = 22;
    static T = Uint32Array.from([
        0x40fc1578, 0x113b6c1f, 0x8389ca19, 0xe2196cd8,
        0x74901489, 0x4aab1566, 0x7b8c12a0, 0x0018ffcd,
        0xccab704b, 0x7b5a8c0f, 0xaa13b891, 0xde419807,
        0x12ffbcae, 0x5f5fba34, 0x10f5ac99, 0xb1c1dd01,
    ]);
    static NONCE_CONST_BY_TYPE = {
        22: 0x464bb435,
        46: 0xc9f477a9,
        54: 0x006a20ce,
    };

    static frameLength(buffer, offset) {
        if (buffer.length - offset < NmcoFlow.FRAME_HEADER_BYTES) return null;
        const length = 4 + buffer.readUInt16BE(offset);
        return buffer.length - offset < length ? null : length;
    }

    static frameType(wire) {
        return wire.readUInt16BE(2);
    }

    static onHelloWire(wire, random4B, tail275) {
        const frame = NmcoFlow._unpackFrame(wire);
        if (frame === null || frame.type !== NmcoFlow.TYPE_HELLO) throw new Error("nmco hello frame expected");
        const hello = NmcoFlow._parseHello(frame.plain);
        NmcoFlow._assertPassport(hello.passport);
        const nexonSn = hello.passport.split(":")[3];
        const freshPassport = `${NmcoFlow.PASSPORT_FAMILY}${nexonSn}:${tail275}`;
        return { sn: nexonSn, reply: NmcoFlow._packMintReply(freshPassport, NmcoFlow._nonce(NmcoFlow.TYPE_MINT_REPLY, random4B)) };
    }

    // type45 plain: [u16LE passportLength][passport UTF-16LE][...]
    static signInSn(wire) {
        const frame = NmcoFlow._unpackFrame(wire);
        if (frame === null || frame.type !== NmcoFlow.TYPE_SIGN_IN) throw new Error("nmco sign-in frame expected");
        const passportLength = frame.plain.readUInt16LE(0);
        const passport = frame.plain.toString("utf16le", 2, 2 + passportLength * 2);
        NmcoFlow._assertPassport(passport);
        return passport.split(":")[3];
    }

    static signInAckWire(random4B, signInAck) {
        return NmcoFlow._packSignInAck(random4B, signInAck);
    }

    // type53 plain: [u32 2][u16LE passportLength][passport UTF-16LE][4B tail]; type54 plain is constant.
    static onLogoutWire(wire, random4B) {
        const frame = NmcoFlow._unpackFrame(wire);
        if (frame === null || frame.type !== NmcoFlow.TYPE_LOGOUT) throw new Error("nmco logout frame expected");
        const passportLength = frame.plain.readUInt16LE(4);
        const passport = frame.plain.toString("utf16le", 6, 6 + passportLength * 2);
        NmcoFlow._assertPassport(passport);
        return {
            sn: passport.split(":")[3],
            reply: NmcoFlow._packFrame(NmcoFlow.TYPE_LOGOUT_ACK, Buffer.from(NmcoFlow.LOGOUT_ACK_PLAIN_HEX, "hex"), NmcoFlow._nonce(NmcoFlow.TYPE_LOGOUT_ACK, random4B)),
        };
    }

    static _unpackFrame(data) {
        if (data.length < NmcoFlow.FRAME_HEADER_BYTES) return null;
        const total = data.readUInt16BE(0) + 4;
        if (data.length < total) return null;
        if (data[4] !== NmcoFlow.FRAME_MARKER || data[8] !== NmcoFlow.OBFUSCATION_FLAG) return null;
        const plainLength = data.readUIntBE(9, 3);
        if (total !== NmcoFlow.FRAME_HEADER_BYTES + plainLength) return null;
        const nonce = data.subarray(12, 20);
        return {
            type: data.readUInt16BE(2),
            nonce,
            plain: NmcoFlow._transformBody(data.subarray(NmcoFlow.FRAME_HEADER_BYTES, total), nonce, false),
        };
    }

    static _transformBody(data, nonce, encode) {
        const transformed = Buffer.alloc(data.length);
        const key32 = nonce.readUInt32BE(0);
        let previousPlain = 0;
        const laneEnd = data.length - (data.length % 4);
        for (let offset = 0; offset < laneEnd; offset += 4) {
            const lane = data.readUInt32LE(offset);
            const plain = lane ^ previousPlain ^ NmcoFlow.T[(offset / 4) & 15] ^ key32;
            transformed.writeUInt32LE(plain >>> 0, offset);
            previousPlain = encode ? lane : plain;
        }
        for (let offset = laneEnd; offset < data.length; offset += 1) transformed[offset] = data[offset];
        return transformed;
    }

    static _packFrame(type, plain, nonce) {
        const total = NmcoFlow.FRAME_HEADER_BYTES + plain.length;
        const frame = Buffer.alloc(total);
        frame.writeUInt16BE(total - 4, 0);
        frame.writeUInt16BE(type, 2);
        frame[4] = NmcoFlow.FRAME_MARKER;
        frame.writeUIntBE(total - 8, 5, 3);
        frame[8] = NmcoFlow.OBFUSCATION_FLAG;
        frame.writeUIntBE(plain.length, 9, 3);
        nonce.copy(frame, 12);
        NmcoFlow._transformBody(plain, nonce, true).copy(frame, NmcoFlow.FRAME_HEADER_BYTES);
        return frame;
    }

    // type24 plain: [u32 2][u8 flag][4B][u16LE machineLength][machine UTF-16LE][u16LE passportLength][passport UTF-16LE].
    static _parseHello(plain) {
        const machineLength = plain.readUInt16LE(9);
        const passportOffset = 11 + machineLength * 2;
        const passportLength = plain.readUInt16LE(passportOffset);
        return { passport: plain.toString("utf16le", passportOffset + 2, passportOffset + 2 + passportLength * 2) };
    }

    // passport: NP12:tw:0:<nexonSn>:<275 chars>
    static _assertPassport(passport) {
        const parts = passport.split(":");
        const valid = parts.length === 5 && parts[0] === "NP12" && parts[1] === "tw" && parts[2] === "0"
            && parts[4].length === NmcoFlow.MINT_TAIL_LENGTH;
        if (!valid) throw new Error("nmco passport is not NP12:tw:0:<sn>:<275>");
    }

    // type22 plain: [6 x 00][u16LE passportLength][passport UTF-16LE][8 x 00][u32LE mint tag].
    static _packMintReply(passport, nonce) {
        const plain = Buffer.alloc(6 + 2 + passport.length * 2 + 8 + 4);
        plain.writeUInt16LE(passport.length, 6);
        plain.write(passport, 8, "utf16le");
        plain.writeUInt32LE(NmcoFlow.MINT_TAG, plain.length - 4);
        return NmcoFlow._packFrame(NmcoFlow.TYPE_MINT_REPLY, plain, nonce);
    }

    // type46 plain: [8 x 00][u16LE tokenLength][token UTF-16LE][tail bytes][22 x 00].
    static _packSignInAck(random4B, { token, tailHex }) {
        const tail = Buffer.from(tailHex, "hex");
        const tokenBytes = Buffer.from(token, "utf16le");
        const plain = Buffer.alloc(10 + tokenBytes.length + tail.length + NmcoFlow.SIGN_IN_ACK_ZERO_TAIL_BYTES);
        plain.writeUInt16LE(token.length, 8);
        tokenBytes.copy(plain, 10);
        tail.copy(plain, 10 + tokenBytes.length);
        return NmcoFlow._packFrame(NmcoFlow.TYPE_SIGN_IN_ACK, plain, NmcoFlow._nonce(NmcoFlow.TYPE_SIGN_IN_ACK, random4B));
    }

    static _nonce(type, random4B) {
        const nonce = Buffer.alloc(8);
        random4B.copy(nonce, 0);
        nonce.writeUInt32BE(NmcoFlow.NONCE_CONST_BY_TYPE[type], 4);
        return nonce;
    }
}
