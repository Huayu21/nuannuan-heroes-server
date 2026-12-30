import { TitleTag } from "./TitleTag.js";
/** @import { CharsHasTitlesTable } from "../../Repos/Char/Tables/CharsHasTitlesTable.js" */
/** @import { TitleTable } from "../../Repos/Db3/Tables/TitleTable.js" */

// (the titles a title event moved: newly known, counted or acquired)
export class CharTitleProgress extends TitleTag {
    static GUID = "99927A52963D3789A6012873AD3D32E2";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static NOTIFY_KIND = 0;
    static GRANT_NOTIFY_KIND = 1;
    // the titles a level jump moves: [title id, goal id] each, known with no count
    static LEVEL_JUMP_TITLES = Object.freeze([
        Object.freeze([0x641B7, 0x2723]),
        Object.freeze([0x64204, 0x272A]),
        Object.freeze([0x64206, 0x272C]),
        Object.freeze([0x64224, 0x2734]),
        Object.freeze([0x6434B, 0x27FF]),
        Object.freeze([0x67715, 0x2AB4]),
    ]);
    static LEVEL_JUMP_TITLE_STATE = 1;
    static LEVEL_JUMP_GOAL_COUNT = 0;
    static LEVEL_JUMP_ACHIEVED_AT = null;
    static LEVEL_JUMP_QUEST_KEY = null;

    /**
     * the titles an event moved (CharHandler.on...Async), each with its new state and count
     * @param {number} tag the packet's wire code
     * @param {CharsHasTitlesTable[]} titles the moved rows
     * @param {TitleTable[]} goals the titles with a goal
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, titles, goals) {
        return this._progress(tag, titles, goals);
    }

    /** the titles a level jump moves @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialLevelJump(tag) {
        const titles = this.LEVEL_JUMP_TITLES.map(([titleId]) => ({
            title_id: titleId, title_state: this.LEVEL_JUMP_TITLE_STATE, achieved_at: this.LEVEL_JUMP_ACHIEVED_AT,
            achieved_quest_key: this.LEVEL_JUMP_QUEST_KEY, goal_count: this.LEVEL_JUMP_GOAL_COUNT,
        }));
        const goals = this.LEVEL_JUMP_TITLES.map(([titleId, goalId]) => ({ title_id: titleId, goal_id: goalId }));
        return this._progress(tag, titles, goals);
    }

    /** the titles a story step granted, in grant order, acquired with no goal pair, with the acquire notice @param {number} tag @param {CharsHasTitlesTable[]} titles @returns {Buffer} */
    static serialGranted(tag, titles) {
        return this._progressOf(tag, titles, [], this.GRANT_NOTIFY_KIND);
    }

    static _progress(tag, listed, goals) {
        return this._progressOf(tag, listed, goals, this.NOTIFY_KIND);
    }

    static _progressOf(tag, listed, goals, notifyKind) {
        return this._frame(tag, Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._cp(listed.length + 1),
            ...listed.map(title => this._record(title, this._goalIdOf(title, goals))),
            this._u8(notifyKind),
        ]));
    }
}
