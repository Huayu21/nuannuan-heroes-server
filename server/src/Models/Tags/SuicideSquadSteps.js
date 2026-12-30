import { Tag } from "./Tag.js";
/** @typedef {{ group_id: number, is_active: boolean, clear_count: number, revive_count: number, points: number, goals: { goal_id: number, is_done: boolean }[] }} SuicideSquadStep */

// (the suicide squad groups: clears and points of the char, its goals with the passive ones its points reached)
export class SuicideSquadSteps extends Tag {
    static GUID = "70771DAA01B0351DBD47CC6A56F47CF0";
    static PRESENT = 1;
    static UNKNOWN_28 = 0;

    /** @param {number} tag the packet's wire code @param {SuicideSquadStep[]} steps by group @returns {Buffer} the frame bytes */
    static serial(tag, steps) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(steps.length + 1),
            ...steps.flatMap(step => [
                this._u8(this.PRESENT),
                this._u32(step.group_id),
                this._u8(step.is_active ? 1 : 0),
                this._u32(step.clear_count),
                this._u32(step.revive_count),
                this._f32(Math.fround(step.points / 100)),
                this._cp(step.goals.length + 1),
                ...step.goals.flatMap(goal => [this._u32(goal.goal_id), this._u8(goal.is_done ? 1 : 0)]),
                this._u8(this.UNKNOWN_28),
            ]),
        ]));
    }
}
