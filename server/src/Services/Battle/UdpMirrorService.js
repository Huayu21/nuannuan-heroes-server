import { DsWire } from "../../Models/Wires/DsWire.js";

/*
 * UDP mirror of the party legs (the address :27005 hands out in 01 06FC / 01 07FC): a player socket sends a punch here and
 * learns its own address as this server sees it, then dials its peers (on a LAN: their private addresses).
 * Datagram = [cd ab][u8 srcEp][u8 dstEp][u32LE messageLength][u32LE seq][u32LE fragment][message part]; a message longer
 * than 500 bytes goes as parts of 500 under one seq, fragment 0, 1, 2...; message = units [13 57][01][u8 len][body] or
 * [13 57][02][u16LE len][body].
 *   punch  in  10 [f64][f64][u32 room]                 (41B datagram)
 *   answer out 11 [same f64 x2][ip BE][port LE][room]  (47B datagram carrying the sender's public ip:port)
 *     answer envelope: srcEp 0 (= server), dstEp = the punch's srcEp, seq = the punch's.
 *   probe  in  0C [16B pair of the 0B the leg got on :27005]  -> 0D [same 16B][ip BE][port LE]; the datagram's address
 *     becomes the entity's mirror address
 *   from an entity's mirror address: 1A ping -> 1C pong, 15 data -> 18 to the peer (CoordService.answerMirrorFrame)
 *     answer envelope: srcEp 0, dstEp = the sender's srcEp, seq = the mirror's own count toward that address.
 * 5B keepalives (13 57 01 01 1b) and anything else get no answer (logged).
 * The DEBUG lane carries every datagram both ways (the port only).
 */
export class UdpMirrorService {
    static ENVELOPE_MAGIC = 0xcdab;
    static ENVELOPE_BYTES = 16;
    static PART_BYTES = 500;
    static SERVER_ENDPOINT = 0;
    static PLAYER_ENDPOINT = 1;
    static PUNCH = 0x10;
    static PUNCH_ANSWER = 0x11;
    static PROBE = 0x0c;
    static PROBE_ANSWER = 0x0d;
    static KEEPALIVE = 0x1b;

    constructor({ logger, runtime, microPlayTopic }) {
        this._logger = logger;
        this._runtime = runtime;
        this._microPlayTopic = microPlayTopic;
        this._socket = null;
        this._seqByAddress = new Map();
        this._partsByMessage = new Map();
    }

    bind(socket) {
        this._socket = socket;
    }

    // onEntityFrame(entity, frame) takes the units of a registered mirror address other than punch / probe / keepalive
    receive(datagram, remote, onEntityFrame) {
        this._logger.debug(`frame mirror c2s port=${remote.port} len=${datagram.length} input=${datagram.toString("hex")}`);
        if (datagram.length < UdpMirrorService.ENVELOPE_BYTES + 5 || datagram.readUInt16BE(0) !== UdpMirrorService.ENVELOPE_MAGIC) {
            this._logger.log(`mirror <- ${remote.address}:${remote.port} ${datagram.length}B not an envelope ${datagram.subarray(0, 24).toString("hex")} -> no answer`);
            return;
        }
        const message = this._message(datagram, remote);
        if (message === null) return;
        let offset = 0;
        for (;;) {
            const length = DsWire.dsFrameLengthAt(message, offset);
            if (length === null) break;
            if (length === -1) {
                this._logger.log(`mirror <- ${remote.address}:${remote.port} non-unit bytes ${message.subarray(offset, offset + 24).toString("hex")} -> dropped`);
                break;
            }
            this._answerUnit(datagram, remote, message.subarray(offset, offset + length), onEntityFrame);
            offset += length;
        }
    }

    // the frame to the entity's mirror address; false when the entity has none
    sendFrame(entity, frame) {
        if (entity.mirrorAddress === null || entity.mirrorAddress === undefined || this._socket === null) return false;
        const { address, port } = entity.mirrorAddress;
        const key = `${address}:${port}`;
        const seq = this._seqByAddress.has(key) ? this._seqByAddress.get(key) : this._runtime.randomBytes(4).readUInt32LE(0);
        this._seqByAddress.set(key, (seq + 1) >>> 0);
        for (let part = 0; part * UdpMirrorService.PART_BYTES < frame.length || part === 0; part += 1) {
            const body = frame.subarray(part * UdpMirrorService.PART_BYTES, (part + 1) * UdpMirrorService.PART_BYTES);
            this._send(Buffer.concat([this._envelope(UdpMirrorService.PLAYER_ENDPOINT, frame.length, seq, part), body]), port, address);
        }
        return true;
    }

    // the whole message of the datagram, or null while parts of it are still missing
    _message(datagram, remote) {
        const messageLength = datagram.readUInt32LE(4);
        const part = datagram.readUInt32LE(12);
        const body = datagram.subarray(UdpMirrorService.ENVELOPE_BYTES);
        if (part === 0 && body.length >= messageLength) return body.subarray(0, messageLength);
        const key = `${remote.address}:${remote.port}:${datagram.readUInt32LE(8)}`;
        const parts = this._partsByMessage.has(key) ? this._partsByMessage.get(key) : new Map();
        parts.set(part, Buffer.from(body));
        this._partsByMessage.set(key, parts);
        const received = [...parts.values()].reduce((sum, piece) => sum + piece.length, 0);
        if (received < messageLength) return null;
        this._partsByMessage.delete(key);
        return Buffer.concat([...parts.keys()].sort((a, b) => a - b).map((index) => parts.get(index))).subarray(0, messageLength);
    }

    _answerUnit(datagram, remote, unit, onEntityFrame) {
        const body = unit.subarray(unit[2] === 0x02 ? 5 : 4);
        if (body[0] === UdpMirrorService.KEEPALIVE) return;
        if (body[0] === UdpMirrorService.PUNCH && body.length === 21) return this._answerPunch(datagram, remote, body);
        if (body[0] === UdpMirrorService.PROBE && body.length === 17) return this._answerProbe(datagram, remote, body);
        const entity = this._microPlayTopic.entityOfMirrorAddress(remote.address, remote.port);
        if (entity === null) {
            this._logger.log(`mirror <- ${remote.address}:${remote.port} unit ${unit.subarray(0, 32).toString("hex")} from no entity -> no answer`);
            return;
        }
        onEntityFrame(entity, unit);
    }

    _answerPunch(datagram, remote, body) {
        const answerBody = Buffer.alloc(27);
        answerBody[0] = UdpMirrorService.PUNCH_ANSWER;
        body.copy(answerBody, 1, 1, 17);
        this._address(remote).copy(answerBody, 17);
        body.copy(answerBody, 23, 17, 21);
        const answerUnit = Buffer.concat([Buffer.from([0x13, 0x57, 0x01, answerBody.length]), answerBody]);
        this._send(Buffer.concat([this._envelope(datagram[2], answerUnit.length, datagram.readUInt32LE(8), 0), answerUnit]), remote.port, remote.address);
        this._logger.log(`mirror <- punch ${remote.address}:${remote.port} room ${body.readUInt32LE(17)} -> mapping answer`);
    }

    _answerProbe(datagram, remote, body) {
        const clockPair = body.subarray(1, 17);
        const entity = this._microPlayTopic.entityOfProbe(clockPair);
        if (entity === null) {
            this._logger.log(`mirror <- probe ${remote.address}:${remote.port} ${clockPair.toString("hex")} of no entity -> no answer`);
            return;
        }
        entity.mirrorAddress = { address: remote.address, port: remote.port };
        const answerBody = Buffer.concat([Buffer.from([UdpMirrorService.PROBE_ANSWER]), clockPair, this._address(remote)]);
        this.sendFrame(entity, Buffer.concat([Buffer.from([0x13, 0x57, 0x01, answerBody.length]), answerBody]));
        this._logger.log(`mirror <- probe ${remote.address}:${remote.port} of entity #${entity.entityId.toString(16)} -> probe answer`);
    }

    _send(datagram, port, address) {
        this._logger.debug(`frame mirror s2c port=${port} len=${datagram.length} output=${datagram.toString("hex")}`);
        this._socket.send(datagram, port, address);
    }

    // [ip BE][port LE]
    _address(remote) {
        const out = Buffer.alloc(6);
        String(remote.address).replace(/^::ffff:/i, "").split(".").forEach((octet, index) => { out[index] = Number(octet); });
        out.writeUInt16LE(remote.port, 4);
        return out;
    }

    _envelope(dstEndpoint, messageLength, seq, part) {
        const envelope = Buffer.alloc(UdpMirrorService.ENVELOPE_BYTES);
        envelope.writeUInt16BE(UdpMirrorService.ENVELOPE_MAGIC, 0);
        envelope[2] = UdpMirrorService.SERVER_ENDPOINT;
        envelope[3] = dstEndpoint;
        envelope.writeUInt32LE(messageLength, 4);
        envelope.writeUInt32LE(seq, 8);
        envelope.writeUInt32LE(part, 12);
        return envelope;
    }
}
