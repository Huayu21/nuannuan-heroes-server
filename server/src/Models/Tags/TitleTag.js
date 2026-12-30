import { TimeUtil } from "../../Utils/TimeUtil.js";
import { Tag } from "./Tag.js";

// what the title packets share: the TITLE record
export class TitleTag extends Tag {
    static PRESENT = 1;
    static ACQUIRED = 2;
    static ACQUIRED_GOAL_COUNT = 0xFFFFFFFF;
    static NO_GOALS = 1;
    static ONE_GOAL = 2;
    static FLAG_40 = 0;
    static NO_EXPIRY = 0xFFFFFFFFFFFFFFFFn;

    // the last goal of the title
    static _goalIdOf(title, goals) {
        return goals.findLast(goal => goal.title_id === title.title_id)?.goal_id ?? null;
    }

    static _record(title, goalId) {
        const goalCount = title.title_state === this.ACQUIRED ? this.ACQUIRED_GOAL_COUNT : title.goal_count ?? 0;
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(title.title_id),
            this._u32(title.title_state),
            this._u64(title.achieved_at === null ? 0n : BigInt(TimeUtil.dotNetTicksText(Number(title.achieved_at)))),
            this._str(title.achieved_quest_key ?? ""),
            ...(goalId === null ? [this._cp(this.NO_GOALS)] : [this._cp(this.ONE_GOAL), this._u32(goalId), this._u32(goalCount)]),
            this._u8(this.FLAG_40),
            this._u64(this.NO_EXPIRY),
        ]);
    }
}
