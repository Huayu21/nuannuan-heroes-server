import { Tag } from "./Tag.js";

// (a battle flow ends without a settlement and the client restarts the quest into its next flow: [presence][bool wasUserDs])
export class QuestRestarting extends Tag {
    static GUID = "87F91653DD283257BE9F730B15F332D8";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {boolean} wasUserDs the ended flow ran on the userDS @returns {Buffer} the frame bytes */
    static serial(tag, wasUserDs) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(wasUserDs ? 1 : 0)]));
    }
}
