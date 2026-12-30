// one boot-language row of db3 GuildMissionInfo: a guild mission's goal and the GP its completion gives
export class GuildMissionTable {
    /** @type {number} */ mission_id;
    /** @type {string} */ goal;
    /** @type {number} */ goal_count;
    /** @type {number} */ reward_gp;
    /** @type {string} */ reward_item_class;
    /** @type {number} */ reward_item_count;
}
