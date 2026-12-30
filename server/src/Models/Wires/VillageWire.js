import { VillageMotionRequest } from "../Tags/Requests/VillageMotionRequest.js";
import { VillagePollRequest } from "../Tags/Requests/VillagePollRequest.js";
import { VillageRegisterRequest } from "../Tags/Requests/VillageRegisterRequest.js";
import { WorldWire } from "./WorldWire.js";

// :27003 village leg, plain text (no keying, no ISAAC).
// c2s frame: [00 x 9][cp bodyLength][body]; body = [16B token][payload].
// s2c frames: tag frames [00 x 8][cp tag][cp length][body]; the register roster answer is length-form.
export class VillageWire {
    static TOKEN = Object.freeze({
        REGISTER: VillageRegisterRequest.GUID,
        POLL: VillagePollRequest.GUID,
        MOTION: VillageMotionRequest.GUID,
    });

    static peekClientFrame(buf, offset) {
        if (offset === undefined) throw new Error("offset is a caller parameter");
        if (buf.length - offset < 9) return null;
        if (!buf.subarray(offset, offset + 9).every((b) => b === 0)) throw new Error(`village c2s envelope zeros violated at ${offset}`);
        const len = WorldWire.peekCp(buf, offset + 9);
        if (len === null) return null;
        const end = offset + 9 + len.size + len.value;
        if (end > buf.length) return null;
        return { body: buf.subarray(offset + 9 + len.size, end), frameLen: end - offset };
    }

    static requestToken(body) {
        return WorldWire.requestToken(body);
    }

    // register: [token][01][08 = cp 7 + 1][7B character id][4B credential]
    static REGISTER_LENGTH = 29;

    static registerCharId(body) {
        return body.subarray(18, 25).toString("hex").toUpperCase();
    }

    // Client partition files maps/partition/<name>: every cell value of a file carries the file's id in its high 32 bits.
    // The towns served: Colhen (t01), Rochest (t02); a poll of another partition file id gets no answer.
    static PARTITION_FILE_BY_ID = new Map([
        [0x59EACC01, "t01_partition.dat"],
        [0xFC92409C, "t02_partition.dat"],
    ]);

    // poll: [token][01][u64 BE partition value]; value = (partition file id << 32) | grid cell, all zero = not in town = leave.
    static isLeavePoll(body) {
        return body.subarray(17, 25).every((b) => b === 0);
    }

    static pollPartition(body) {
        return { fileId: body.readUInt32BE(17), cell: body.readUInt32BE(21) };
    }

    static partitionFileName(fileId) {
        return VillageWire.PARTITION_FILE_BY_ID.get(fileId) ?? null;
    }

    // motionA = the u16 at pose offset 36
    static motionA(body) {
        return body.readUInt16BE(17 + 36);
    }

    // motion: [token][01][48B pose]; the pose echo carries the pose bytes [17..65) verbatim
    static motionPose(body) {
        return VillageWire._poseAt(body, 17);
    }

    // the 48 pose bytes of a motion, kept as they came
    static motionPose2(body) {
        if (body.length < 65) throw new Error(`motion: ${body.length} bytes`);
        return Buffer.from(body.subarray(17, 65));
    }

    // world 799 [token][01][u64 channel][u32 partition][u32 cell][48B pose]: where the char stands when it asks for a channel
    static channelEnterPose(body) {
        return VillageWire._poseAt(body, 33);
    }

    // world 799: the asked channel, where the char is, its 48 pose bytes as they came
    static channelEnter2(body) {
        return { channel: body.readBigUInt64BE(17), partitionId: body.readUInt32BE(25), cell: body.readUInt32BE(29), pose: Buffer.from(body.subarray(33, 81)) };
    }

    // the 814 pose fields of the 48 pose bytes at `start`; an f32 that is not finite (or -0) = "0x" + its hex
    static _poseAt(body, start) {
        const f32 = (offset) => {
            const at = start + offset;
            const value = body.readFloatBE(at);
            return Number.isFinite(value) && !Object.is(value, -0) ? value : `0x${body.subarray(at, at + 4).toString("hex").toUpperCase()}`;
        };
        return {
            "position.xF32": f32(0), "position.yF32": f32(4), "position.zF32": f32(8),
            "vector0c.xF32": f32(12), "vector0c.yF32": f32(16), "vector0c.zF32": f32(20),
            unknownValue18F32: f32(24), unknownValue1cF32: f32(28), yawF32: f32(32),
            unknownValue24U16: body.readUInt16BE(start + 36), unknownValue26U16: body.readUInt16BE(start + 38), unknownValue28F32: f32(40),
            unknownValue2cU32: body.readUInt32BE(start + 44),
        };
    }
}
