/*
 * The event schemas: one schema per event (event_<event>), what the players did in it. The GM API empties every table of one
 * (DELETE events/vending | feeding | battle_pass | attendance_race); the activity periods (cfg_activity_periods) are never touched.
 */
export class EventSchema {
    static VENDING = "event_vending";
    static FEEDING = "event_feeding";
    static BATTLE_PASS = "event_battle_pass";
    static ATTENDANCE_RACE = "event_attendance_race";
    static ALL = Object.freeze([EventSchema.VENDING, EventSchema.FEEDING, EventSchema.BATTLE_PASS, EventSchema.ATTENDANCE_RACE]);
}
