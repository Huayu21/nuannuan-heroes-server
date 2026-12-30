/** @import { InteractionTable } from "../../Repos/Db3/Tables/InteractionTable.js" */
/** @import { InteractionEmotionTable } from "../../Repos/Db3/Tables/InteractionEmotionTable.js" */
/** @import { InteractionRewardTable } from "../../Repos/Db3/Tables/InteractionRewardTable.js" */
/** @import { CharsTable } from "../../Repos/Char/Tables/CharsTable.js" */

/*
 * The char's interaction mission (chars.interaction_*): accepted with its InteractionInfo limit and the accept answer's emotion,
 * claimable once its progress reaches MissionGoalCount; the reward row is InteractionRewardInfo[InteractionEmotionInfo[emotion]
 * .MissionType{InteractionInfo.MissionType}], and the char's emotion becomes the row's AfterEmotionID.
 */
export class InteractionReward {
    static MS_PER_MINUTE = 60_000;
    static REWARD_EFFECT_LEVEL = 1;
    static NOT_STARTED_PROGRESS = 0;
    // the emotion an accepted interaction gets (its pick is not known)
    static ACCEPTED_EMOTION_ID = 4;

    /**
     * the char's interaction state after an accept
     * @param {InteractionTable} interaction @param {number} emotionId @param {number} now unix ms
     * @returns {{ interaction_id: number, interaction_ends_at: bigint, interaction_emotion_id: number, interaction_progress: number }}
     */
    static accepted(interaction, emotionId, now) {
        // ends = now + MissionGoalLimitTime minutes
        const endsAt = BigInt(now + interaction.goal_limit_minutes * InteractionReward.MS_PER_MINUTE);
        return { interaction_id: interaction.interaction_id, interaction_ends_at: endsAt, interaction_emotion_id: emotionId, interaction_progress: InteractionReward.NOT_STARTED_PROGRESS };
    }

    /**
     * the reward of the char's finished interaction, null = no interaction running or its progress short of the goal
     * @param {CharsTable} char @param {InteractionTable[]} interactions @param {InteractionEmotionTable[]} emotions @param {InteractionRewardTable[]} rewards
     * @returns {InteractionRewardTable | null}
     */
    static rewardOf(char, interactions, emotions, rewards) {
        const interaction = interactions.find(row => row.interaction_id === char.interaction_id);
        if (interaction === undefined || (char.interaction_progress ?? 0) < interaction.goal_count) return null;
        const emotion = emotions.find(row => row.emotion_id === char.interaction_emotion_id);
        if (emotion === undefined) return null;
        const rewardId = emotion[`mission_type_${interaction.mission_type}`];
        return rewards.find(row => row.reward_id === rewardId) ?? null;
    }

    /** the char's interaction state after the claim: none running, the reward's emotion @param {InteractionRewardTable} reward */
    static claimed(reward) {
        return { interaction_id: null, interaction_ends_at: null, interaction_emotion_id: reward.after_emotion_id, interaction_progress: null };
    }
}
