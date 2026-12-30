import { DsWire } from "./DsWire.js";

/*
 * :27005 party-leg frames (MicroPlay coordination), plain after the handshake. Frame = [13 57][01][u8 len][body] or
 * [13 57][02][u16LE len][body] (DsWire). ip = u32 BE, port = u16 LE, ids / counts = u32 LE, f64 LE.
 * Layouts of the leader legs (coord conn1 = ship room, conn2 = the in-process userDS) and the member legs (3 room conns);
 * field meanings by position unless noted.
 *   accept      c2s 07 01 08 [u32 ticket][u32 ticketSecret][..]   ticket / secret = the battle order's connectWord34 / connectWord40 the
 *                                                                  leg was told
 *   establish   s2c 0A [entity][16B server id][01 0C][u64 owner][u32 ownerSn][ip][port]   owner = character id (08..) and
 *               nexon sn of the leg's player, userDS: the userDS-start entity id and FFFFFFFF; ip:port = the leg as seen by the server
 *   announce    s2c 01 F6FB [service][announced][4A][u64 partyId][str MicroPlayServiceCore.MicroPlayService][u64 partyId]
 *               [u32 1][newcomer][u64 owner][u32 ownerSn][newcomer - 2][u32 pair token][f64][f64][01 00 00]
 *   ack         c2s 01 04FA [service][announced][newcomer - 2][00]   -> the acker gets the slots of the announced
 *   entity list s2c 01 D107 [u64 ticks][u32 n][n x (entity, u64 owner, u32 ownerSn)]   the entities already in the service
 *   slots       s2c 01 F7FB [entity][00][FF x24]   only after the leg's ack of that entity
 *   connect     c2s 01 0CFA [peer] -> s2c 01 04FC [peer]
 *   addresses   c2s 12 [6B private][6B public][peer] -> s2c 01 F8FB [peer][peer's 6B private][peer's 6B public]
 *   punch       c2s 14 01 01 [peer][..] -> peer gets 17 [sender][..]
 *   data        c2s 15 03 01 00 01 01 [peer][..] -> peer gets 18 [sender][..]
 *   route       c2s 01 05FA [self][peer][4 x 6B] -> s2c 01 FBFB [same 32B]
 *   left        s2c 01 FAFB [entity][service] -> c2s 01 02FA [entity][u32 1D]
 *   mirror      s2c 01 06FC 01 01 [u8 len][host][port] (pushed) / c2s 01 10FA -> s2c 01 07FC 01 01 01 [u8 len][host][port]
 *               c2s 01 11FA 01 (after 06FC)
 *   probe       s2c 0B [f64][f64] -> c2s 0E [same f64 x2][6B private][6B public] -> s2c 0F [same f64 x2]
 *   counters    c2s 01 12FA [peer][u32][u32] every 10 s (no answer)
 */
export class MicroPlayWire {
    static SERVICE_NAME = "MicroPlayServiceCore.MicroPlayService";
    static ADDRESS_BYTES = 6;
    static ENDPOINT_PAIR_BYTES = 12;
    // announce: the u8 after the two ids = byte count of [partyId .. ownerSn]
    static ANNOUNCE_IDENTITY_BYTES = 0x4a;
    // announce / ack: the newcomer's companion id = newcomer - 2
    static COMPANION_ID_OFFSET = 2;
    static SLOT_FILL_BYTES = 24;
    static USER_DS_OWNER_SN = 0xffffffff;

    static OP = Object.freeze({
        ACCEPT: 0x07, ESTABLISH: 0x0a, PROBE_START: 0x0b, PROBE_REPORT: 0x0e, PROBE_DONE: 0x0f,
        ADDRESSES: 0x12, PUNCH: 0x14, DATA: 0x15, PUNCH_RELAYED: 0x17, DATA_RELAYED: 0x18,
        PING: 0x1a, KEEPALIVE: 0x1b, REGISTER: 0x24, SERVICE: 0x01,
    });

    // [01][u16LE op] service ops
    static SERVICE_OP = Object.freeze({
        STATUS_POLL: 0xfa01, LEFT_ACK: 0xfa02, ANNOUNCE_ACK: 0xfa04, ROUTE_REPORT: 0xfa05, CLOSE: 0xfa06, CLOSE_FINAL: 0xfa07,
        CONNECT_REQUEST: 0xfa0c, MIRROR_REQUEST: 0xfa10, MIRROR_ACK: 0xfa11, COUNTERS: 0xfa12, POLL_13: 0xfa13,
        ANNOUNCE: 0xfbf6, SLOTS: 0xfbf7, ADDRESSES: 0xfbf8, LEFT: 0xfbfa, ROUTE_AGREED: 0xfbfb,
        CONNECT_GO: 0xfc04, MIRROR_PUSH: 0xfc06, MIRROR_ANSWER: 0xfc07, ENTITY_LIST: 0x07d1,
    });

    static frame(body) {
        if (body.length <= 0xff) return Buffer.concat([DsWire.DS_MAGIC, Buffer.from([0x01, body.length]), body]);
        const head = Buffer.alloc(5);
        DsWire.DS_MAGIC.copy(head, 0);
        head[2] = 0x02;
        head.writeUInt16LE(body.length, 3);
        return Buffer.concat([head, body]);
    }

    static bodyOf(frame) {
        return frame.subarray(frame[2] === 0x02 ? 5 : 4);
    }

    // null for a body that is not [01][op]
    static serviceOp(body) {
        return body.length >= 3 && body[0] === MicroPlayWire.OP.SERVICE ? body.readUInt16LE(1) : null;
    }

    static acceptTicket(body) {
        if (body.length < 11 || body[0] !== MicroPlayWire.OP.ACCEPT) throw new Error(`not an accept body: ${body.toString("hex")}`);
        return { ticket: body.readUInt32LE(3), ticketSecret: body.readUInt32LE(7) };
    }

    /** the entity an announce ack carries (after the service id) @param {Buffer} body @returns {number} */
    static announceAckAnnounced(body) {
        return body.readUInt32LE(7);
    }

    // ip "a.b.c.d" (an IPv4-mapped IPv6 text keeps its IPv4 tail) + port -> [u32 BE ip][u16 LE port]
    static address(ip, port) {
        const octets = String(ip).replace(/^::ffff:/i, "").split(".").map(Number);
        const out = Buffer.alloc(MicroPlayWire.ADDRESS_BYTES);
        if (octets.length === 4 && octets.every((octet) => Number.isInteger(octet) && octet >= 0 && octet <= 255)) out.set(octets, 0);
        out.writeUInt16LE(port & 0xffff, 4);
        return out;
    }

    static addressText(bytes) {
        return `${bytes[0]}.${bytes[1]}.${bytes[2]}.${bytes[3]}:${bytes.readUInt16LE(4)}`;
    }

    static _u32(value) {
        const out = Buffer.alloc(4);
        out.writeUInt32LE(value >>> 0, 0);
        return out;
    }

    static _u64(value) {
        const out = Buffer.alloc(8);
        out.writeBigUInt64LE(BigInt.asUintN(64, BigInt(value)), 0);
        return out;
    }

    static _f64(value) {
        const out = Buffer.alloc(8);
        out.writeDoubleLE(value, 0);
        return out;
    }

    static _op(op) {
        const out = Buffer.alloc(3);
        out[0] = MicroPlayWire.OP.SERVICE;
        out.writeUInt16LE(op, 1);
        return out;
    }

    static _shortText(text) {
        const bytes = Buffer.from(text, "latin1");
        return Buffer.concat([Buffer.from([bytes.length]), bytes]);
    }

    static _identity({ entityId, ownerId, ownerSn }) {
        return Buffer.concat([MicroPlayWire._u32(entityId), MicroPlayWire._u64(ownerId), MicroPlayWire._u32(ownerSn)]);
    }

    static announce({ serviceId, announcedId, partyId, newcomer, pairToken, weights }) {
        const name = MicroPlayWire._shortText(MicroPlayWire.SERVICE_NAME);
        return MicroPlayWire.frame(Buffer.concat([
            MicroPlayWire._op(MicroPlayWire.SERVICE_OP.ANNOUNCE), MicroPlayWire._u32(serviceId), MicroPlayWire._u32(announcedId),
            Buffer.from([0x01, MicroPlayWire.ANNOUNCE_IDENTITY_BYTES]), MicroPlayWire._u64(partyId), name, MicroPlayWire._u64(partyId),
            MicroPlayWire._u32(1), MicroPlayWire._identity(newcomer), MicroPlayWire._u32(newcomer.entityId - MicroPlayWire.COMPANION_ID_OFFSET),
            MicroPlayWire._u32(pairToken), MicroPlayWire._f64(weights[0]), MicroPlayWire._f64(weights[1]), Buffer.from([0x01, 0x00, 0x00]),
        ]));
    }

    static entityList(ticks, entities) {
        return MicroPlayWire.frame(Buffer.concat([
            MicroPlayWire._op(MicroPlayWire.SERVICE_OP.ENTITY_LIST), MicroPlayWire._u64(ticks), MicroPlayWire._u32(entities.length),
            ...entities.map((entity) => MicroPlayWire._identity(entity)),
        ]));
    }

    static slots(entityId) {
        return MicroPlayWire.frame(Buffer.concat([
            MicroPlayWire._op(MicroPlayWire.SERVICE_OP.SLOTS), MicroPlayWire._u32(entityId), Buffer.from([0x00]),
            Buffer.alloc(MicroPlayWire.SLOT_FILL_BYTES, 0xff),
        ]));
    }

    static connectGo(peerId) {
        return MicroPlayWire.frame(Buffer.concat([MicroPlayWire._op(MicroPlayWire.SERVICE_OP.CONNECT_GO), MicroPlayWire._u32(peerId)]));
    }

    static peerAddresses(peerId, endpointPair) {
        return MicroPlayWire.frame(Buffer.concat([MicroPlayWire._op(MicroPlayWire.SERVICE_OP.ADDRESSES), MicroPlayWire._u32(peerId), endpointPair]));
    }

    static entityLeft(entityId, serviceId) {
        return MicroPlayWire.frame(Buffer.concat([MicroPlayWire._op(MicroPlayWire.SERVICE_OP.LEFT), MicroPlayWire._u32(entityId), MicroPlayWire._u32(serviceId)]));
    }

    static routeAgreed(reportBody) {
        return MicroPlayWire.frame(Buffer.concat([MicroPlayWire._op(MicroPlayWire.SERVICE_OP.ROUTE_AGREED), reportBody.subarray(3)]));
    }

    static mirrorPush(host, port) {
        const portBytes = Buffer.alloc(2);
        portBytes.writeUInt16LE(port, 0);
        return MicroPlayWire.frame(Buffer.concat([MicroPlayWire._op(MicroPlayWire.SERVICE_OP.MIRROR_PUSH), Buffer.from([0x01, 0x01]), MicroPlayWire._shortText(host), portBytes]));
    }

    static mirrorAnswer(host, port) {
        const portBytes = Buffer.alloc(2);
        portBytes.writeUInt16LE(port, 0);
        return MicroPlayWire.frame(Buffer.concat([MicroPlayWire._op(MicroPlayWire.SERVICE_OP.MIRROR_ANSWER), Buffer.from([0x01, 0x01, 0x01]), MicroPlayWire._shortText(host), portBytes]));
    }

    static probeStart(clockPair) {
        return MicroPlayWire.frame(Buffer.concat([Buffer.from([MicroPlayWire.OP.PROBE_START]), clockPair]));
    }

    static probeDone(clockPair) {
        return MicroPlayWire.frame(Buffer.concat([Buffer.from([MicroPlayWire.OP.PROBE_DONE]), clockPair]));
    }

    // 14 01 01 [peer][rest] / 15 03 01 00 01 01 [peer][rest] -> { peerId, rest }
    static relayTarget(body) {
        const peerAt = body[0] === MicroPlayWire.OP.PUNCH ? 3 : 6;
        if (body.length < peerAt + 4) throw new Error(`relay body too short: ${body.toString("hex")}`);
        return { peerId: body.readUInt32LE(peerAt), rest: body.subarray(peerAt + 4) };
    }

    static relayed(relayedOp, senderId, rest) {
        return MicroPlayWire.frame(Buffer.concat([Buffer.from([relayedOp]), MicroPlayWire._u32(senderId), rest]));
    }

    // 12 [12B endpoint pair][peer]
    static addressesRequest(body) {
        if (body.length !== 17) throw new Error(`addresses body ${body.length}B, want 17`);
        return { endpointPair: Buffer.from(body.subarray(1, 13)), peerId: body.readUInt32LE(13) };
    }

    // 01 05FA [self][peer][4 x 6B]
    static routeReport(body) {
        if (body.length !== 35) throw new Error(`route report body ${body.length}B, want 35`);
        return { selfId: body.readUInt32LE(3), peerId: body.readUInt32LE(7) };
    }

    // 01 0CFA [peer]
    static connectRequestPeer(body) {
        return body.readUInt32LE(3);
    }

    // 0E [f64][f64][..] -> the 16B clock pair
    static probeClockPair(body) {
        return Buffer.from(body.subarray(1, 17));
    }
}
