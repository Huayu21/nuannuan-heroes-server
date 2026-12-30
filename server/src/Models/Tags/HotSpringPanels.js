import { HotSpringPowderTag } from "./HotSpringPowderTag.js";
/** @import { HotSpringPowder } from "../../Topics/Village/HotSpringTopic.js" */

// (the village entry answered: the powders in the channel's springs, the word of the request)
export class HotSpringPanels extends HotSpringPowderTag {
    static GUID = "3AD04564C7113986B0154F4A2B87738C";

    /** @param {number} tag the packet's wire code @param {HotSpringPowder[]} powders @param {number} word @returns {Buffer} the frame bytes */
    static serial(tag, powders, word) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._powderList(powders), this._u32(word)]));
    }
}
