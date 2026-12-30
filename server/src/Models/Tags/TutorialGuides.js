import { Tag } from "./Tag.js";

// (the char's tutorial guides)
export class TutorialGuides extends Tag {
    static GUID = "3D023AE02CF333748E9051A25DEBB5A3";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {{ guide_id: number, is_done: boolean }[]} guides by guide @returns {Buffer} the frame bytes */
    static serial(tag, guides) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(guides.length + 1),
            ...guides.flatMap(guide => [this._u32(guide.guide_id), this._u8(guide.is_done ? 1 : 0)]),
        ]));
    }
}
