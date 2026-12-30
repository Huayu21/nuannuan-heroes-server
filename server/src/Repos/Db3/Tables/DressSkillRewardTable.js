// the first boot-language DressSkillRewardInfo row of a dress skill
export class DressSkillRewardTable {
    /** @type {number} */ dress_skill_id;
    /** @type {string} */ reward_type; // ADD_APPEARANCE_SLOT, ADD_COLOR_EXTENSION, AMPLE, AVATAR_STAT, CLONE_BOX, EMOTION, OBJECT_FATIGUE, PATTERN, TITLE
    /** @type {string} */ reward; // "<command> <args>", e.g. "give_item emo_model", "add_appearance_slot 1"
    /** @type {string} */ message_key;
}
