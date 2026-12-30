import { DsWire } from "../../Models/Wires/DsWire.js";
import { MicroPlayWire } from "../../Models/Wires/MicroPlayWire.js";
import { CoordEstablish } from "../../Models/Coord/CoordEstablish.js";
import { CoordGreeting } from "../../Models/Coord/CoordGreeting.js";
import { wireU64 } from "../../Models/Char/Ids.js";
import { MicroPlayTopic } from "../../Topics/Coord/MicroPlayTopic.js";
import { CoordSession } from "../../Topics/Coord/CoordSession.js";

const { OP, SERVICE_OP } = MicroPlayWire;

// :27005 coordination leg, answered question by question:
// connect -> greeting; 157B public key -> 149B SIMPLEBLOB (fresh 5B secret); 35B accept -> establish;
// first 21B ping -> pong + the service join below; then ping -> pong, 11B poll subtype 0101 -> status reply,
// 9B close -> close ack, 7B close-final -> end without reply.
// Every leg gets its own entity in a MicroPlay service (MicroPlayWire has the frame layouts): the service of the party whose
// BattleServerOrder ticket the accept carries (MicroPlayTopic: a ship room of a player, the leader's in-process userDS, a solo boarding's
// party of one), else a party of one of the session the leg is bound to (CoordTopic.openLeg; owner 0 / 0 unbound).
//   accept -> establish [entity, server instance id, owner, the leg's address as seen by the server]
//   first ping -> pong; announce of itself, of every entity already there (latest first), entity list (join order); every
//     entity already there gets the newcomer's announce; the slots of an entity reach a leg only with its announce ack of it
//   01 0CFA peer -> 01 04FC peer to the asker, 01 04FC asker to the peer
//   12 addresses -> once both ends of the pair sent theirs: 01 F8FB with the other end's pair to each
//   14 / 15 -> 17 / 18 [sender][rest] to the peer; the first relay to an entity is preceded by
//     01 06FC mirror address
//   01 05FA route report -> the first report of a pair goes as 01 FBFB to both ends, later ones get nothing
//   01 10FA -> 01 07FC mirror address, then 0B probe [f64 pair] at once; 01 11FA 01 (after a pushed 06FC) -> 0B probe (values
//     random); 0E probe report -> 0F with the same f64 pair
//   once the entity's probe reached the UDP mirror (UdpMirrorService): its pings get their pong, and data relayed to it goes
//     as 18, through the mirror; 1A / 15 that come in through the mirror are answered the same way (answerMirrorFrame)
//   socket gone -> 01 FAFB [entity][service] to the entities left
// The mirror address is this server's host and its UDP mirror port (UdpMirrorService).
export class CoordService {
    // the establish's server instance id: one fixed synthetic value of this server (ASCII "VILLAINS", then 1)
    static SERVER_INSTANCE_GUID_HEX = "56494C4C41494E530000000000000001";
    static NO_PARTY_ID = 0;

    constructor({ logger, runtime, nmcoTopic, worldTopic, coordTopic, partyTopic, microPlayTopic, udpMirrorService, mirrorPort }) {
        this._logger = logger;
        this._runtime = runtime;
        this._nmcoTopic = nmcoTopic;
        this._worldTopic = worldTopic;
        this._coordTopic = coordTopic;
        this._partyTopic = partyTopic;
        this._microPlayTopic = microPlayTopic;
        this._udpMirrorService = udpMirrorService;
        this._mirrorPort = mirrorPort;
        this._greeting = CoordGreeting.serialize(CoordGreeting.withDerivedLengths(structuredClone(CoordGreeting.GREETING)));
    }

    /** @returns {(() => void) | null} */
    answerConnect(socket) {
        const session = this._coordTopic.openLeg(socket, this._runtime.nowUnixMs());
        session.send(this._greeting, "greeting (connect)");
        return session.sn === null ? null : this._nmcoTopic.keepUntilSessionCloses(session.sn, () => this._dropLegOfClosedSession(socket));
    }

    _dropLegOfClosedSession(socket) {
        const left = this._microPlayTopic.leave(socket);
        this._coordTopic.closeLeg(socket);
        socket.destroy();
        this._logger.log(`state: coord leg ${left === null ? "without entity" : this._name(left.entity)} closed with its login session (no frames)`);
    }

    answerData(socket, data) {
        const session = this._coordTopic.session(socket);
        if (session === null) {
            this._logger.log(`coord <- ${data.length}B on a cleared leg -> no reply`);
            return;
        }
        try {
            const plain = session.consume(data);
            let offset = 0;
            for (;;) {
                const length = DsWire.dsFrameLengthAt(plain, offset);
                if (length === null) break;
                if (length === -1) throw new Error(`coord <- non-DS bytes at ${offset}`);
                const frame = plain.subarray(offset, offset + length);
                const answer = () => {
                    try {
                        this._dispatch(socket, session, frame);
                        return true;
                    } catch (error) {
                        this._logger.logError("coord c2s frame failed", error, frame);
                        return false;
                    }
                };
                const handled = this._logger.traceTcp
                    ? this._logger.traceTcp(`frame coord c2s phase=${session.phase}`, frame, answer)
                    : answer();
                if (!handled) return;
                offset += length;
                if (session.phase === CoordSession.PHASE_CLOSED) break;
            }
            session.commitConsumed(offset);
        } catch (error) {
            this._logger.logError("coord c2s decode failed", error, data);
        }
    }

    // a unit that came in through the UDP mirror from the entity's mirror address
    answerMirrorFrame(entity, frame) {
        if (DsWire.isPingFrame(frame)) return this._sendPong(entity, frame);
        const body = MicroPlayWire.bodyOf(frame);
        if (body[0] === OP.DATA) return this._relay(entity, body, OP.DATA_RELAYED);
        this._logger.log(`mirror <- ${this._name(entity)} ${frame.length}B ${body.subarray(0, 40).toString("hex")} -> no reply`);
        return undefined;
    }

    handleClosed(socket) {
        this._coordTopic.closeLeg(socket);
        const left = this._microPlayTopic.leave(socket);
        if (left === null || !left.entity.announced) return;
        if (left.remaining.length > 0) {
            const { serviceId } = this._microPlayTopic.existingService(left.entity.party);
            this._coordTopic.sendEntities(left.remaining, other => this._partySend(other, MicroPlayWire.entityLeft(left.entity.entityId, serviceId), `left ${this._name(left.entity)}`));
        }
        this._logger.log(`state: coord ${this._name(left.entity)} left (${left.remaining.length} entity(ies) stay)`);
    }

    _dispatch(socket, session, frame) {
        const entity = this._microPlayTopic.entityOfSocket(socket);
        switch (session.phase) {
            case CoordSession.PHASE_AWAIT_PUBKEY:
                if (DsWire.isPublicKeyFrame(frame)) return this._answerPublicKey(session, frame);
                break;
            case CoordSession.PHASE_AWAIT_ACCEPT:
                if (DsWire.isAcceptFrame(frame)) return this._answerAccept(socket, session, frame);
                break;
            case CoordSession.PHASE_AWAIT_PING:
                if (DsWire.isPingFrame(frame)) return this._joinParty(session, entity, frame);
                break;
            case CoordSession.PHASE_STEADY:
                return this._answerPartySteady(socket, session, entity, frame);
            default:
                return;
        }
        this._logger.log(`coord <- ${frame.length}B in ${session.phase} -> no reply`);
    }

    _answerPublicKey(session, frame) {
        const { modulusHex } = DsWire.deserializeDsPublicKeyBlob(frame);
        const payload = DsWire.dsWrapSessionSecretPayload(this._runtime.randomBytes(5), modulusHex, 65537);
        session.send(DsWire.packDsSimpleBlobFrame(payload), "simpleblob (public key)");
        session.enterPhase(CoordSession.PHASE_AWAIT_ACCEPT);
    }

    _answerAccept(socket, session, frame) {
        const { ticket, ticketSecret } = MicroPlayWire.acceptTicket(MicroPlayWire.bodyOf(frame));
        const ticketEntry = this._microPlayTopic.ticketOf(ticket, ticketSecret);
        const entry = ticketEntry !== null ? ticketEntry : this._partyOfOne(session, ticket);
        const entity = this._microPlayTopic.createEntity(socket, entry);
        session.send(this._establish(socket, entity), `establish ${this._name(entity)} (party ${entry.party.partyId} ticket ${ticket})`);
        session.enterPhase(CoordSession.PHASE_AWAIT_PING);
    }

    // an accept with an unknown ticket: a party of one of the leg's bound session (owner 0 / 0 when unbound)
    _partyOfOne(session, ticket) {
        const snSession = session.sn === null ? null : this._worldTopic.session(session.sn);
        if (snSession === null || snSession.charId === null) {
            this._logger.log(`coord <- accept with unknown ticket ${ticket} on an unbound leg -> party of one, owner 0 / 0`);
            return { party: this._microPlayTopic.soloParty(CoordService.NO_PARTY_ID), owner: MicroPlayTopic.UNBOUND_OWNER };
        }
        const partyId = this._partyTopic.expeditionPartyIdOf(snSession.charId);
        if (partyId === null) this._logger.log(`coord <- accept with unknown ticket ${ticket} of ${snSession.charId} without an expedition party -> party of one ${CoordService.NO_PARTY_ID}`);
        return { party: this._microPlayTopic.soloParty(partyId === null ? CoordService.NO_PARTY_ID : partyId), owner: MicroPlayTopic.playerOwner(snSession.charId, snSession.sn) };
    }

    _establish(socket, entity) {
        const address = MicroPlayWire.address(socket.remoteAddress, socket.remotePort);
        return CoordEstablish.serialize(CoordEstablish.withDerivedLengths({
            clientHostIdU32: entity.entityId,
            serverInstanceGuidHex: CoordService.SERVER_INSTANCE_GUID_HEX,
            "replyFromServer.ownerCharacterIdU64": wireU64(entity.owner.ownerId),
            "replyFromServer.ownerNexonSnU32": entity.owner.ownerSn,
            clientPublicIpV4: [...address.subarray(0, 4)].join("."),
            clientPublicPortU16: address.readUInt16LE(4),
        }));
    }

    _joinParty(session, entity, frame) {
        session.send(this._pong(frame, session), "pong (first ping)");
        const { service, others } = this._microPlayTopic.announce(entity);
        const latestFirst = others.slice().reverse();
        session.send(this._announce(service, entity, entity, { token: this._randomWord(), weights: [this._randomUnit(), this._randomUnit()] }), `announce ${this._name(entity)} (itself)`);
        for (const other of latestFirst) session.send(this._announce(service, other, entity, this._pairOf(other, entity)), `announce ${this._name(other)}`);
        session.send(MicroPlayWire.entityList(this._runtime.nowDotNetTicksText(), others.map((other) => this._identity(other))), `entity list (${others.length})`);
        this._coordTopic.sendEntities(others, other => this._partySend(other, this._announce(service, entity, entity, this._pairOf(other, entity)), `announce ${this._name(entity)}`));
        session.enterPhase(CoordSession.PHASE_STEADY);
        this._logger.log(`state: coord ${this._name(entity)} joined service ${service.serviceId} of party ${entity.party.partyId} (${others.length} already there)`);
    }

    _answerPartySteady(socket, session, entity, frame) {
        if (DsWire.isPingFrame(frame)) return this._sendPong(entity, frame);
        if (DsWire.isStatusPollFrame(frame)) return session.send(DsWire.DS_STATUS_POLL_REPLY, "status reply (poll 0101)");
        if (DsWire.isCloseFrame(frame)) return session.send(DsWire.DS_CLOSE_ACK, "close ack (close)");
        if (DsWire.isCloseFinalFrame(frame)) {
            session.enterPhase(CoordSession.PHASE_CLOSED);
            socket.end();
            this._logger.log(`coord <- close-final ${this._name(entity)} -> end`);
            return;
        }
        const body = MicroPlayWire.bodyOf(frame);
        switch (body[0]) {
            case OP.ADDRESSES: return this._answerAddresses(entity, body);
            case OP.PUNCH: return this._relay(entity, body, OP.PUNCH_RELAYED);
            case OP.DATA: return this._relay(entity, body, OP.DATA_RELAYED);
            case OP.PROBE_REPORT: return this._answerProbeReport(session, entity, body);
            case OP.KEEPALIVE:
            case OP.REGISTER: return undefined;
            default: break;
        }
        switch (MicroPlayWire.serviceOp(body)) {
            case SERVICE_OP.CONNECT_REQUEST: return this._answerConnectRequest(session, entity, body);
            case SERVICE_OP.ROUTE_REPORT: return this._answerRouteReport(session, entity, body);
            case SERVICE_OP.MIRROR_REQUEST: return this._answerMirrorRequest(session, entity);
            case SERVICE_OP.MIRROR_ACK: return this._startProbe(session, entity);
            case SERVICE_OP.ANNOUNCE_ACK: return this._answerAnnounceAck(session, entity, body);
            case SERVICE_OP.COUNTERS:
            case SERVICE_OP.LEFT_ACK:
            case SERVICE_OP.POLL_13: return undefined;
            default:
                this._logger.log(`coord <- ${this._name(entity)} ${frame.length}B steady ${body.subarray(0, 40).toString("hex")} -> no reply`);
                return undefined;
        }
    }

    // the slots of the announced entity reach the leg with its ack of the announce (never of its own entity)
    _answerAnnounceAck(session, entity, body) {
        const announcedId = MicroPlayWire.announceAckAnnounced(body);
        if (announcedId === entity.entityId) return;
        if (entity.slotsSentOf === undefined) entity.slotsSentOf = new Set();
        if (entity.slotsSentOf.has(announcedId)) return;
        entity.slotsSentOf.add(announcedId);
        session.send(MicroPlayWire.slots(announcedId), `slots ${announcedId}`);
    }

    _answerConnectRequest(session, entity, body) {
        const peer = this._microPlayTopic.peer(entity, MicroPlayWire.connectRequestPeer(body));
        if (peer === null) return this._logger.log(`coord <- ${this._name(entity)} connect to an unknown entity -> no reply`);
        session.send(MicroPlayWire.connectGo(peer.entityId), `connect go ${this._name(peer)}`);
        this._sendParty(peer, MicroPlayWire.connectGo(entity.entityId), `connect go ${this._name(entity)}`);
    }

    _answerAddresses(entity, body) {
        const { endpointPair, peerId } = MicroPlayWire.addressesRequest(body);
        const peer = this._microPlayTopic.peer(entity, peerId);
        if (peer === null) return this._logger.log(`coord <- ${this._name(entity)} addresses for an unknown entity ${peerId} -> no reply`);
        const pair = this._pairOf(entity, peer);
        pair.endpointPairs.set(entity.entityId, endpointPair);
        this._logger.log(`coord <- ${this._name(entity)} addresses toward ${this._name(peer)}: ${MicroPlayWire.addressText(endpointPair.subarray(0, 6))} / ${MicroPlayWire.addressText(endpointPair.subarray(6))}`);
        if (!pair.endpointPairs.has(peer.entityId)) return undefined;
        this._sendParty(entity, MicroPlayWire.peerAddresses(peer.entityId, pair.endpointPairs.get(peer.entityId)), `addresses of ${this._name(peer)}`);
        this._sendParty(peer, MicroPlayWire.peerAddresses(entity.entityId, endpointPair), `addresses of ${this._name(entity)}`);
        return undefined;
    }

    _relay(entity, body, relayedOp) {
        const { peerId, rest } = MicroPlayWire.relayTarget(body);
        const peer = this._microPlayTopic.peer(entity, peerId);
        if (peer === null) return this._logger.log(`coord <- ${this._name(entity)} relay ${body[0].toString(16)} to an unknown entity ${peerId} -> dropped`);
        if (relayedOp === OP.DATA_RELAYED) this._pushMirrorOnce(peer);
        const relayed = MicroPlayWire.relayed(relayedOp, entity.entityId, rest);
        if (relayedOp === OP.DATA_RELAYED && this._udpMirrorService.sendFrame(peer, relayed)) return undefined;
        this._sendParty(peer, relayed, `relay ${relayedOp.toString(16)} from ${this._name(entity)}`);
        return undefined;
    }

    _answerRouteReport(session, entity, body) {
        const { peerId } = MicroPlayWire.routeReport(body);
        const peer = this._microPlayTopic.peer(entity, peerId);
        if (peer === null) return this._logger.log(`coord <- ${this._name(entity)} route to an unknown entity ${peerId} -> no reply`);
        if (peer.owner.kind === "userDs" && entity.owner.kind !== "userDs") return this._logger.log(`coord <- ${this._name(entity)} route to ${this._name(peer)} -> no reply (the userDS proposes the route)`);
        const pair = this._pairOf(entity, peer);
        if (pair.routeAgreed) return undefined;
        pair.routeAgreed = true;
        const agreed = MicroPlayWire.routeAgreed(body);
        session.send(agreed, `route agreed with ${this._name(peer)}`);
        this._sendParty(peer, agreed, `route agreed with ${this._name(entity)}`);
        return undefined;
    }

    _pushMirrorOnce(entity) {
        if (entity.mirrorPushed) return;
        entity.mirrorPushed = true;
        this._sendParty(entity, MicroPlayWire.mirrorPush(this._runtime.bootHost(), this._mirrorPort), "mirror address");
    }

    _answerMirrorRequest(session, entity) {
        session.send(MicroPlayWire.mirrorAnswer(this._runtime.bootHost(), this._mirrorPort), `mirror answer ${this._name(entity)}`);
        this._startProbe(session, entity);
    }

    _startProbe(session, entity) {
        entity.mirrorPushed = true;
        entity.probeClockPair = Buffer.concat([this._randomUnitDouble(), this._randomUnitDouble()]);
        session.send(MicroPlayWire.probeStart(entity.probeClockPair), `probe start ${this._name(entity)}`);
    }

    _answerProbeReport(session, entity, body) {
        const addresses = body.subarray(17, 29);
        this._logger.log(`coord <- ${this._name(entity)} probe report ${MicroPlayWire.addressText(addresses.subarray(0, 6))} / ${MicroPlayWire.addressText(addresses.subarray(6))}`);
        session.send(MicroPlayWire.probeDone(MicroPlayWire.probeClockPair(body)), `probe done ${this._name(entity)}`);
    }

    // pair = { token, weights }: a pair's announces to its two ends carry the same values
    _announce(service, announced, newcomer, pair) {
        return MicroPlayWire.announce({
            serviceId: service.serviceId, announcedId: announced.entityId, partyId: announced.party.partyId,
            newcomer: this._identity(newcomer), pairToken: pair.token, weights: pair.weights,
        });
    }

    _identity(entity) {
        return { entityId: entity.entityId, ownerId: entity.owner.ownerId, ownerSn: entity.owner.ownerSn };
    }

    _pairOf(entity, peer) {
        return this._microPlayTopic.pair(entity.entityId, peer.entityId, this._randomWord(), [this._randomUnit(), this._randomUnit()]);
    }

    _sendParty(entity, frame, label) {
        const session = this._coordTopic.session(entity.socket);
        if (session === null) return this._logger.log(`coord -> ${label} to ${this._name(entity)} dropped (leg gone)`);
        session.send(frame, `${label} (to ${this._name(entity)})`);
        return undefined;
    }

    _partySend(entity, frame, label) {
        return { plain: frame, label: `${label} (to ${this._name(entity)})` };
    }

    _name(entity) {
        const ownerText = entity.owner.kind === "userDs" ? "userDS" : entity.owner.charId === null || entity.owner.charId === undefined ? "unbound" : entity.owner.charId;
        return `${ownerText} #${entity.entityId.toString(16)}`;
    }

    _randomWord() {
        return this._runtime.randomBytes(4).readUInt32LE(0);
    }

    _randomUnit() {
        return this._runtime.randomBytes(4).readUInt32LE(0) / 0x100000000;
    }

    _randomUnitDouble() {
        const out = Buffer.alloc(8);
        out.writeDoubleLE(this._randomUnit(), 0);
        return out;
    }

    // through the mirror once the entity's probe reached it, else on its leg
    _sendPong(entity, pingFrame) {
        const session = this._coordTopic.session(entity.socket);
        if (session === null) return this._logger.log(`coord -> pong to ${this._name(entity)} dropped (leg gone)`);
        const pong = this._pong(pingFrame, session);
        if (this._udpMirrorService.sendFrame(entity, pong)) return undefined;
        session.send(pong, "pong (ping)");
        return undefined;
    }

    _pong(pingFrame, session) {
        return DsWire.buildDsPong(pingFrame, DsWire.serverClock(session.clockT0Ms, this._runtime.nowUnixMs()));
    }
}
