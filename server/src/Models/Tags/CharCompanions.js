import { Tag } from "./Tag.js";
import { CompanionBond } from "../Char/CompanionBond.js";

// (the companion classes: all but the char's own, six of them in slots that rotate by char and day)
export class CharCompanions extends Tag {
    static GUID = "8C96C637196F392C887F5F03117B6455";
    static PRESENT = 1;
    static CLASS_COUNT = 28;
    static SLOT_COUNT = 6;
    static NO_SLOT = -2;
    static ACCOUNT_MAX_LEVEL = 1;
    static MAX_EXP = 10000n;
    static DAILY_MAX_EXP = 1400n;
    static NO_PLAY_STATE = -1;
    static NO_CALL_TIME = -1;
    static BLOCK_TEXT = "GameUI_Heroes_AssignmentDialog_Unprepared_Companion_Desc";
    // the companion the char talks with: its play state and no block text
    static TALKING_PLAY_STATE = 1;
    static NO_BLOCK_TEXT = "";
    static NO_TALKING_COMPANION = -1;
    static DAY_MS = 86400000n;
    static DAILY_RESET_MS = 3600000n;

    /** @param {number} tag the packet's wire code @param {number} classId @param {bigint} charId @param {number} now unix ms @returns {Buffer} the frame bytes */
    static serial(tag, classId, charId, now) {
        return this.serialTalking(tag, classId, charId, now, this.NO_TALKING_COMPANION);
    }

    /**
     * the companions while the char talks with one of them
     * @param {number} tag the packet's wire code @param {number} classId @param {bigint} charId @param {number} now unix ms
     * @param {number} talkingCompanion the companion class talked with, NO_TALKING_COMPANION = none @returns {Buffer} the frame bytes
     */
    static serialTalking(tag, classId, charId, now, talkingCompanion) {
        const exp = CompanionBond.expOf(this.MAX_EXP);
        const classIds = Array.from({ length: this.CLASS_COUNT }, (_, id) => id).filter(id => id !== classId);
        const day = (BigInt(now) - this.DAILY_RESET_MS) / this.DAY_MS;
        const start = Number((charId + day) % BigInt(classIds.length));
        const slotOf = new Map(Array.from({ length: this.SLOT_COUNT }, (_, slot) => [classIds[(start + slot) % classIds.length], slot]));
        const ordered = [...classIds.filter(id => slotOf.has(id)), ...classIds.filter(id => !slotOf.has(id))];
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(ordered.length + 1),
            ...ordered.flatMap(id => [
                this._u8(this.PRESENT),
                this._u8(id),
                this._i32(CompanionBond.BOND_LEVEL),
                this._i32(this.ACCOUNT_MAX_LEVEL),
                this._u64(exp),
                this._u64(this.MAX_EXP),
                this._u64(exp),
                this._u64(this.DAILY_MAX_EXP),
                this._i32(slotOf.get(id) ?? this.NO_SLOT),
                this._i32(id === talkingCompanion ? this.TALKING_PLAY_STATE : this.NO_PLAY_STATE),
                this._i32(this.NO_CALL_TIME),
                this._str(id === talkingCompanion ? this.NO_BLOCK_TEXT : this.BLOCK_TEXT),
            ]),
        ]));
    }
}
