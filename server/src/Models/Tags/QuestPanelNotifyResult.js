import { Tag } from "./Tag.js";

// (the answer to a quest-panel notify, on the route lane: the ask's word echoed, the interaction window seconds, the interaction count)
export class QuestPanelNotifyResult extends Tag {
    static GUID = "3552A56513D2392CAFABA4843C0EB6C9";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static WINDOW_SECONDS = 7200;
    static INTERACTION_COUNT = 5;

    /** @param {number} tag the packet's wire code @param {number} word the ask's word @returns {Buffer} the frame bytes */
    static serial(tag, word) {
        return this._frame(tag, Buffer.concat([this.ROUTE, this._u8(this.PRESENT), this._u32(word), this._u32(this.WINDOW_SECONDS), this._u32(this.INTERACTION_COUNT)]));
    }
}
