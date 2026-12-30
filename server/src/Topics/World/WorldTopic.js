import { SubscriptionHandles } from "../SubscriptionHandles.js";
import { SubjectKeys } from "../SubjectKeys.js";
import { SubjectMembers } from "../SubjectMembers.js";
import { WorldSession } from "./WorldSession.js";
import { WorldWire } from "../../Models/Wires/WorldWire.js";

export class WorldTopic {
    static ONLINE_KEY = "world:online";

    constructor({ logger, runtime, nmcoTopic, topicStore }) {
        this._logger = logger;
        this._runtime = runtime;
        this._nmcoTopic = nmcoTopic;
        this._topicStore = topicStore;
        this._sessionsBySn = new Map();
        this._snByWorldSocket = new Map();
        this._worldSnsByAddress = new Map();
        this._worldAddressBySn = new Map();
        this._snByCharId = new Map();
        this._onlineSns = new Set();
        // the in-world time of the stretches that ended since the last takeInWorldMs, by topic char id
        this._untakenInWorldMsByCharId = new Map();
        this._charOfflineListeners = [];
        this._worldOfflineListeners = [];
        this._guildOnlineByChar = new Map();
        this._favoriteChannelBySn = new Map();
        // the last char picked by each sn this run (kept after the session drops: the shutdown logs its persisted settings)
        this._lastPickedCharBySn = new Map();
        this.subjectMembers = new SubjectMembers({ logger, topicStore });
    }

    static charSnKey(charId) {
        return `char:${charId}:sn`;
    }

    // null = no session: one starts only at the world login
    /** @returns {WorldSession | null} */
    session(sn) {
        return this._sessionsBySn.get(sn) ?? null;
    }

    recordFavoriteChannel(sn, channel) {
        this._favoriteChannelBySn.set(sn, channel);
    }

    hasFavoriteChannel(sn) {
        return this._favoriteChannelBySn.has(sn);
    }

    favoriteChannel(sn) {
        return this._favoriteChannelBySn.get(sn);
    }

    _openSession(sn) {
        const openedSession = this._sessionsBySn.get(sn);
        if (openedSession !== undefined) return openedSession;
        this._nmcoTopic.openSession(sn);
        const worldSession = new WorldSession(sn);
        this._sessionsBySn.set(sn, worldSession);
        this._nmcoTopic.keepUntilSessionCloses(sn, () => this._dropSession(worldSession));
        return worldSession;
    }

    _dropSession(worldSession) {
        if (worldSession.worldSocket !== null) this.closeWorld(worldSession.worldSocket);
        WorldTopic._closeCharacter(worldSession);
        this._forgetPick(worldSession);
        this._sessionsBySn.delete(worldSession.sn);
    }

    selectCharacter(sn, charId) {
        const holder = this.snOfChar(charId);
        if (holder !== null && holder !== sn) throw new Error(`character ${charId} is held by sn=${holder}`);
        const worldSession = this.session(sn);
        const isCharChanged = worldSession.charId !== charId;
        if (isCharChanged) WorldTopic._closeCharacter(worldSession);
        this._forgetPick(worldSession);
        this._snByCharId.set(charId, sn);
        this._writeStore(this._topicStore.set(WorldTopic.charSnKey(charId), sn), "char pick");
        if (worldSession.worldWriter !== null) this._goOnline(sn);
        worldSession.setCharacter(charId);
        if (isCharChanged) {
            worldSession.charHandles = new SubscriptionHandles();
            worldSession.charHandles.keep(() => this._notifyCharOffline(charId, sn));
        }
        worldSession.villageViewLoaded = true;
        worldSession.npcTalk = WorldSession.newNpcTalk();
        worldSession.equipmentSetState = null;
        this._lastPickedCharBySn.set(sn, charId);
        this._logger.log(`state: sn=${sn} character ${charId}`);
    }

    /** @returns {[string, string][]} sn -> the last char it picked this run (for the shutdown log of the persisted settings) */
    lastPickedChars() {
        return [...this._lastPickedCharBySn.entries()];
    }

    /** @returns {string[]} the sns whose world connection is attached right now */
    attachedSns() {
        const sns = [];
        for (const [sn, worldSession] of this._sessionsBySn) {
            if (worldSession.worldSocket !== null) sns.push(sn);
        }
        return sns;
    }

    // back to the char select: no char is picked until the next pick
    leaveCharacter(sn) {
        const worldSession = this.session(sn);
        WorldTopic._closeCharacter(worldSession);
        this._forgetPick(worldSession);
        worldSession.setCharacter(null);
    }

    static _closeCharacter(worldSession) {
        const charHandles = worldSession.charHandles;
        worldSession.charHandles = null;
        if (charHandles !== null) charHandles.close();
    }

    _forgetPick(worldSession) {
        const { sn, charId } = worldSession;
        if (this._snByCharId.get(charId) === sn) {
            this._snByCharId.delete(charId);
            this._writeStore(this._topicStore.del(WorldTopic.charSnKey(charId)), "char leave");
        }
        this._goOffline(sn);
    }

    _goOnline(sn) {
        if (!this._onlineSns.has(sn)) this._sessionsBySn.get(sn).inWorldSinceMs = this._runtime.nowUnixMs();
        this._onlineSns.add(sn);
        this._writeStore(this._topicStore.sadd(WorldTopic.ONLINE_KEY, sn), "online");
    }

    _goOffline(sn) {
        if (!this._onlineSns.delete(sn)) return;
        this._closeInWorldStretch(this._sessionsBySn.get(sn), this._runtime.nowUnixMs());
        this._writeStore(this._topicStore.srem(WorldTopic.ONLINE_KEY, sn), "offline");
    }

    // the stretch in the world that ends now goes to the char's untaken time
    _closeInWorldStretch(worldSession, now) {
        const { charId, inWorldSinceMs } = worldSession;
        worldSession.inWorldSinceMs = null;
        if (charId === null || inWorldSinceMs === null) return;
        const untaken = this._untakenInWorldMsByCharId.has(charId) ? this._untakenInWorldMsByCharId.get(charId) : 0;
        this._untakenInWorldMsByCharId.set(charId, untaken + now - inWorldSinceMs);
    }

    /**
     * the in-world time of every char since the last take: the stretches that ended since then, and the running stretch of every char
     * online up to now (its next stretch starts now)
     * @param {number} now unix ms @returns {Map<string, number>} topic char id -> ms
     */
    takeInWorldMs(now) {
        const taken = this._untakenInWorldMsByCharId;
        this._untakenInWorldMsByCharId = new Map();
        for (const sn of this._onlineSns) {
            const worldSession = this._sessionsBySn.get(sn);
            const { charId, inWorldSinceMs } = worldSession;
            if (charId === null || inWorldSinceMs === null) continue;
            taken.set(charId, (taken.has(charId) ? taken.get(charId) : 0) + now - inWorldSinceMs);
            worldSession.inWorldSinceMs = now;
        }
        return taken;
    }

    _writeStore(write, label) {
        write.catch((error) => this._logger.logError(`topic store write (${label}) failed`, error));
    }

    /** @param {string} charId @param {() => void} cancel @returns {() => void} release */
    keepUntilCharLeaves(charId, cancel) {
        const sn = this.snOfChar(charId);
        const charHandles = sn === null ? null : this._sessionsBySn.get(sn).charHandles;
        if (charHandles === null) {
            cancel();
            return () => {};
        }
        return charHandles.keep(cancel);
    }

    // a char's world leg is gone, or it went back to the char select
    /** @param {(charId: string, sn: string) => void} listener @returns {() => void} unsubscribe */
    onCharOffline(listener) {
        this._charOfflineListeners.push(listener);
        return () => WorldTopic._removeListener(this._charOfflineListeners, listener);
    }

    _notifyCharOffline(charId, sn) {
        for (const listener of this._charOfflineListeners) listener(charId, sn);
    }

    /** @param {(sn: string) => void} listener @returns {() => void} unsubscribe */
    onWorldOffline(listener) {
        this._worldOfflineListeners.push(listener);
        return () => WorldTopic._removeListener(this._worldOfflineListeners, listener);
    }

    static _removeListener(listeners, listener) {
        const index = listeners.indexOf(listener);
        if (index !== -1) listeners.splice(index, 1);
    }

    snOfChar(charId) {
        return this._snByCharId.get(charId) ?? null;
    }

    /** @returns {string[]} */
    pickedSns() {
        return [...this._onlineSns];
    }

    /** @param {string} sn @returns {boolean} */
    isOnline(sn) {
        return this._onlineSns.has(sn);
    }

    /** @param {string | number | bigint} channel @returns {string[]} the online sns of the channel subject, in join order */
    channelMemberSns(channel) {
        return this.subjectMembers.membersOf(SubjectKeys.channel(channel)).filter(sn => this._onlineSns.has(sn));
    }

    // every world login asks the second password again: a dropped connection keeps the sn session
    /** @returns {SubscriptionHandles} */
    attachWorld(sn, worldSocket) {
        const worldSession = this._openSession(sn);
        this._unindexWorldAddress(sn);
        worldSession.worldSocket = worldSocket;
        this._indexWorldAddress(sn, worldSocket.remoteAddress);
        worldSession.secwinPassed = false;
        worldSession.secwinFailCount = 0;
        worldSession.loggedInAtMs = this._runtime.nowUnixMs();
        this._snByWorldSocket.set(worldSocket, sn);
        worldSession.worldLegHandles = new SubscriptionHandles();
        worldSession.worldLegHandles.keep(() => this._dropWorldLeg(worldSession));
        return worldSession.worldLegHandles;
    }

    // writeFrames(frames) = the world controller's encrypted write on this socket; frames pushed to a session that did not ask
    bindWorldWriter(sn, worldSocket, writeFrames) {
        const worldSession = this.session(sn);
        if (worldSession.worldSocket !== worldSocket) return;
        worldSession.worldWriter = writeFrames;
        if (worldSession.charId !== null && !this._onlineSns.has(sn)) this._goOnline(sn);
    }

    pushWorld(sn, frames, label) {
        const writeFrames = this._sessionsBySn.get(sn)?.worldWriter ?? null;
        if (writeFrames === null) {
            this._logger.log(`world push -> ${label ?? WorldTopic.frameCodes(frames)} ${frames.length} frame(s) dropped (sn=${sn} offline)`);
            return;
        }
        writeFrames(frames);
        const codes = WorldTopic.frameCodes(frames);
        this._logger.debug(`world push -> ${label === undefined ? codes : `${label} [${codes}]`} (sn=${sn})`);
    }

    /** @param {string} charId @returns {string | null} */
    onlineSnOfChar(charId) {
        const sn = this.snOfChar(charId);
        return sn !== null && this._onlineSns.has(sn) ? sn : null;
    }

    /** @param {string[]} charIds topic char ids @returns {Map<string, string>} charId -> sn of the chars online among them */
    onlineSnsOf(charIds) {
        const sns = new Map();
        for (const charId of charIds) {
            const sn = this.onlineSnOfChar(charId);
            if (sn !== null) sns.set(charId, sn);
        }
        return sns;
    }

    /** @param {string} charId @param {Buffer[]} frames @param {string} [label] */
    pushChar(charId, frames, label) {
        const sn = this.snOfChar(charId);
        if (sn === null) {
            this._logger.log(`char -> ${label ?? WorldTopic.frameCodes(frames)} for ${charId} dropped (offline)`);
            return;
        }
        this.pushWorld(sn, frames, label);
    }

    /** @param {string} partyId @param {(charId: string) => { frames: Buffer[], label?: string }[]} pushesOf */
    pushPartyMembers(partyId, pushesOf) {
        this.pushChars(this.subjectMembers.membersOf(SubjectKeys.party(partyId)), pushesOf);
    }

    /** @param {string} partyId @param {string} exceptCharId @param {(charId: string) => { frames: Buffer[], label?: string }[]} pushesOf */
    pushPartyMembersExcept(partyId, exceptCharId, pushesOf) {
        this.pushChars(this.subjectMembers.membersOf(SubjectKeys.party(partyId)).filter(charId => charId !== exceptCharId), pushesOf);
    }

    /** @param {string[]} charIds @param {(charId: string) => { frames: Buffer[], label?: string }[]} pushesOf */
    pushChars(charIds, pushesOf) {
        for (const charId of charIds) this._pushCharEach(charId, pushesOf(charId));
    }

    _pushCharEach(charId, pushes) {
        for (const { frames, label } of pushes) this.pushChar(charId, frames, label);
    }

    /** @param {string} charId @param {bigint} guildId */
    joinGuildOnline(charId, guildId) {
        if (this.snOfChar(charId) === null) return;
        const guildKey = SubjectKeys.guildOnline(guildId);
        const joined = this._guildOnlineByChar.get(charId);
        if (joined?.guildKey === guildKey) return;
        if (joined !== undefined) {
            this._leaveGuildOnline(charId, joined);
            joined.release();
        }
        const membership = { guildKey, release: null };
        this._guildOnlineByChar.set(charId, membership);
        this.subjectMembers.join(guildKey, charId);
        membership.release = this.keepUntilCharLeaves(charId, () => this._leaveGuildOnline(charId, membership));
    }

    _leaveGuildOnline(charId, membership) {
        if (this._guildOnlineByChar.get(charId) !== membership) return;
        this._guildOnlineByChar.delete(charId);
        this.subjectMembers.leave(membership.guildKey, charId);
    }

    /** @param {bigint} guildId @param {(charId: string) => { frames: Buffer[], label?: string }[]} pushesOf @returns {number} the online members pushed to */
    pushGuildMembersOnline(guildId, pushesOf) {
        return this._pushGuildMembersOnlineOf(this.subjectMembers.membersOf(SubjectKeys.guildOnline(guildId)), pushesOf);
    }

    /** @param {bigint} guildId @param {string} exceptCharId @param {(charId: string) => { frames: Buffer[], label?: string }[]} pushesOf @returns {number} the online members pushed to */
    pushGuildMembersOnlineExcept(guildId, exceptCharId, pushesOf) {
        return this._pushGuildMembersOnlineOf(this.subjectMembers.membersOf(SubjectKeys.guildOnline(guildId)).filter(charId => charId !== exceptCharId), pushesOf);
    }

    _pushGuildMembersOnlineOf(memberCharIds, pushesOf) {
        let receiverCount = 0;
        for (const charId of memberCharIds) {
            const sn = this.onlineSnOfChar(charId);
            if (sn === null) continue;
            for (const { frames, label } of pushesOf(charId)) this.pushWorld(sn, frames, label);
            receiverCount += 1;
        }
        return receiverCount;
    }

    /** @param {Buffer[]} frames @param {string} label @returns {number} */
    pushWorldAll(frames, label) {
        const receivers = this.pickedSns();
        for (const sn of receivers) this.pushWorld(sn, frames, label);
        return receivers.length;
    }

    /** @param {string | number | bigint | null} channel @param {string | null} senderSn @param {Buffer[]} frames @param {string} label @returns {number} */
    pushWorldChannel(channel, senderSn, frames, label) {
        const receivers = channel === null ? [] : this.channelMemberSns(channel);
        if (senderSn !== null && this.isOnline(senderSn) && !receivers.includes(senderSn)) receivers.push(senderSn);
        for (const sn of receivers) this.pushWorld(sn, frames, label);
        return receivers.length;
    }

    static frameTags(frames) {
        return frames.map(frame => WorldWire.frameHead(frame).tag).join(" ");
    }

    // each frame as "tag:bodyLength" (its header cut open); a whole frame's bytes when the header does not read
    static frameCodes(frames) {
        return frames.map(frame => {
            try {
                const hasEnvelope = frame.length >= 8 && frame.readBigUInt64BE(0) === 0n;
                const tag = WorldWire.readCp(frame, hasEnvelope ? 8 : 0);
                return `${tag.value}:${WorldWire.readCp(frame, tag.end).value}`;
            } catch {
                return `${frame.length}B`;
            }
        }).join(" ");
    }

    _currentWorldSn(worldSocket) {
        const sn = this._snByWorldSocket.get(worldSocket);
        return sn !== undefined && this._sessionsBySn.get(sn)?.worldSocket === worldSocket ? sn : null;
    }

    closeWorld(worldSocket) {
        const sn = this._currentWorldSn(worldSocket);
        if (sn !== null) this._sessionsBySn.get(sn).worldLegHandles.close();
        this._snByWorldSocket.delete(worldSocket);
    }

    _dropWorldLeg(worldSession) {
        const { sn } = worldSession;
        this._unindexWorldAddress(sn);
        worldSession.worldSocket = null;
        worldSession.worldLegHandles = null;
        worldSession.worldWriter = null;
        this._goOffline(sn);
        WorldTopic._closeCharacter(worldSession);
        this._forgetPick(worldSession);
        worldSession.setCharacter(null);
        worldSession.resetWorldLogin();
        for (const listener of this._worldOfflineListeners) listener(sn);
        this._logger.log(`state: sn=${sn} world offline`);
    }

    _indexWorldAddress(sn, address) {
        this._worldAddressBySn.set(sn, address);
        if (!this._worldSnsByAddress.has(address)) this._worldSnsByAddress.set(address, new Set());
        this._worldSnsByAddress.get(address).add(sn);
    }

    _unindexWorldAddress(sn) {
        const address = this._worldAddressBySn.get(sn);
        if (address === undefined) return;
        this._worldAddressBySn.delete(sn);
        const sns = this._worldSnsByAddress.get(address);
        sns.delete(sn);
        if (sns.size === 0) this._worldSnsByAddress.delete(address);
    }

    /** @param {string} address @returns {string[]} the sns on an expedition whose world leg comes from the address */
    expeditionSnsAtAddress(address) {
        const sns = this._worldSnsByAddress.get(address);
        return sns === undefined ? [] : [...sns].filter(sn => this._sessionsBySn.get(sn).onExpedition);
    }
}
