/*
 * PvP runtime state (RAM only, never written). Arena channel + play + players reduced to what the
 * world-line flow needs:
 *   channels : "<pvpMode>#<channelId>" -> ArenaChannelRecord {                      (Arena matching: p05)
 *     pvpMode, channelId, state "initial" | "launching" | "launched",
 *     members Map<sn, MemberRecord> (insertion order = arrival order; in the play unless in waitingPlayers),
 *     waitingPlayers [MemberRecord] (registered beyond maxSize, not in the play),
 *     ds (the srcds session of this channel) | null, portIndex | null,
 *     gameInfo (the GameInfo once srcds sent RegisterServer) | null,
 *     game (the room's ArenaGame: arena teams, ArenaDialog waiting queues, rounds) | null }
 *   MemberRecord { sn, charId, name, key (random), slot | null, teamId | null (set when the member joins the play),
 *     state "waitingHost" | "waitingEmptySpace" | "ready" } ("ready" = the host transfer went out)
 * One registration per sn over all channels; names / levels are read from the session core when needed, never stored beyond the
 * member record.
 */
export class PvpTopic {
    static CHANNEL_STATE = Object.freeze({ INITIAL: "initial", LAUNCHING: "launching", LAUNCHED: "launched" });
    static MEMBER_STATE = Object.freeze({ WAITING_HOST: "waitingHost", WAITING_EMPTY_SPACE: "waitingEmptySpace", READY: "ready" });

    constructor() {
        this.channels = new Map();
    }

    static channelKey(pvpMode, channelId) {
        return `${pvpMode}#${channelId}`;
    }

    channel(pvpMode, channelId) {
        const key = PvpTopic.channelKey(pvpMode, channelId);
        if (!this.channels.has(key)) this.channels.set(key, PvpTopic._initialChannel(pvpMode, channelId));
        return this.channels.get(key);
    }

    static _initialChannel(pvpMode, channelId) {
        return {
            pvpMode, channelId, state: PvpTopic.CHANNEL_STATE.INITIAL, members: new Map(), waitingPlayers: [],
            ds: null, portIndex: null, gameInfo: null, game: null,
        };
    }

    memberCount(pvpMode, channelId) {
        return this.channels.get(PvpTopic.channelKey(pvpMode, channelId))?.members.size ?? 0;
    }

    // { channel, member } | null
    registrationOf(sn) {
        for (const channel of this.channels.values()) {
            const member = channel.members.get(sn);
            if (member !== undefined) return { channel, member };
        }
        return null;
    }

    isRegistered(sn) {
        return this.registrationOf(sn) !== null;
    }

    addMember(channel, member) {
        channel.members.set(member.sn, member);
    }

    // a member beyond the room waits in line
    waitForSpace(channel, member) {
        member.state = PvpTopic.MEMBER_STATE.WAITING_EMPTY_SPACE;
        channel.waitingPlayers.push(member);
    }

    nextWaiting(channel) {
        return channel.waitingPlayers.shift();
    }

    joinPlay(member, slot, teamId) {
        member.slot = slot;
        member.teamId = teamId;
        member.state = PvpTopic.MEMBER_STATE.WAITING_HOST;
    }

    memberReady(member) {
        member.state = PvpTopic.MEMBER_STATE.READY;
    }

    removeMember(channel, member) {
        channel.members.delete(member.sn);
        channel.waitingPlayers = channel.waitingPlayers.filter((waiting) => waiting !== member);
    }

    launch(channel, ds, portIndex) {
        channel.state = PvpTopic.CHANNEL_STATE.LAUNCHING;
        channel.ds = ds;
        channel.portIndex = portIndex;
    }

    keepGame(channel, game) {
        channel.game = game;
    }

    launched(channel, gameInfo) {
        channel.gameInfo = gameInfo;
        channel.state = PvpTopic.CHANNEL_STATE.LAUNCHED;
    }

    // back to the initial channel state after the game closes (members are dropped by the caller first)
    resetChannel(channel) {
        Object.assign(channel, PvpTopic._initialChannel(channel.pvpMode, channel.channelId));
    }

    // lowest port index not used by a running srcds (battle port = base + index)
    freePortIndex() {
        const used = new Set([...this.channels.values()].map((channel) => channel.portIndex).filter((index) => index !== null));
        let index = 0;
        while (used.has(index)) index += 1;
        return index;
    }
}
