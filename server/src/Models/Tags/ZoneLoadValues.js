import { Tag } from "./Tag.js";

// (the answer to a fight load inside a free-battle or support zone: three values of unknown meaning, sent as they are; the third
// picked by the zone)
export class ZoneLoadValues extends Tag {
    static GUID = "D089B77DA12531BB960F92929FD8F92E";
    static PRESENT = 1;
    static UNKNOWN1 = 0x422e6666;
    static UNKNOWN2 = 0x41f4cccd;
    static UNKNOWN3_8568 = 8568;
    static UNKNOWN3_11236 = 11236;
    static UNKNOWN3_9253 = 9253;
    static UNKNOWN3_3672 = 3672;
    static VILLAGE_SUPPORT_CONTEXT = "village_support_accept";
    static UNKNOWN3_BY_CONTEXT = Object.freeze(new Map([
        ["quest_s3_ep9_greed_free_battle_equal", this.UNKNOWN3_8568],
        ["quest_s3_ep7_johanus_free_battle_equal", this.UNKNOWN3_8568],
        ["quest_s3_ep7_dullahan_equal", this.UNKNOWN3_8568],
        ["quest_kadan_general_equal", this.UNKNOWN3_11236],
        ["quest_gnoll_chieftain_raid_equal", this.UNKNOWN3_9253],
        [this.VILLAGE_SUPPORT_CONTEXT, this.UNKNOWN3_3672],
    ]));
    static UNKNOWN3_FALLBACK = this.UNKNOWN3_8568;

    /** the third value of a context (a quest key, or the village support context) @param {string} context @returns {{ unknown3: number, isFallback: boolean }} */
    static unknown3Of(context) {
        if (this.UNKNOWN3_BY_CONTEXT.has(context)) return { unknown3: this.UNKNOWN3_BY_CONTEXT.get(context), isFallback: false };
        return { unknown3: this.UNKNOWN3_FALLBACK, isFallback: true };
    }

    /** @param {number} tag the packet's wire code @param {number} unknown3 @returns {Buffer} the frame bytes */
    static serial(tag, unknown3) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.UNKNOWN1), this._u32(this.UNKNOWN2), this._u32(unknown3)]));
    }
}
