import { HotSpringPowderTag } from "./HotSpringPowderTag.js";
/** @import { HotSpringPowder } from "../../Topics/Village/HotSpringTopic.js" */

// (village: a powder poured, to the players of its channel)
export class HotSpringPoured extends HotSpringPowderTag {
    static GUID = "D3D84040BAFD31F28DDE700BEA317CA7";
    static UNKNOWN_WORD = 0;
    static UNKNOWN_FLAG = 0;

    /** @param {number} tag the packet's wire code @param {HotSpringPowder[]} powders @returns {Buffer} the frame bytes */
    static serial(tag, powders) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._powderList(powders), this._u32(this.UNKNOWN_WORD), this._u8(this.UNKNOWN_FLAG)]));
    }
}
