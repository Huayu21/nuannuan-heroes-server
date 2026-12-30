import { Tag } from "./Tag.js";

// (the quest relay of a retry: the quest and each member's vote, sent to every member; isHost marks the leader's copy)
export class RetryRelay extends Tag {
    static GUID = "0446BD07C88C35C79BB80D7216197C2A";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static IS_HOST = 1;
    static IS_NOT_HOST = 0;
    static READY_STATE = Object.freeze({ NONE: 0, JOINED: 1, READY: 2 });
    static NO_TEXT = "";
    static ABSENT_TEXT = null;
    static CONSTRAINT_RESULT = "Success";
    static MAX_PLAYERS = 4;
    static UNKNOWN_FLAG_44 = 0;

    /**
     * @param {number} tag the packet's wire code @param {string} questKey @param {number} isHost IS_HOST on the leader's copy
     * @param {{ slot: number, charName: string, readyState: number }[]} entries by slot; a member that has not voted carries no result
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, questKey, isHost, entries) {
        return this._frame(tag, Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._u8(isHost),
            this._str(questKey),
            this._cp(entries.length + 1),
            ...entries.flatMap(({ slot, charName, readyState }) => [
                this._u8(this.PRESENT),
                this._u32(slot),
                this._str(charName),
                this._u32(readyState),
                this._str(this.NO_TEXT),
                this._str(this.NO_TEXT),
                this._str(this.ABSENT_TEXT),
                this._str(readyState === this.READY_STATE.NONE ? this.ABSENT_TEXT : this.CONSTRAINT_RESULT),
            ]),
            this._u32(this.MAX_PLAYERS),
            this._u8(this.UNKNOWN_FLAG_44),
        ]));
    }
}
