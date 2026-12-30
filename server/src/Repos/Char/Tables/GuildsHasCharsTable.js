// one row of guilds_has_chars: a char's membership of a guild
export class GuildsHasCharsTable {
    /** @type {bigint} */ char_id;
    /** @type {bigint} */ guild_id;
    /** @type {number} */ member_rank;
    /** @type {string} */ member_title;
    /** @type {bigint} */ guild_mission_contribution;
    /** @type {bigint} */ farm_water_contribution;
    /** @type {bigint} */ fund_donation;
}
