// one member of a guild: its guilds_has_chars row with the char and its account's family name
export class GuildMemberTable {
    /** @type {bigint} */ char_id;
    /** @type {bigint} */ guild_id;
    /** @type {string} */ char_name;
    /** @type {string} */ family_name;
    /** @type {bigint | null} */ family_id;
    /** @type {number} */ char_level;
    /** @type {number} */ member_rank;
    /** @type {string} */ member_title;
    /** @type {bigint} */ guild_mission_contribution;
    /** @type {bigint} */ farm_water_contribution;
    /** @type {bigint} */ fund_donation;
    /** @type {bigint | null} */ last_logout_at;
}
