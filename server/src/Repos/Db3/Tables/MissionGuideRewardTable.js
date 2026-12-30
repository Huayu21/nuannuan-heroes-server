// the first boot-language MissionGuideRewardInfo row of a mission guide stage: its reward item key as db3 writes it ([NAME:value] attributes kept)
export class MissionGuideRewardTable {
    /** @type {number} */ mission_guide_version;
    /** @type {number} */ group_id;
    /** @type {number} */ mission_id;
    /** @type {string} */ reward_item_key;
    /** @type {number} */ reward_count;
}
