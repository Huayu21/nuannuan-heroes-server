import { Tag } from "./Tag.js";
import { CompanionBond } from "../Char/CompanionBond.js";

// (the relationship of one companion after a talk: the companion, its level, values of unknown meaning sent as they are, its exp and
// the level's exp, the daily exp cap)
export class CompanionBondProgress extends Tag {
    static GUID = "9C0DBCFABD823EB4ADF0AF5ED57A3790";
    static PRESENT = 1;
    static UNKNOWN4 = 1;
    static LEVEL_EXP = 10000n;
    static DAILY_MAX_EXP = 1400n;
    static UNKNOWN9 = 4;
    static UNKNOWN10 = 1;
    static UNKNOWN10_IN_SUPPORT = 0;
    static UNKNOWN11 = -1;
    static UNKNOWN12 = "";

    /** @param {number} tag the packet's wire code @param {number} companionClass @returns {Buffer} the frame bytes */
    static serial(tag, companionClass) {
        return this._record(tag, companionClass, this.UNKNOWN10);
    }

    /** the relationship as a village support with the companion is entered @param {number} tag the packet's wire code @param {number} companionClass @returns {Buffer} the frame bytes */
    static serialInSupport(tag, companionClass) {
        return this._record(tag, companionClass, this.UNKNOWN10_IN_SUPPORT);
    }

    static _record(tag, companionClass, unknown10) {
        const exp = CompanionBond.expOf(this.LEVEL_EXP);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(2),
            this._u8(this.PRESENT),
            this._u8(companionClass),
            this._i32(CompanionBond.BOND_LEVEL),
            this._i32(this.UNKNOWN4),
            this._u64(exp),
            this._u64(this.LEVEL_EXP),
            this._u64(exp),
            this._u64(this.DAILY_MAX_EXP),
            this._i32(this.UNKNOWN9),
            this._i32(unknown10),
            this._i32(this.UNKNOWN11),
            this._str(this.UNKNOWN12),
        ]));
    }
}
