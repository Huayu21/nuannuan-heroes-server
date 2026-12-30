import { TimeUtil } from "../../Utils/TimeUtil.js";
import { Tag } from "./Tag.js";
/** @import { CfgActivityPeriodsTable } from "../../Repos/Event/Tables/CfgActivityPeriodsTable.js" */

// (an on-time event with its dates: a period of the on-time activity, its db3_id the event; the state of the account's online seconds today,
// OnTimeEvents.stateOf)
export class OnTimeEvent extends Tag {
    static GUID = "1D726E0DF64B328ABD0CD78FA3812F42";
    static PRESENT = 1;
    static NO_COUPON_SHOP_COMMAND = null;

    /**
     * @param {number} tag the packet's wire code @param {CfgActivityPeriodsTable} period
     * @param {{ accumulate_time: number, total_accumulate_time: number, current_level: number, split_count: number, reward_count: number,
     *   level_up_period: number, rewards_max: number, event_state: number, accum_item_count: number, end_accum_item_count: number }} state
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, period, state) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(period.db3_id),
            this._u32(state.accumulate_time),
            this._u32(state.total_accumulate_time),
            this._u32(state.current_level),
            this._u32(state.split_count),
            this._u32(state.reward_count),
            this._u32(state.level_up_period),
            this._u32(state.rewards_max),
            this._u32(state.event_state),
            this._str(TimeUtil.utc8Text(Number(period.started_at))),
            this._str(TimeUtil.utc8Text(Number(period.ended_at))),
            this._u32(state.accum_item_count),
            this._u32(state.end_accum_item_count),
            this._str(this.NO_COUPON_SHOP_COMMAND),
        ]));
    }
}
