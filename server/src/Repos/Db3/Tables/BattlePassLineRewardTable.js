// a BattlePassV2LineLevelRewardInfo row: the reward of one level of a pass's line
export class BattlePassLineRewardTable {
    /** @type {number} */ pass_id;
    /** @type {number} */ line_id;
    /** @type {number} */ level;
    /** @type {string} */ reward_item_key; // the item class with optional [NAME:value] attributes, as db3 writes it
    /** @type {number} */ reward_count;
}
