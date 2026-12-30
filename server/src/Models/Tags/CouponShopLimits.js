import { Tag } from "./Tag.js";

// (a coupon shop's purchase limits: per limited row its buys left and the countdown to its reset)
export class CouponShopLimits extends Tag {
    static GUID = "663C95BF5C533668BBF3A14FCFEE460C";
    static PRESENT = 1;
    static LIMIT_PRESENT = 1;

    /**
     * [01][u16 shopVersion] L([u16 order][01][u32 remaining][u64 countdown ticks])
     * @param {number} tag the packet's wire code
     * @param {number} shopVersion
     * @param {{ order: number, remaining: number, countdownTicks: bigint }[]} limits
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, shopVersion, limits) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u16(shopVersion),
            this._cp(limits.length + 1),
            ...limits.flatMap(limit => [this._u16(limit.order), this._u8(this.LIMIT_PRESENT), this._u32(limit.remaining), this._u64(limit.countdownTicks)]),
        ]));
    }
}
