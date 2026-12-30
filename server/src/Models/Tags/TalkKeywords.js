import { TimeUtil } from "../../Utils/TimeUtil.js";
import { Tag } from "./Tag.js";
/** @import { CharsHasTalkTopicGoalsTable } from "../../Repos/Char/Tables/CharsHasTalkTopicGoalsTable.js" */
/** @import { CharsHasTalkTopicsTable } from "../../Repos/Char/Tables/CharsHasTalkTopicsTable.js" */

// (the relationship keywords: the first list stays empty, the second holds the char's talk topics with their goals)
export class TalkKeywords extends Tag {
    static GUID = "EBEDC5720F1C3ED8AE933FCB5977A4ED";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static UNKNOWN_04 = 2;

    /** @param {number} tag the packet's wire code @param {CharsHasTalkTopicsTable[]} topics oldest first @param {CharsHasTalkTopicGoalsTable[]} goals by goal @returns {Buffer} the frame bytes */
    static serial(tag, topics, goals) {
        return this._frame(tag, Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._cp(this.EMPTY_LIST),
            this._cp(topics.length + 1),
            ...topics.flatMap(topic => {
                const topicGoals = goals.filter(goal => goal.talk_topic_id === topic.talk_topic_id);
                return [
                    this._u8(this.PRESENT),
                    this._u32(topic.talk_topic_id),
                    this._u32(this.UNKNOWN_04),
                    this._cp(topicGoals.length + 1),
                    ...topicGoals.flatMap(goal => [this._u32(goal.goal_id), this._u32(goal.goal_count >>> 0)]),
                    this._u64(BigInt(TimeUtil.dotNetTicksText(Number(topic.acquired_at)))),
                ];
            }),
        ]));
    }
}
