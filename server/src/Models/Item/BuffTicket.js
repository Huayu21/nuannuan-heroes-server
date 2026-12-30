// a buff ticket (a service ticket used with no target): the status effect its class grants, for its VALUE days; a second ticket while
// the effect runs extends it. The answer wave differs by ticket (WAVE)
export class BuffTicket {
    static WAVE = Object.freeze({ HOME_VIP: "HOME_VIP", HOME_VVIP: "HOME_VVIP", PLAIN: "PLAIN" });
    static DAY_MS = 86400000;
    // a status effect paused while another runs (paused key -> pausing key): the HOME VIP stops counting while the HOME VVIP runs and
    // goes on when the VVIP ends
    static PAUSED_BY = Object.freeze({ homecafe_bonus_v2: "account_homecafe_bonus_v2" });

    static TICKETS = Object.freeze({
        homecafe_bonus_day_gift: Object.freeze({ statusEffectKey: "homecafe_bonus_v2", effectLevel: 13, wave: BuffTicket.WAVE.HOME_VIP }),
        account_homecafe_bonus_day_gift: Object.freeze({ statusEffectKey: "account_homecafe_bonus_v2", effectLevel: 13, wave: BuffTicket.WAVE.HOME_VVIP }),
        cash_clear_count_bonus_gift: Object.freeze({ statusEffectKey: "cash_clear_count_bonus", effectLevel: 1, wave: BuffTicket.WAVE.PLAIN }),
        account_coreboost_plus_3: Object.freeze({ statusEffectKey: "account_coreboost_plus_3", effectLevel: 1, wave: BuffTicket.WAVE.PLAIN }),
    });

    /** @param {string} itemClass @returns {{ statusEffectKey: string, effectLevel: number, wave: string } | null} null = not a buff ticket */
    static of(itemClass) {
        return Object.hasOwn(BuffTicket.TICKETS, itemClass) ? BuffTicket.TICKETS[itemClass] : null;
    }

    /** the ticket's days: its VALUE attribute (stored_value), null = none or not a whole positive number @param {{ stored_value?: string }} val */
    static daysOf(val) {
        if (!Object.hasOwn(val, "stored_value")) return null;
        const days = Number(val.stored_value);
        return Number.isInteger(days) && days > 0 ? days : null;
    }

    /**
     * the effect's new end
     * @param {bigint} now unix ms @param {bigint | null} runningExpiresAt the running effect's end, null = not running @param {number} days
     * @param {bigint | null} pausingExpiresAt the end of the running effect that pauses this one, null = none (the new days start after it)
     * @returns {bigint} unix ms
     */
    static expiresAtOf(now, runningExpiresAt, days, pausingExpiresAt) {
        const from = [runningExpiresAt, pausingExpiresAt].reduce((latest, end) => (end !== null && end > latest ? end : latest), now);
        // end = max(now, the running end, the end of the effect pausing it) + days * DAY_MS
        return from + BigInt(days * BuffTicket.DAY_MS);
    }

    /** the key a status effect is paused by, null = none @param {string} statusEffectKey @returns {string | null} */
    static pausingKeyOf(statusEffectKey) {
        return Object.hasOwn(BuffTicket.PAUSED_BY, statusEffectKey) ? BuffTicket.PAUSED_BY[statusEffectKey] : null;
    }

    /** the key a status effect pauses, null = none @param {string} statusEffectKey @returns {string | null} */
    static pausedKeyOf(statusEffectKey) {
        const paused = Object.keys(BuffTicket.PAUSED_BY).find(key => BuffTicket.PAUSED_BY[key] === statusEffectKey);
        return paused === undefined ? null : paused;
    }
}
