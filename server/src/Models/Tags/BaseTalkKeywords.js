import { Tag } from "./Tag.js";
/** @import { TalkTopicTable } from "../../Repos/Db3/Tables/TalkTopicTable.js" */

// (the talk keywords every char has, no partner keywords)
export class BaseTalkKeywords extends Tag {
    static GUID = "A6AE5B93B3BC316581B5EC41A9A67DE9";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static EMPTY_LIST = 1;

    /** @param {number} tag the packet's wire code @param {TalkTopicTable[]} topics @returns {Buffer} the frame bytes */
    static serial(tag, topics) {
        const base = topics.filter(topic => topic.is_base_talk).toSorted((a, b) => a.talk_topic_id - b.talk_topic_id);
        return this._frame(tag, Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._cp(base.length + 1),
            ...base.map(topic => this._u32(topic.talk_topic_id)),
            this._cp(this.EMPTY_LIST),
        ]));
    }
}
