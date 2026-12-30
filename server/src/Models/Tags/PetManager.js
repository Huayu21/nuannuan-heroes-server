import { Tag } from "./Tag.js";

// (the pet preschool: nothing registered, 5 of 5 strokes)
export class PetManager extends Tag {
    static GUID = "B3DFDE1CF7F239AC8F93F54F03D086F8";
    static PRESENT = 1;
    static NOT_RETURNABLE = 0;
    static NO_TEXT = 0;
    static NO_PET = 0n;
    static STROKES = 5;
    static FEEDS = 0;
    static UNKNOWN_2E0 = 0;
    static UNKNOWN_2E4 = 0;
    static UNKNOWN_2E8 = 0;
    static UNKNOWN_2EC = 0;
    // a pet staying at the preschool: the stay's record
    static RETURNABLE = 1;
    static STABLED_UNKNOWN_A = 5;
    static STABLED_UNKNOWN_B = 5;
    static STABLED_UNKNOWN_C = 0;
    static STABLED_UNKNOWN_D = 5;
    static STABLED_UNKNOWN_G = 91;
    static INN_STAY_SECONDS_AT_DEPOSIT = 2373;
    static MS_PER_SECOND = 1000;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.NOT_RETURNABLE),
            this._cp(this.NO_TEXT),
            this._u64(this.NO_PET),
            this._u32(this.STROKES),
            this._u32(this.STROKES),
            this._u32(this.FEEDS),
            this._u32(this.FEEDS),
            this._u32(this.UNKNOWN_2E0),
            this._u32(this.UNKNOWN_2E4),
            this._u32(this.UNKNOWN_2E8),
            this._f32(this.UNKNOWN_2EC),
        ]));
    }

    /** @param {number} depositedAtMs @param {number} nowMs @returns {number} */
    static innStaySecondsRemaining(depositedAtMs, nowMs) {
        // remaining = at deposit − whole seconds since the deposit, not below 0
        return Math.max(0, this.INN_STAY_SECONDS_AT_DEPOSIT - Math.floor((nowMs - depositedAtMs) / this.MS_PER_SECOND));
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {string} guildName the requesting char's guild
     * @param {bigint} petId the pet staying at the preschool
     * @param {number} petLevel the staying pet's level
     * @param {number} innStaySecondsRemaining
     * @returns {Buffer} the frame bytes
     */
    static serialStabled(tag, guildName, petId, petLevel, innStaySecondsRemaining) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.RETURNABLE),
            this._str(guildName),
            this._u64(petId),
            this._u32(this.STABLED_UNKNOWN_A),
            this._u32(this.STABLED_UNKNOWN_B),
            this._u32(this.STABLED_UNKNOWN_C),
            this._u32(this.STABLED_UNKNOWN_D),
            this._u32(petLevel),
            this._u32(petLevel),
            this._u32(this.STABLED_UNKNOWN_G),
            this._u32(innStaySecondsRemaining),
        ]));
    }
}
