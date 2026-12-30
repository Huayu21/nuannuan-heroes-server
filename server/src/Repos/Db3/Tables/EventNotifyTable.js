// one boot-nation row of db3 EventNotifyV2Info: an event notice, its hit mark and dates
export class EventNotifyTable {
    /** @type {number} */ event_id;
    /** @type {boolean} */ is_hit_mark;
    /** @type {bigint} unix ms */ date_from;
    /** @type {bigint | null} unix ms, null = open-ended */ date_end;
    /** @type {boolean} */ is_continuous_display;
}
