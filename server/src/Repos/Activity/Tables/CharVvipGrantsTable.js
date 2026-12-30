// one row of activity_day.char_vvip_grants: the VVIP service grants a char got since activity_day was last reset
export class CharVvipGrantsTable {
    /** @type {bigint} */ char_id;
    /** @type {bigint} unix ms the day's grant was given */ day_granted_at;
    /** @type {bigint} unix ms of the last hourly fatigue potion top-up */ fatigue_topped_up_at;
}
