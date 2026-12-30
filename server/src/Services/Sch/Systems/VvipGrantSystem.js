import { TagManager } from "../../../Models/TagManager.js";
import { characterIdHex } from "../../../Models/Char/Ids.js";
import { GainedItems } from "../../../Models/Item/GainedItems.js";
import { ItemRows } from "../../../Models/Item/ItemRows.js";
import { ItemHandler } from "../../../Handlers/ItemHandler.js";
import { ClassType } from "../../../Models/Char/ClassType.js";

/*
 * The HOME VVIP service grants, every minute: the online chars of at least MIN_CHAR_LEVEL whose account runs the VVIP status effect get the
 * day's grant once per daily reset (activity_day.char_vvip_grants remembers it), with the VVIP inner of the char's class (db3
 * selectVvipInnersAsync by ClassRestriction) when the char holds none; once per hour the fatigue potion topped up to its hourly max and one
 * revive when the char holds none. Every grant of the tick is read first, written in one transaction, and pushed to the
 * chars online after the commit (UpsertItems). On an error: rolled back, logged, tried again the next minute.
 */
export class VvipGrantSystem {
    static VVIP_STATUS_EFFECT_KEY = "account_homecafe_bonus_v2";
    static MIN_CHAR_LEVEL = 70;
    static REVIVE_ITEM_CLASS = "cash_revive_solo_homevip_kr";
    static FATIGUE_POTION_ITEM_CLASS = "recovery_special_fatigue_100";
    static LIFE_POTION_ITEM_CLASS = "life_potion_cash_lvl1_zhcn";
    static DAY_LIFE_POTION_COUNT = 20;
    static LIFE_POTION_IS_BOUND = false;
    static DAY_REVIVE_COUNT = 3;
    static DAY_FATIGUE_POTION_COUNT = 3;
    static HOURLY_FATIGUE_POTION_MAX = 3;
    static USED_UP_REVIVE_REFILL = 1;
    static REVIVE_IS_BOUND = true;
    static FATIGUE_POTION_IS_BOUND = false;
    static DAY_INNER_COUNT = 1;
    static INNER_IS_BOUND = false;
    static HOUR_MS = 3600000;
    static NO_USED_UP = Object.freeze([]);

    constructor({ logger, runtime, db, charRepo, itemRepo, db3Repo, activityRepo, worldTopic }) {
        this._logger = logger;
        this._runtime = runtime;
        this._db = db;
        this._charRepo = charRepo;
        this._itemRepo = itemRepo;
        this._db3Repo = db3Repo;
        this._activityRepo = activityRepo;
        this._worldTopic = worldTopic;
    }

    /** @param {number} now unix ms of the tick */
    async runAsync(now) {
        const planned = [];
        try {
            const candidates = await this._charRepo.selectLeveledCharsOfAccountStatusEffectAsync(VvipGrantSystem.VVIP_STATUS_EFFECT_KEY, VvipGrantSystem.MIN_CHAR_LEVEL, BigInt(now));
            const snOf = this._worldTopic.onlineSnsOf(candidates.map(char => characterIdHex(char.id)));
            const online = candidates.filter(char => snOf.has(characterIdHex(char.id)));
            if (online.length === 0) return;
            const grantRowOf = new Map((await this._activityRepo.selectCharVvipGrantsAsync(online.map(char => char.id))).map(row => [row.char_id, row]));
            for (const char of online) {
                const entry = await this._uncheckedPlanCharGrantAsync(char, grantRowOf.has(char.id) ? grantRowOf.get(char.id) : null, now);
                if (entry !== null) planned.push({ ...entry, sn: snOf.get(characterIdHex(char.id)) });
            }
            if (planned.length === 0) return;
            const trans = await this._db.beginAsync();
            try {
                for (const entry of planned) entry.rows = entry.added === null ? [] : await entry.added.writeAsync(trans);
                await this._activityRepo.upsertCharVvipGrantsAsync(trans, planned.map(entry => entry.grantRow));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
        } catch (error) {
            this._logger.logError(`vvip grant system: ${planned.length} char grant(s) dropped`, error);
            return;
        }
        const UpsertItems = TagManager.UpsertItems;
        for (const entry of planned) {
            if (entry.rows.length === 0) continue;
            this._logger.log(`unchecked: vvip grant pushed to char ${entry.charId} (${entry.label})`);
            this._worldTopic.pushWorld(entry.sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, entry.rows), this._runtime.nowDotNetTicksText(), VvipGrantSystem.NO_USED_UP)], String(TagManager.tagOf(UpsertItems)));
        }
    }

    // the char's grants of this minute, placed and not written; null = nothing to grant or no bag room (tried again the next minute)
    async _uncheckedPlanCharGrantAsync(char, grantRow, now) {
        const V = VvipGrantSystem;
        const classKey = Object.keys(ClassType).find(key => ClassType[key] === char.class_id);
        const inner = (await this._db3Repo.selectVvipInnersAsync()).find(row => row.class_restriction === classKey);
        const innerClasses = inner === undefined ? [] : [inner.item_class_key];
        const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(char.id, [V.REVIVE_ITEM_CLASS, V.FATIGUE_POTION_ITEM_CLASS, ...innerClasses]));
        const heldOf = itemClass => held.filter(item => item.val.item_class_key === itemClass).reduce((sum, item) => sum + item.val.quantity, 0);
        const heldRevives = heldOf(V.REVIVE_ITEM_CLASS);
        const heldFatiguePotions = heldOf(V.FATIGUE_POTION_ITEM_CLASS);
        const gains = [];
        let nextRow;
        if (grantRow === null) {
            this._logger.log(`rule: vvip day grant to char ${char.id}: ${V.REVIVE_ITEM_CLASS} x${V.DAY_REVIVE_COUNT}, ${V.FATIGUE_POTION_ITEM_CLASS} x${V.DAY_FATIGUE_POTION_COUNT}, ${V.LIFE_POTION_ITEM_CLASS} x${V.DAY_LIFE_POTION_COUNT}, the class's VVIP inner`);
            this._logger.log(`guessed: the vvip special life potion ${V.LIFE_POTION_ITEM_CLASS} (the class whose zh-TW name key exists) is given unbound; the grant's wire form is not known`);
            gains.push(GainedItems.plain({ itemClass: V.REVIVE_ITEM_CLASS, quantity: V.DAY_REVIVE_COUNT, isBound: V.REVIVE_IS_BOUND }));
            gains.push(GainedItems.plain({ itemClass: V.FATIGUE_POTION_ITEM_CLASS, quantity: V.DAY_FATIGUE_POTION_COUNT, isBound: V.FATIGUE_POTION_IS_BOUND }));
            gains.push(GainedItems.plain({ itemClass: V.LIFE_POTION_ITEM_CLASS, quantity: V.DAY_LIFE_POTION_COUNT, isBound: V.LIFE_POTION_IS_BOUND }));
            if (inner === undefined) {
                this._logger.log(`unchecked: vvip day grant of char ${char.id}: no VVIP inner restricted to class ${classKey}, none given`);
            } else if (held.some(item => item.val.item_class_key === inner.item_class_key)) {
                this._logger.log(`guessed: vvip day grant of char ${char.id}: the char holds ${inner.item_class_key} already, no second one`);
            } else {
                this._logger.log(`guessed: vvip day grant of char ${char.id}: the VVIP inner is ${inner.item_class_key} (not its _ver2_homevip_kr twin), x${V.DAY_INNER_COUNT}, unbound`);
                gains.push(GainedItems.plain({ itemClass: inner.item_class_key, quantity: V.DAY_INNER_COUNT, isBound: V.INNER_IS_BOUND }));
            }
            nextRow = { char_id: char.id, day_granted_at: BigInt(now), fatigue_topped_up_at: BigInt(now) };
        } else {
            // the hour of a unix ms = floor(ms / HOUR_MS)
            const isNewHour = Math.floor(Number(grantRow.fatigue_topped_up_at) / V.HOUR_MS) !== Math.floor(now / V.HOUR_MS);
            const fatigueTopUp = isNewHour ? Math.max(0, V.HOURLY_FATIGUE_POTION_MAX - heldFatiguePotions) : 0;
            const reviveRefill = isNewHour && heldRevives === 0 ? V.USED_UP_REVIVE_REFILL : 0;
            if (fatigueTopUp > 0) {
                this._logger.log(`rule: vvip hourly top-up of char ${char.id}: ${V.FATIGUE_POTION_ITEM_CLASS} ${heldFatiguePotions} held -> +${fatigueTopUp}`);
                gains.push(GainedItems.plain({ itemClass: V.FATIGUE_POTION_ITEM_CLASS, quantity: fatigueTopUp, isBound: V.FATIGUE_POTION_IS_BOUND }));
            }
            if (reviveRefill > 0) {
                this._logger.log(`guessed: vvip revive refill of char ${char.id} once an hour like the fatigue top-up: ${V.REVIVE_ITEM_CLASS} used up -> +${reviveRefill}`);
                gains.push(GainedItems.plain({ itemClass: V.REVIVE_ITEM_CLASS, quantity: reviveRefill, isBound: V.REVIVE_IS_BOUND }));
            }
            if (!isNewHour && gains.length === 0) return null;
            nextRow = { ...grantRow, fatigue_topped_up_at: isNewHour ? BigInt(now) : grantRow.fatigue_topped_up_at };
        }
        const label = gains.map(gain => `${gain.itemKey} x${gain.quantity}`).join(", ") || "hour marked, nothing to top up";
        if (gains.length === 0) {
            this._logger.log(`unchecked: vvip grant of char ${char.id}: ${label}`);
            return { charId: char.id, added: null, grantRow: nextRow, label };
        }
        const grants = GainedItems.grantsOf(gains, await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
        const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId: char.id, classId: char.class_id, now: BigInt(now), heldAfter: null }, grants);
        if (added.refusal !== null) {
            this._logger.log(`unchecked: vvip grant of char ${char.id} (${label}) refused (${added.refusal}), tried again the next minute`);
            return null;
        }
        this._logger.log(`unchecked: vvip grant of char ${char.id}: ${label}`);
        this._logger.log(`guessed: vvip ${V.FATIGUE_POTION_ITEM_CLASS} is given unbound`);
        return { charId: char.id, added, grantRow: nextRow, label };
    }
}
