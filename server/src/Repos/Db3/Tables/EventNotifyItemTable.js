// one db3 EventNotifyV2ItemInfo row of a boot-nation event: an event item slot, its limit and its event's dates
export class EventNotifyItemTable {
    /** @type {number} */ event_id;
    /** @type {number} */ event_item_id;
    /** @type {string} */ item_class_key;
    /** @type {number} */ limit_type;
    /** @type {number} */ limit_count;
    /** @type {number | null} ResetCountPeriodTime hours, null = no reset period */ reset_period_hours;
    /** @type {bigint} unix ms */ date_from;
    /** @type {bigint | null} unix ms, null = open-ended */ date_end;
}
