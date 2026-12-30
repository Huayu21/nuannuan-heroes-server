import { BattleCompletedEv } from "../Evs/BattleCompletedEv.js";
import { ItemBoughtEv } from "../Evs/ItemBoughtEv.js";
import { TodayMissionClaimedEv } from "../Evs/TodayMissionClaimedEv.js";
import { HotSpringBathedEv } from "../Evs/HotSpringBathedEv.js";
import { MallProductTakenEv } from "../Evs/MallProductTakenEv.js";
import { BattlePassBattleActivity } from "../../../Models/Activity/Battle/BattlePassBattleActivity.js";
import { BattlePassMissions } from "../../../Models/Activity/BattlePassMissions.js";
import { BattlePassLines } from "../../../Models/Activity/BattlePassLines.js";
import { TagManager } from "../../../Models/TagManager.js";
import { tableCharId } from "../../../Models/Char/Ids.js";
import { ActivityPeriodHandler } from "../../../Handlers/ActivityPeriodHandler.js";
import { EventHandler } from "../../../Handlers/EventHandler.js";
import { PartyHandler } from "../../../Handlers/PartyHandler.js";

/*
 * The battle pass's part of the events of a tick, while a battle pass period runs at the event's occurredAt: the account's missions whose
 * goal the event reaches take its progress (BattlePassMissions: event_battle_pass.stats and the clear_mission histories) — a won battle
 * the ClearQuestgroup goals whose quest group holds the quest, a buy the BuyItem goals of the class, a today mission claim the
 * ClearTodayMission goals, a hot spring bath the takehotspring goals; a mall product that is a line's OpenProductID opens the line (an
 * open_line history). Every account of the tick is read first and written in one transaction; after the commit the chars online get the
 * battle pass (1604).
 */
export class BattlePassSystem {
    static ONE = 1;

    constructor({ logger, runtime, db, userRepo, eventRepo, db3Repo, worldTopic }) {
        this._logger = logger;
        this._runtime = runtime;
        this._db = db;
        this._userRepo = userRepo;
        this._eventRepo = eventRepo;
        this._db3Repo = db3Repo;
        this._worldTopic = worldTopic;
        // the goal kinds no event reaches, logged once each
        this._loggedGoalKinds = new Set();
    }

    /** @param {object[]} evs every event of the tick */
    async runAsync(evs) {
        const handled = evs.filter(ev => ev instanceof BattleCompletedEv || ev instanceof ItemBoughtEv || ev instanceof TodayMissionClaimedEv
            || ev instanceof HotSpringBathedEv || ev instanceof MallProductTakenEv);
        if (handled.length === 0) return;
        const pushed = new Map();
        try {
            const periodDeps = { logger: this._logger, eventRepo: this._eventRepo };
            const questGroups = await this._db3Repo.selectQuestGroupComponentsAsync();
            const passLines = await this._db3Repo.selectBattlePassLinesAsync();
            // user id -> { charId, period, missions, openedLines } of the accounts the tick reaches
            const accounts = new Map();
            for (const ev of handled) {
                const period = await ActivityPeriodHandler.runningPeriodAsync(periodDeps, BattlePassBattleActivity.KEY, ev.occurredAt);
                if (period === null) continue;
                const charId = tableCharId(ev.charId);
                const userChar = await this._userRepo.selectUserCharAsync(charId);
                if (userChar === null) continue;
                if (!accounts.has(userChar.user_id)) accounts.set(userChar.user_id, await this._accountAsync(ev.charId, charId, userChar.user_id, period));
                const account = accounts.get(userChar.user_id);
                if (account.period.period_id !== period.period_id) continue;
                const at = { charId, now: ev.occurredAt };
                const changed = ev instanceof MallProductTakenEv ? this._openLine(account, passLines, ev, at) : account.missions.add(this._goalOf(ev, questGroups), this._countOf(ev), at);
                if (changed.length > 0) pushed.set(ev.charId, account.period);
            }
            const passIds = new Set([...accounts.values()].map(account => account.period.db3_id));
            this._logUnreachedGoalKinds((await this._db3Repo.selectBattlePassGoalsAsync()).filter(goal => passIds.has(goal.pass_id)));
            const stats = [...accounts.values()].flatMap(account => account.missions.changedStats());
            const histories = [...accounts.values()].flatMap(account => [...account.missions.newClears(), ...account.openedLines]);
            if (stats.length === 0 && histories.length === 0) return;
            const trans = await this._db.beginAsync();
            try {
                if (stats.length > 0) await this._eventRepo.upsertBattlePassStatsAsync(trans, stats);
                if (histories.length > 0) await this._eventRepo.insertBattlePassHistoriesAsync(trans, histories);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`guessed: battle pass progress of ${accounts.size} account(s): ${stats.length} mission row(s), ${histories.length} history row(s) written`);
        } catch (error) {
            this._logger.logError(`the battle pass system: ${handled.length} event(s) dropped`, error);
            return;
        }
        await this._pushBattlePassesAsync(pushed);
    }

    async _accountAsync(topicCharId, charId, userId, period) {
        return {
            charId: topicCharId, period,
            missions: await EventHandler.battlePassMissionsAsync({ eventRepo: this._eventRepo, db3Repo: this._db3Repo }, charId, userId, period),
            histories: await this._eventRepo.selectBattlePassHistoriesAsync(charId, period.db3_id),
            userId, openedLines: [],
        };
    }

    // the goal predicate of an event
    _goalOf(ev, questGroups) {
        const { GOAL } = BattlePassMissions;
        if (ev instanceof BattleCompletedEv) {
            const groups = new Set(questGroups.filter(row => row.quest_key === ev.questKey).map(row => row.quest_group));
            return goal => goal.kind === GOAL.CLEAR_QUEST_GROUP && groups.has(goal.target);
        }
        if (ev instanceof ItemBoughtEv) return goal => goal.kind === GOAL.BUY_ITEM && goal.target === ev.itemClass;
        if (ev instanceof TodayMissionClaimedEv) return goal => goal.kind === GOAL.CLEAR_TODAY_MISSION;
        return goal => goal.kind === GOAL.TAKE_HOT_SPRING;
    }

    _countOf(ev) {
        return ev instanceof ItemBoughtEv ? ev.count : BattlePassSystem.ONE;
    }

    // the pass line whose OpenProductID is the taken product, opened when the account has not opened it; [] = nothing opened
    _openLine(account, passLines, ev, { charId, now }) {
        const line = passLines.find(row => row.pass_id === account.period.db3_id && row.open_product_id === ev.itemClass);
        if (line === undefined) return [];
        const opened = BattlePassLines.openedLineIdsOf([...account.histories, ...account.openedLines]);
        if (opened.has(line.line_id)) {
            this._logger.log(`unchecked: battle pass ${account.period.db3_id} line ${line.line_id} is already open for account ${account.userId}, ${ev.itemClass} opens nothing`);
            return [];
        }
        this._logger.log(`unchecked: battle pass ${account.period.db3_id} line ${line.line_id} opened for account ${account.userId} by taking ${ev.itemClass} out of the mall storage`);
        account.openedLines.push({
            user_id: account.userId, char_id: charId, db3_id: account.period.db3_id, action: BattlePassLines.OPEN_LINE, target_id: line.line_id,
            amount: BattlePassSystem.ONE, occurred_at: BigInt(now),
        });
        return [line.line_id];
    }

    // every goal kind of the running passes that no event of this system reaches (PlayTimeMinute is the minute system's), logged once
    _logUnreachedGoalKinds(goals) {
        const { GOAL } = BattlePassMissions;
        const reached = new Set([GOAL.CLEAR_QUEST_GROUP, GOAL.BUY_ITEM, GOAL.CLEAR_TODAY_MISSION, GOAL.TAKE_HOT_SPRING, GOAL.PLAY_TIME_MINUTE]);
        for (const goal of goals) {
            const { kind } = BattlePassMissions.goalOf(goal.goal);
            if (reached.has(kind) || this._loggedGoalKinds.has(kind)) continue;
            this._loggedGoalKinds.add(kind);
            this._logger.log(`unchecked: battle pass goal ${kind} (mission ${goal.mission_id} of pass ${goal.pass_id}) has no event that reaches it, it never progresses`);
        }
    }

    // the battle pass (1604) of every char online among the triggering chars, as it stands after the write
    async _pushBattlePassesAsync(periodOfChar) {
        const BattlePass = TagManager.BattlePass;
        const snOf = this._worldTopic.onlineSnsOf([...periodOfChar.keys()]);
        for (const [charId, period] of periodOfChar) {
            if (!snOf.has(charId)) continue;
            try {
                const pass = await PartyHandler.battlePassAsync({ logger: this._logger, eventRepo: this._eventRepo, db3Repo: this._db3Repo }, tableCharId(charId), period, this._runtime.nowUnixMs());
                this._worldTopic.pushWorld(snOf.get(charId), [BattlePass.serialize(pass)], String(TagManager.tagOf(BattlePass)));
            } catch (error) {
                this._logger.logError(`the battle pass system: battle pass push of char ${charId} failed`, error);
            }
        }
    }
}
