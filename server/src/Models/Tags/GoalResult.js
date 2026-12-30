import { Tag } from "./Tag.js";

// (a goal of the won quest with its reward; no actor = a goal of the party)
export class GoalResult extends Tag {
    static GUID = "5EA3D88E31ED308F9455204E2286B0E3";
    static PRESENT = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {{ actorName: string, goalId: number, achieved: number, flag: number, exp: number, gold: number, ap: number }} goal
     * @param {string} charName the actor of a goal with one
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, goal, charName) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(goal.actorName === "" ? "" : charName),
            this._u32(goal.goalId),
            this._u8(goal.achieved),
            this._u8(goal.flag),
            this._u64(BigInt(goal.exp)),
            this._u32(goal.gold),
            this._u32(goal.ap),
        ]));
    }
}
