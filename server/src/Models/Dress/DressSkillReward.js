import { DyeColorSlots } from "../Tags/DyeColorSlots.js";
/** @import { DressSkillRewardTable } from "../../Repos/Db3/Tables/DressSkillRewardTable.js" */
/** @import { DressSkillAssignTable } from "../../Repos/Db3/Tables/DressSkillAssignTable.js" */

// a dress skill assigned to a char: what its db3 DressSkillRewardInfo reward does, what the assignment costs (DressSkillAssignInfo)
// and the answers of the grant ask in order
export class DressSkillReward {
    static REWARD_TYPE = Object.freeze({
        ADD_APPEARANCE_SLOT: "ADD_APPEARANCE_SLOT",
        ADD_COLOR_EXTENSION: "ADD_COLOR_EXTENSION",
        AMPLE: "AMPLE",
        AVATAR_STAT: "AVATAR_STAT",
        OBJECT_FATIGUE: "OBJECT_FATIGUE",
    });
    static COMMAND = Object.freeze({
        GIVE_ITEM: "give_item",
        ADD_OBJECT_FATIGUE: "add_object_fatigue",
        ADD_APPEARANCE_SLOT: "add_appearance_slot",
        ADD_COLOR_EXTENSION: "add_color_extension_count",
    });
    static ANSWER = Object.freeze({
        SLOT_TABLE: "slot table",
        COLOR_SLOTS: "colour slots",
        TOAST: "toast",
        DRESS_SKILLS: "dress skills",
        ITEMS: "items",
        STATS: "stats",
        SYNTHESIS: "synthesis",
        QUICK_SLOTS: "quick slots",
    });
    // the item whose quantity is the char's object fatigue maximum (the item row the answer carries)
    static OBJECT_FATIGUE_ITEM_CLASS = "fatigue_object_point_max";
    static REWARD_ITEM_IS_BOUND = false;

    /** "give_item emo_model" -> { command: "give_item", args: ["emo_model"] } @param {string} reward @returns {{ command: string, args: string[] }} */
    static commandOf(reward) {
        const [command, ...args] = reward.trim().split(/\s+/);
        return { command, args };
    }

    /** the item grant of a reward, null = none @param {DressSkillRewardTable} reward @returns {{ itemClass: string, quantity: number } | null} */
    static itemGrantOf(reward) {
        const { command, args } = this.commandOf(reward.reward);
        if (command === this.COMMAND.GIVE_ITEM) return { itemClass: args[0], quantity: 1 };
        if (command === this.COMMAND.ADD_OBJECT_FATIGUE) return { itemClass: this.OBJECT_FATIGUE_ITEM_CLASS, quantity: Number(args[0]) };
        return null;
    }

    /** the slots an appearance-slot reward adds, 0 for any other @param {DressSkillRewardTable} reward @returns {number} */
    static appearanceSlotsOf(reward) {
        const { command, args } = this.commandOf(reward.reward);
        return command === this.COMMAND.ADD_APPEARANCE_SLOT ? Number(args[0]) : 0;
    }

    /**
     * the answers in order: appearance slot = the slot table before the toast; colour extension = the colour slots before it; ample =
     * the dress skills alone; avatar stat = the stats, synthesis and quick slots after the dress skills; an item grant = the items
     * after the dress skills when the asking char gets them
     * @param {DressSkillRewardTable} reward @param {boolean} isTargetAsker
     * @returns {string[]} ANSWER values
     */
    static answerPlan(reward, isTargetAsker) {
        const { ANSWER, REWARD_TYPE } = this;
        if (reward.reward_type === REWARD_TYPE.AMPLE) return [ANSWER.DRESS_SKILLS];
        if (reward.reward_type === REWARD_TYPE.ADD_APPEARANCE_SLOT) return [ANSWER.SLOT_TABLE, ANSWER.TOAST, ANSWER.DRESS_SKILLS];
        if (reward.reward_type === REWARD_TYPE.ADD_COLOR_EXTENSION) return [ANSWER.COLOR_SLOTS, ANSWER.TOAST, ANSWER.DRESS_SKILLS];
        if (reward.reward_type === REWARD_TYPE.AVATAR_STAT) return [ANSWER.TOAST, ANSWER.DRESS_SKILLS, ANSWER.STATS, ANSWER.SYNTHESIS, ANSWER.QUICK_SLOTS];
        if (this.itemGrantOf(reward) !== null) return [ANSWER.TOAST, ANSWER.DRESS_SKILLS, ...(isTargetAsker ? [ANSWER.ITEMS] : [])];
        throw new Error(`dress skill ${reward.dress_skill_id}: reward ${reward.reward_type} "${reward.reward}" has no known answers`);
    }

    /** the AP of the next assignee, null = no more assignees @param {DressSkillAssignTable} assign @param {number} assignees already assigned @returns {number | null} */
    static apCostOf(assign, assignees) {
        return assign.required_aps[assignees] ?? null;
    }

    /**
     * the usable dye-colour slots: the base plus every colour extension the account's chars were assigned
     * @param {DressSkillRewardTable[]} rewards @param {Map<number, bigint[]>} owners dress skill -> its assignees
     * @returns {number}
     */
    static colorSlotCountOf(rewards, owners) {
        return rewards
            .filter(reward => this.commandOf(reward.reward).command === this.COMMAND.ADD_COLOR_EXTENSION)
            .reduce((slots, reward) => slots + Number(this.commandOf(reward.reward).args[0]) * (owners.get(reward.dress_skill_id)?.length ?? 0), DyeColorSlots.COUNT);
    }
}
