import { Tag } from "./Tag.js";
/** @import { HotSpringPowder } from "../../Topics/Village/HotSpringTopic.js" */

// (the powders in every hot spring, each with the seconds it stays)
export class HotSpringPowders extends Tag {
    static GUID = "F5A74E78C007345A9A640E32A0333990";
    static PRESENT = 1;

    /** remaining = floor((ends_at - now) / 1000) @param {number} tag the packet's wire code @param {HotSpringPowder[]} powders @param {number} now unix ms @returns {Buffer} the frame bytes */
    static serial(tag, powders, now) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(powders.length + 1),
            ...powders.flatMap(powder => [
                this._u8(this.PRESENT),
                this._u16(powder.channel_no),
                this._u8(powder.town_no),
                this._str(powder.powder_item_class_key),
                this._u64(BigInt(Math.max(0, Math.floor((powder.ends_at - now) / 1000)))),
            ]),
        ]));
    }
}
