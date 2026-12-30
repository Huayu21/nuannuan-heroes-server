import { VillageWire } from "../../Models/Wires/VillageWire.js";
import { VillagePlace } from "./VillagePlace.js";
import { SubjectKeys } from "../SubjectKeys.js";
/** @import { WorldTopic } from "../World/WorldTopic.js" */

class VillageIoState {
    constructor(socket) {
        this.socket = socket;
        this.charId = null;
        // P1-14: a fixed-capacity growable receive buffer with read/write cursors; the unparsed bytes are [recvRead, recvWrite)
        this.recvBuffer = Buffer.alloc(VillageTopic.RECV_INITIAL_CAPACITY);
        this.recvRead = 0;
        this.recvWrite = 0;
        this.chain = null;
        // the DEBUG frame lane: per-socket direction sequence numbers, and the ask a pushed frame pairs with
        this.seqC2s = 0;
        this.seqS2c = 0;
        // P1-13: backpressure state of the socket write buffer (see VillageTopic._noteWrite)
        this.backpressured = false;
        this.backpressuredSince = 0;
        this.droppedFrames = 0;
        this.lastWarnAt = 0;
        this.suppressedWarnings = 0;
        this.backpressureTimer = null;
        this.onDrain = null;
    }
}

/*
 * Who stands where in the village (runtime only, never written), and the village legs:
 *   member : { charId, name, location, villageSocket, state { appearance, pose, object }, isPasserBy }
 * A location = a channel and a partition file; players and the passers-by of dev.js are both members. Sessions stay in
 * WorldTopic: a char whose world leg is gone stops being a member.
 */
export class VillageTopic {
    // P1-13: a village connection whose socket write buffer passes THRESHOLD_BYTES is marked backpressured: its droppable
    // motion/action broadcasts are skipped (critical frames still go out), one warning is logged per WARN_INTERVAL_MS, and a
    // connection still backpressured after TIMEOUT_MS is closed. Overridable through the constructor's backpressure option
    static BACKPRESSURE = Object.freeze({
        ENABLED: true,
        THRESHOLD_BYTES: 1024 * 1024,
        TIMEOUT_MS: 30000,
        WARN_INTERVAL_MS: 60000,
    });

    // P1-14: the village receive buffer starts at this many bytes and doubles when a chunk does not fit; consumed bytes
    // are compacted to the front once the read cursor passes half of it or the buffer fills
    static RECV_INITIAL_CAPACITY = 4096;

    static locationKey(channel, partitionFileName) {
        return `${channel}@${partitionFileName}`;
    }

    /** @param {string} location @returns {string} the channel as decimal text */
    static channelOfLocation(location) {
        return location.slice(0, location.indexOf("@"));
    }

    /** @param {{ logger: object, worldTopic: WorldTopic, backpressure?: object }} deps */
    constructor({ logger, worldTopic, backpressure }) {
        this._logger = logger;
        this._worldTopic = worldTopic;
        this._backpressure = { ...VillageTopic.BACKPRESSURE, ...(backpressure ?? {}) };
        this._villageIoMap = new Map();
        // every village task chain handed out by fireVillageTask until it settles (graceful shutdown drain)
        this._chainPromises = new Set();
        this._memberMap = new Map();
        // location -> its members, in arrival order
        this._membersByLocation = new Map();
        this._placeBySn = new Map();
        worldTopic.onCharOffline((charId, sn) => {
            this._removeMember(charId);
            this.leaveChannel(sn);
        });
        worldTopic.onWorldOffline((sn) => this.leaveChannel(sn));
    }

    /** @param {string} sn @returns {VillagePlace} */
    placeOfSn(sn) {
        return this._placeBySn.get(sn) ?? new VillagePlace();
    }

    villageChannelOfSn(sn) {
        return this.placeOfSn(sn).channel;
    }

    villageChannelOfChar(charId) {
        const sn = this._worldTopic.snOfChar(charId);
        return sn === null ? null : this.villageChannelOfSn(sn);
    }

    _writablePlaceOfSn(sn) {
        if (!this._placeBySn.has(sn)) this._placeBySn.set(sn, new VillagePlace());
        return this._placeBySn.get(sn);
    }

    // an 800 of a channel: the channel, its credential, where the character stands in it
    enterChannel(sn, channel, credential, partitionId, cell, pose) {
        const place = this._writablePlaceOfSn(sn);
        if (place.channel !== null) this._worldTopic.subjectMembers.leave(SubjectKeys.channel(place.channel), sn);
        place.channel = channel;
        place.credential = credential;
        place.pose = pose;
        this.moveToPartition(sn, partitionId, cell);
        if (channel !== null) this._worldTopic.subjectMembers.join(SubjectKeys.channel(channel), sn);
    }

    leaveChannel(sn) {
        const place = this._placeBySn.get(sn);
        if (place === undefined) return;
        if (place.channel !== null) this._worldTopic.subjectMembers.leave(SubjectKeys.channel(place.channel), sn);
        this._placeBySn.delete(sn);
    }

    moveToPartition(sn, partitionId, cell) {
        const place = this._writablePlaceOfSn(sn);
        place.partitionId = partitionId;
        place.cell = cell;
    }

    // the passers-by: members without a session until their account logs in (bindVillageChar)
    init(members) {
        for (const { charId, name, location, state } of members) this._addMember({ charId, name, location, villageSocket: null, state, isPasserBy: true });
        this._logger.log(`world state init: ${members.length} member(s)`);
    }

    _addMember(member) {
        this._memberMap.set(member.charId, member);
        const { location } = member;
        member.location = null;
        this._moveMember(member, location);
    }

    // the member's location changes here only, the location lists follow it
    _moveMember(member, location) {
        if (this._membersByLocation.get(member.location)?.delete(member)) this._worldTopic.subjectMembers.recordLeave(member.location, member.charId);
        member.location = location;
        if (location === null) return;
        if (!this._membersByLocation.has(location)) this._membersByLocation.set(location, new Set());
        this._membersByLocation.get(location).add(member);
        this._worldTopic.subjectMembers.recordJoin(location, member.charId);
    }

    _removeMember(charId) {
        const member = this._memberMap.get(charId);
        if (member === undefined) return;
        this._moveMember(member, null);
        this._memberMap.delete(charId);
        this._logger.log(`state: member ${charId} removed`);
    }

    locationMembers(location) {
        return [...(this._membersByLocation.get(location) ?? [])];
    }

    /** the members of a village channel with a known pose, where they stand @param {string} channel @returns {{ charId: string, x: number, y: number }[]} */
    channelMembers(channel) {
        return [...this._memberMap.values()]
            .filter(member => member.location !== null && member.state.pose !== null && member.location.split("@")[0] === String(channel))
            .map(member => ({ charId: member.charId, x: member.state.pose.readFloatBE(0), y: member.state.pose.readFloatBE(4) }));
    }

    member(charId) {
        return this._memberMap.get(charId) ?? null;
    }

    /** @param {string} charId @returns {string | null} */
    locationOfChar(charId) {
        return this._memberMap.get(charId)?.location ?? null;
    }

    memberBySn(sn) {
        const charId = this._worldTopic.session(sn)?.charId ?? null;
        return charId === null ? null : this.member(charId);
    }

    join(charId, location, arrivalFrames) {
        const member = this._memberMap.get(charId);
        const others = this._reachable(this.locationMembers(location));
        this._moveMember(member, location);
        for (const other of others) for (const frame of arrivalFrames) this.writeToVillage(other.villageSocket, frame);
        this._logger.log(`state: ${charId} join ${location} -> ${arrivalFrames.length} frame(s) to ${others.length} member(s)`);
    }

    leave(charId, removalFrames) {
        const member = this._memberMap.get(charId);
        if (member === undefined || member.location === null) return;
        const location = member.location;
        this._moveMember(member, null);
        const remaining = this._reachable(this.locationMembers(location));
        for (const other of remaining) for (const frame of removalFrames) this.writeToVillage(other.villageSocket, frame);
        this._logger.log(`state: ${charId} leave ${location} -> ${removalFrames.length} frame(s) to ${remaining.length} member(s)`);
    }

    // the member's state changes here only: first it is kept, then its event goes out
    keepState(charId, statePatch) {
        const member = this._memberMap.get(charId);
        if (member !== undefined) member.state = { ...member.state, ...statePatch };
    }

    publishEvent(charId, { statePatch, frame, label, droppable = false }) {
        this.keepState(charId, statePatch);
        const member = this._memberMap.get(charId);
        if (member === undefined || member.location === null) return;
        const subscribers = this._reachable(this.locationMembers(member.location));
        for (const subscriber of subscribers) this.writeToVillage(subscriber.villageSocket, frame, droppable);
        this._logger.debug(`topic event -> ${label} ${frame.length}B to ${subscribers.length} member(s) (${member.location})`);
    }

    // an event the member sees itself even outside a location
    publishOwnEvent(charId, event) {
        this.publishEvent(charId, event);
        const member = this._memberMap.get(charId);
        if (member?.location === null) this.writeToVillage(member.villageSocket, event.frame, event.droppable === true);
    }

    _reachable(members) {
        return members.filter((member) => member.villageSocket !== null && this._villageIoMap.has(member.villageSocket));
    }

    bindVillageChar(villageSocket, charId, { name, state }) {
        this._villageIoMap.get(villageSocket).charId = charId;
        let member = this._memberMap.get(charId);
        if (member === undefined) {
            member = { charId, name, location: null, villageSocket: null, state, isPasserBy: false };
            this._addMember(member);
            this._logger.log(`state: player ${charId} registered`);
        } else if (member.isPasserBy) {
            // a passer-by's account logged in: the logged-in data replaces the passer-by
            member.state = state;
            member.isPasserBy = false;
            this._logger.log(`state: passer-by ${charId} taken over by its player`);
        }
        member.villageSocket = villageSocket;
        return member;
    }

    villageCharId(villageSocket) {
        return this._villageIoMap.get(villageSocket)?.charId ?? null;
    }

    /** @param {string | null} location @param {Buffer[]} frames @param {string} label @param {boolean} [droppable] @returns {number} */
    broadcastToLocation(location, frames, label, droppable = false) {
        return this._writeToLocationMembers(location, this._reachable(this.locationMembers(location)), frames, label, droppable);
    }

    /** @param {string | null} location @param {string} exceptCharId @param {Buffer[]} frames @param {string} label @param {boolean} [droppable] @returns {number} */
    broadcastToLocationExcept(location, exceptCharId, frames, label, droppable = false) {
        const receivers = this._reachable(this.locationMembers(location)).filter((member) => member.charId !== exceptCharId);
        return this._writeToLocationMembers(location, receivers, frames, label, droppable);
    }

    _writeToLocationMembers(location, receivers, frames, label, droppable) {
        for (const receiver of receivers) for (const frame of frames) this.writeToVillage(receiver.villageSocket, frame, droppable);
        this._logger.debug(`location ${location} -> ${label} ${frames.length} frame(s) to ${receivers.length} player(s)`);
        return receivers.length;
    }

    connectVillage(villageSocket) {
        const io = new VillageIoState(villageSocket);
        if (typeof villageSocket.on === "function") {
            io.onDrain = () => this._onVillageDrain(io);
            villageSocket.on("drain", io.onDrain);
        }
        this._villageIoMap.set(villageSocket, io);
    }

    acceptVillageData(villageSocket, data) {
        const io = this._villageIoMap.get(villageSocket);
        this._appendRecv(io, data);
        const bodies = [];
        while (io.recvRead < io.recvWrite) {
            const frame = VillageWire.peekClientFrame(io.recvBuffer.subarray(io.recvRead, io.recvWrite), 0);
            if (frame === null) break;
            // the growable buffer is reused and compacted and the handlers run after this returns: the body leaves as its own copy
            bodies.push(Buffer.from(frame.body));
            io.recvRead += frame.frameLen;
        }
        this._compactRecv(io);
        return bodies;
    }

    // P1-14: the new bytes go to the write cursor; a chunk that does not fit compacts first and then doubles the buffer
    _appendRecv(io, data) {
        if (data.length === 0) return;
        if (io.recvWrite + data.length > io.recvBuffer.length) this._compactRecv(io);
        if (io.recvWrite + data.length > io.recvBuffer.length) {
            let capacity = io.recvBuffer.length;
            while (capacity < io.recvWrite + data.length) capacity *= 2;
            const grown = Buffer.allocUnsafe(capacity);
            io.recvBuffer.copy(grown, 0, 0, io.recvWrite);
            io.recvBuffer = grown;
        }
        data.copy(io.recvBuffer, io.recvWrite);
        io.recvWrite += data.length;
    }

    // P1-14: the unparsed bytes move to the start once the read cursor passes half of the buffer or the buffer is full;
    // the capacity stays (it only grows to fit the largest frame/chunk seen)
    _compactRecv(io) {
        if (io.recvRead === io.recvWrite) {
            io.recvRead = 0;
            io.recvWrite = 0;
            return;
        }
        if (io.recvRead >= io.recvBuffer.length / 2 || io.recvWrite === io.recvBuffer.length) {
            io.recvBuffer.copy(io.recvBuffer, 0, io.recvRead, io.recvWrite);
            io.recvWrite -= io.recvRead;
            io.recvRead = 0;
        }
    }

    fireVillageTask(villageSocket, startTask, input) {
        const io = this._villageIoMap.get(villageSocket);
        if (io === undefined) return;
        const handleAsync = async () => {
            try {
                return await startTask();
            } catch (error) {
                this._logger.logError("village task failed", error);
            }
        };
        if (input === undefined || !this._logger.traceTcp) io.chain = (io.chain ?? Promise.resolve()).then(handleAsync);
        else {
            const seq = ++io.seqC2s;
            io.chain = (io.chain ?? Promise.resolve()).then(() =>
                this._logger.traceTcp(`frame village c2s char=${io.charId ?? "-"} seq=${seq} guid=${VillageWire.requestToken(input)}`, input, handleAsync));
        }
        this._chainPromises.add(io.chain);
        const release = () => { this._chainPromises.delete(io.chain); };
        io.chain.then(release, release);
    }

    /** @returns {Promise[]} the village task chains still running (graceful shutdown drain) */
    pendingWork() {
        return [...this._chainPromises];
    }

    // P1-13: droppable = an action/pose broadcast that may be skipped while the connection is backpressured; every other
    // frame (connection, channel switch, snapshot, join/leave, appearance, chat, ...) is critical and always written
    writeToVillage(villageSocket, data, droppable = false) {
        const io = this._villageIoMap.get(villageSocket);
        if (io === undefined) {
            this._logger.log(`village -> ${data.length}B dropped (socket gone)`);
            return;
        }
        if (droppable && io.backpressured) {
            io.droppedFrames += 1;
            return;
        }
        const written = io.socket.write(data);
        const seq = ++io.seqS2c;
        this._logger.recordTcpOutput?.(`frame village s2c char=${io.charId ?? "-"} seq=${seq}`, data);
        this._noteWrite(io, written);
    }

    // a write that returned false only says the socket buffer reached Node's high-water mark (a normal burst touches it
    // and drains in the same tick); the connection counts as backpressured once its buffered bytes pass the threshold
    _noteWrite(io, written) {
        const { ENABLED, THRESHOLD_BYTES } = this._backpressure;
        if (!ENABLED || io.backpressured) return;
        if ((io.socket.writableLength ?? 0) <= THRESHOLD_BYTES) return;
        io.backpressured = true;
        io.backpressuredSince = Date.now();
        io.droppedFrames = 0;
        this._warnBackpressure(io, written === false ? "write=false" : "writableLength");
        io.backpressureTimer = setTimeout(() => this._onBackpressureTimeout(io), this._backpressure.TIMEOUT_MS);
        if (typeof io.backpressureTimer.unref === "function") io.backpressureTimer.unref();
    }

    _warnBackpressure(io, reason) {
        const now = Date.now();
        if (io.lastWarnAt !== 0 && now - io.lastWarnAt < this._backpressure.WARN_INTERVAL_MS) {
            io.suppressedWarnings += 1;
            return;
        }
        const suppressed = io.suppressedWarnings;
        io.suppressedWarnings = 0;
        io.lastWarnAt = now;
        this._logger.log(`village backpressure: char=${io.charId ?? "-"} writableLength=${io.socket.writableLength ?? 0}B threshold=${this._backpressure.THRESHOLD_BYTES}B (${reason})${suppressed > 0 ? ` (+${suppressed} warning(s) suppressed)` : ""}`);
    }

    _leaveBackpressure(io) {
        io.backpressured = false;
        io.backpressuredSince = 0;
        if (io.backpressureTimer !== null) {
            clearTimeout(io.backpressureTimer);
            io.backpressureTimer = null;
        }
    }

    _onVillageDrain(io) {
        if (!io.backpressured) return;
        const dropped = io.droppedFrames;
        const ms = Date.now() - io.backpressuredSince;
        this._leaveBackpressure(io);
        this._logger.log(`village backpressure cleared: char=${io.charId ?? "-"} writableLength=${io.socket.writableLength ?? 0}B dropped=${dropped} after ${ms}ms`);
    }

    // the connection stayed backpressured past the timeout: close it, the socket close runs the existing village disconnect
    _onBackpressureTimeout(io) {
        io.backpressureTimer = null;
        if (!io.backpressured) return;
        const dropped = io.droppedFrames;
        const ms = Date.now() - io.backpressuredSince;
        this._leaveBackpressure(io);
        this._logger.log(`village backpressure timeout: char=${io.charId ?? "-"} writableLength=${io.socket.writableLength ?? 0}B dropped=${dropped} after ${ms}ms -> closing connection`);
        if (typeof io.socket.destroy === "function") io.socket.destroy();
    }

    // the server ends a village connection (the old leg of a channel change) with a reset
    resetVillage(villageSocket) {
        this._villageIoMap.get(villageSocket)?.socket.resetAndDestroy();
    }

    detachVillage(villageSocket) {
        const io = this._villageIoMap.get(villageSocket);
        this._villageIoMap.delete(villageSocket);
        if (io !== undefined) {
            this._leaveBackpressure(io);
            if (io.onDrain !== null) {
                villageSocket.removeListener?.("drain", io.onDrain);
                io.onDrain = null;
            }
        }
        const member = io?.charId == null ? undefined : this._memberMap.get(io.charId);
        if (member?.villageSocket === villageSocket) member.villageSocket = null;
    }
}
