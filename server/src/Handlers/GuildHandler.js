import { characterIdHex } from "../Models/Char/Ids.js";
import { GuildFarm } from "../Models/Guild/GuildFarm.js";
import { GuildMemberView } from "../Models/Guild/GuildMemberView.js";
import { TagManager } from "../Models/TagManager.js";
import { CharacterRows } from "../Models/Char/CharacterRows.js";
import { GainedItems } from "../Models/Item/GainedItems.js";
import { GuildDailyItems } from "../Models/Guild/GuildDailyItems.js";
import { GuildAttendance } from "../Models/Guild/GuildAttendance.js";
import { Activity } from "../Models/Activity/Activity.js";
import { ItemRows } from "../Models/Item/ItemRows.js";
import { ItemHandler } from "./ItemHandler.js";
/** @import { CharRepo } from "../Repos/Char/CharRepo.js" */
/** @import { WorldTopic } from "../Topics/World/WorldTopic.js" */
/** @import { ItemRepo } from "../Repos/Item/ItemRepo.js" */
/** @import { Db3Repo } from "../Repos/Db3/Db3Repo.js" */
/** @import { Trans } from "../Repos/Db/Db.js" */
/** @import { ActivityRepo } from "../Repos/Activity/ActivityRepo.js" */

export class GuildHandler {
    static NO_GUILD_DAILY_FRAMES = Object.freeze({ notices: [], informs: [], itemRows: null });

    /**
     * the char's daily guild items (GuildDailyItems): each daily-item skill's item topped up to its rank's arg and the guild
     * mission's medals, planned on the item add path. Not limited to once a day yet: no state records the last grant.
     * @param {{ charRepo: CharRepo, itemRepo: ItemRepo, db3Repo: Db3Repo }} repos @param {bigint} charId @param {boolean} hasGuild @param {number} nowMs
     * @returns {Promise<null | { refusal: string } | { refusal: null, topUps: { itemClass: string, given: number, held: number }[], writeAsync: (trans: Trans) => Promise<object[]> }>}
     *   null = none (off, or no guild)
     */
    static async planGuildDailyItemsAsync({ charRepo, itemRepo, db3Repo }, charId, hasGuild, nowMs) {
        if (!GuildDailyItems.isGrantedFor(hasGuild)) return null;
        const char = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        const held = ItemRows.fromRows(await itemRepo.selectHeldItemsAsync(charId));
        const heldOf = itemClass => held.filter(item => item.val.item_class_key === itemClass).reduce((sum, item) => sum + item.val.quantity, 0);
        const topUps = GuildDailyItems.topUpsOf(await db3Repo.selectGuildDailySkillRanksAsync(), heldOf);
        const grants = GainedItems.grantsOf([
            ...topUps.filter(topUp => topUp.given > 0).map(topUp => GainedItems.plain({ itemClass: topUp.itemClass, quantity: topUp.given, isBound: GuildDailyItems.ITEMS_BOUND })),
            ...Array.from({ length: GuildDailyItems.MEDAL_INFORMS }, () => GainedItems.plain({ itemClass: GuildDailyItems.MEDAL_ITEM_CLASS, quantity: GuildDailyItems.MEDAL_QUANTITY, isBound: GuildDailyItems.ITEMS_BOUND })),
        ], await db3Repo.selectItemClassesAsync(), await db3Repo.selectEquipItemsAsync());
        const added = await ItemHandler.addCharItemsAsync(itemRepo, { charId, classId: char.class_id, now: BigInt(nowMs), heldAfter: null }, grants);
        if (added.refusal !== null) return { refusal: added.refusal };
        return { refusal: null, topUps, writeAsync: trans => added.writeAsync(trans) };
    }

    /**
     * the daily guild items' frames: a 1055 notice per daily item, a 535 inform per medal grant, the 1065 of the written rows
     * @param {Db3Repo} db3Repo @param {{ itemClass: string, given: number, held: number }[]} topUps @param {object[]} addedRows @param {string} nowTicks
     * @returns {Promise<{ notices: Buffer[], informs: Buffer[], itemRows: Buffer }>}
     */
    static async guildDailyFramesAsync(db3Repo, topUps, addedRows, nowTicks) {
        const T = TagManager;
        return {
            notices: topUps.map(topUp => {
                const [key, args] = GuildDailyItems.noticeOf(topUp);
                return T.SystemMessage.serialize(key, args, T.SystemMessage.CHAT_KIND);
            }),
            informs: Array.from({ length: GuildDailyItems.MEDAL_INFORMS }, () => T.MessengerInform.serialize(GuildDailyItems.INFORM_KEY, GuildDailyItems.INFORM_MESSAGE, GuildDailyItems.medalInformArgs())),
            itemRows: T.UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(db3Repo, addedRows), nowTicks, []),
        };
    }

    /**
     * the member's guild attendance (GuildAttendance) while its activity_day count is 0: its RewardGP added to the member's guild
     * mission contribution and to the guild's GP (capped at MaxGuildPoint), the attendance counted
     * @param {{ charRepo: CharRepo, activityRepo: ActivityRepo, db3Repo: Db3Repo }} repos @param {bigint} charId @param {bigint} guildId
     * @returns {Promise<null | { rewardGp: bigint, writeAsync: (trans: Trans) => Promise<void> }>} null = the attendance GP given already
     */
    static async planGuildAttendanceAsync({ charRepo, activityRepo, db3Repo }, charId, guildId) {
        if (!GuildAttendance.isDue(await activityRepo.selectCharCountsAsync(Activity.DAY, charId))) return null;
        const rewardGp = GuildAttendance.rewardGpOf(await db3Repo.selectGuildMissionsAsync());
        const maxGuildPoint = BigInt((await db3Repo.selectGuildGeneralAsync()).max_guild_point);
        return {
            rewardGp,
            writeAsync: async trans => {
                await charRepo.updateGuildMemberMissionContributionAsync(trans, charId, rewardGp);
                await charRepo.updateGuildGpAsync(trans, guildId, rewardGp, maxGuildPoint);
                await activityRepo.upsertCharGuildAttendanceGpAsync(trans, Activity.DAY, charId, Number(rewardGp));
            },
        };
    }

    static IS_ONLINE = true;
    static IS_OFFLINE = false;
    static IS_IN_HOUSE = true;
    static IS_OUT_OF_HOUSE = false;
    static ONLINE_NOW_DAYS = 0;

    /** @param {WorldTopic} worldTopic @param {bigint} charId @returns {string | null} the char's world leg, null = offline */
    static onlineSnOf(worldTopic, charId) {
        return worldTopic.onlineSnOfChar(characterIdHex(charId));
    }

    /** @param {WorldTopic} worldTopic @param {bigint} charId @returns {boolean} */
    static isInHouse(worldTopic, charId) {
        const sn = GuildHandler.onlineSnOf(worldTopic, charId);
        return sn !== null && worldTopic.session(sn).guildHouseVisit !== null;
    }

    /** the members of a guild with who is online now @param {{ charRepo: CharRepo, worldTopic: WorldTopic }} deps @param {bigint} guildId @param {number} nowMs */
    static async memberViewsAsync({ charRepo, worldTopic }, guildId, nowMs) {
        const members = await charRepo.selectGuildMembersAsync(guildId);
        return members.map(member => {
            const isOnline = GuildHandler.onlineSnOf(worldTopic, member.char_id) !== null;
            const daysSinceLastOnline = isOnline ? GuildHandler.ONLINE_NOW_DAYS : GuildMemberView.daysSinceLastOnline(member.last_logout_at, nowMs);
            return GuildMemberView.of(member, { isOnline, isInHouse: GuildHandler.isInHouse(worldTopic, member.char_id), daysSinceLastOnline });
        });
    }

    /**
     * a member's state changed (online, offline, in or out of the house): every other online member gets its name, then its
     * record; with isOwnRecordSent the member itself gets its record first; with isOnlineNoticeSent the others also see the
     * online / offline notice
     * @param {{ charRepo: CharRepo, worldTopic: WorldTopic }} deps @param {bigint} charId
     * @param {{ isOnline: boolean, isInHouse: boolean, isOwnRecordSent: boolean, isOnlineNoticeSent: boolean }} state
     * @returns {Promise<number>} the other members told
     */
    static async pushMemberStateAsync({ charRepo, worldTopic }, charId, { isOnline, isInHouse, isOwnRecordSent, isOnlineNoticeSent }) {
        const Ping = TagManager.GuildMemberPing;
        const Update = TagManager.GuildMemberUpdate;
        const guild = await charRepo.selectGuildOfCharAsync(charId);
        if (guild === null) return 0;
        const members = await charRepo.selectGuildMembersAsync(guild.id);
        const member = members.find(row => BigInt(row.char_id) === charId);
        if (member === undefined) return 0;
        const view = GuildMemberView.of(member, { isOnline, isInHouse, daysSinceLastOnline: GuildHandler.ONLINE_NOW_DAYS });
        const ping = Ping.serialize(member.char_name, isOnline);
        const update = Update.serialize([view]);
        const ownSn = GuildHandler.onlineSnOf(worldTopic, charId);
        if (isOwnRecordSent && ownSn !== null) worldTopic.pushWorld(ownSn, [update], String(TagManager.tagOf(Update)));
        return worldTopic.pushGuildMembersOnlineExcept(guild.id, characterIdHex(charId), () => [
            ...(isOnlineNoticeSent ? [{ frames: [ping], label: String(TagManager.tagOf(Ping)) }] : []),
            { frames: [update], label: String(TagManager.tagOf(Update)) },
        ]);
    }

    /**
     * a guild member's guild, at world enter and at the join: the guild result, the snapshot lists, the enter ack, the house upgrade
     * state, the guild state, the members, the state entries, the snapshot values, the info, the house objects and their states,
     * the history, the farm plots, then the member's own record
     * @param {WorldTopic} worldTopic @param {string} sn
     * @param {{ guild: object, members: object[], houseObjects: object[], histories: object[], farmPlots: object[], charId: bigint, nowMs: number }} snapshot members = memberViewsAsync
     */
    static pushGuildSnapshot(worldTopic, sn, { guild, members, houseObjects, histories, farmPlots, charId, nowMs }) {
        const NoGuildResult = TagManager.NoGuildResult;
        const NoGuildSnapshotListA = TagManager.NoGuildSnapshotListA;
        const GuildEnterAck = TagManager.GuildEnterAck;
        const GuildHouseUpgradeState = TagManager.GuildHouseUpgradeState;
        const GuildState = TagManager.GuildState;
        const GuildRoster = TagManager.GuildRoster;
        const NoGuildSnapshotListB = TagManager.NoGuildSnapshotListB;
        const NoGuildSnapshotListC = TagManager.NoGuildSnapshotListC;
        const NoGuildStateEntries = TagManager.NoGuildStateEntries;
        const GuildSnapshotValueA = TagManager.GuildSnapshotValueA;
        const GuildSnapshotValueB = TagManager.GuildSnapshotValueB;
        const GuildInfo = TagManager.GuildInfo;
        const GuildHouseObjects = TagManager.GuildHouseObjects;
        const NoGuildHouseObjectStates = TagManager.NoGuildHouseObjectStates;
        const GuildHistory = TagManager.GuildHistory;
        const GuildFarmPlots = TagManager.GuildFarmPlots;
        const GuildMemberUpdate = TagManager.GuildMemberUpdate;
        const master = members[0];
        const own = members.filter(member => BigInt(member.char_id) === charId);

        worldTopic.pushWorld(sn, [NoGuildResult.serialOfGuild(TagManager.tagOf(NoGuildResult), guild.id)], String(TagManager.tagOf(NoGuildResult)));
        worldTopic.pushWorld(sn, [NoGuildSnapshotListA.serialize()], String(TagManager.tagOf(NoGuildSnapshotListA)));
        worldTopic.pushWorld(sn, [GuildEnterAck.serialize()], String(TagManager.tagOf(GuildEnterAck)));
        worldTopic.pushWorld(sn, [GuildHouseUpgradeState.serialize()], String(TagManager.tagOf(GuildHouseUpgradeState)));
        worldTopic.pushWorld(sn, [GuildState.serialize(guild, master, members.length, own[0].member_rank)], String(TagManager.tagOf(GuildState)));
        worldTopic.pushWorld(sn, [GuildRoster.serialize(members)], String(TagManager.tagOf(GuildRoster)));
        worldTopic.pushWorld(sn, [NoGuildSnapshotListB.serialize()], String(TagManager.tagOf(NoGuildSnapshotListB)));
        worldTopic.pushWorld(sn, [NoGuildSnapshotListC.serialize()], String(TagManager.tagOf(NoGuildSnapshotListC)));
        worldTopic.pushWorld(sn, [NoGuildStateEntries.serialize()], String(TagManager.tagOf(NoGuildStateEntries)));
        worldTopic.pushWorld(sn, [GuildSnapshotValueA.serialize(BigInt(guild.guild_gp))], String(TagManager.tagOf(GuildSnapshotValueA)));
        worldTopic.pushWorld(sn, [TagManager.GuildSnapshotEntries.serialize(TagManager.GuildSnapshotEntries.NO_ENTRIES)], String(TagManager.tagOf(TagManager.GuildSnapshotEntries)));
        worldTopic.pushWorld(sn, [GuildSnapshotValueB.serialize(GuildState.UNKNOWN_ID)], String(TagManager.tagOf(GuildSnapshotValueB)));
        worldTopic.pushWorld(sn, [GuildInfo.serialize(guild)], String(TagManager.tagOf(GuildInfo)));
        worldTopic.pushWorld(sn, [GuildHouseObjects.serialize(houseObjects)], String(TagManager.tagOf(GuildHouseObjects)));
        worldTopic.pushWorld(sn, [NoGuildHouseObjectStates.serialize()], String(TagManager.tagOf(NoGuildHouseObjectStates)));
        worldTopic.pushWorld(sn, [GuildHistory.serialize(histories)], String(TagManager.tagOf(GuildHistory)));
        worldTopic.pushWorld(sn, [GuildFarmPlots.serialize(farmPlots.map(plot => GuildFarm.shown(plot, nowMs)))], String(TagManager.tagOf(GuildFarmPlots)));
        worldTopic.pushWorld(sn, [GuildMemberUpdate.serialize(own)], String(TagManager.tagOf(GuildMemberUpdate)));
    }
}
