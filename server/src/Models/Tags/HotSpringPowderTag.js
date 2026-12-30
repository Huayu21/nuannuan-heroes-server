import { Tag } from "./Tag.js";
/** @import { HotSpringPowder } from "../../Topics/Village/HotSpringTopic.js" */

// what 549, 550 and 552 share: a powder in a spring as the hot spring panel lists it
export class HotSpringPowderTag extends Tag {
    static PRESENT = 1;
    static UNKNOWN_TEXT = "";

    /** [01][str powder][str owner][str unknown][u32 ends][u32 unknown = ends] @param {HotSpringPowder} powder @returns {Buffer} */
    static _powder(powder) {
        const endsSec = Math.floor(powder.ends_at / 1000);
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._str(powder.powder_item_class_key),
            this._str(powder.owner_name),
            this._str(this.UNKNOWN_TEXT),
            this._u32(endsSec),
            this._u32(endsSec),
        ]);
    }

    /** @param {HotSpringPowder[]} powders @returns {Buffer} */
    static _powderList(powders) {
        return Buffer.concat([this._cp(powders.length + 1), ...powders.map(powder => this._powder(powder))]);
    }
}
