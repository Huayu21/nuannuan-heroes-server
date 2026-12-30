import { Tag } from "./Tag.js";

// (the char's progress per vending mission group)
export class CharVendingProgress extends Tag {
    static GUID = "7A935E648A693FA29968F721D1966546";
    static PRESENT = 1;
    static AFTER_SETTLEMENT = Object.freeze([Object.freeze({ mission_group_id: 925, vending_event_id: 94, progress: 1 })]);

    /** the same entry for everyone @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialAfterSettlement(tag) {
        return this.serial(tag, this.AFTER_SETTLEMENT);
    }

    /**
     * @param {number} tag the packet's wire code @param {{ mission_group_id: number, vending_event_id: number, progress: number }[]} progresses by group
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, progresses) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(progresses.length + 1),
            ...progresses.flatMap(row => [
                this._u32(row.mission_group_id),
                this._u8(this.PRESENT),
                this._u32(row.vending_event_id),
                this._u32(row.mission_group_id),
                this._u32(row.progress),
            ]),
        ]));
    }
}
