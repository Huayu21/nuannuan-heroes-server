import { Tag } from "./Tag.js";

// (the rewards of the on-time event of the running on-time period: one per level, each at its event's levelUpPeriod, OnTimeEvents config)
export class OnTimeRewards extends Tag {
    static GUID = "455E9F3B64203933BE18E86006CC31F5";
    static PRESENT = 1;
    static FIRST_LEVEL = 1;
    static ONCE = 1;
    static NOT_EXPIRED = 0;

    /**
     * @param {number} tag the packet's wire code @param {number} eventId the on-time period's db3_id
     * @param {{ rewards_max: number, level_up_period_seconds: number, reward: { kind: number, item_key: string, count: number } }} config the event's
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, eventId, config) {
        const levels = Array.from({ length: config.rewards_max }, (_, index) => this.FIRST_LEVEL + index);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(levels.length + 1),
            ...levels.flatMap(level => [
                this._u8(this.PRESENT),
                this._u32(level),
                this._u8(config.reward.kind),
                this._str(config.reward.item_key),
                this._u32(config.reward.count),
                this._u32(this.ONCE),
                this._u32(config.level_up_period_seconds),
                this._u8(this.NOT_EXPIRED),
            ]),
            this._u32(eventId),
        ]));
    }
}
