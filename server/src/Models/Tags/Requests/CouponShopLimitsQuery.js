// (a coupon shop's purchase limits asked: [token][01][u16 shopVersion])
export class CouponShopLimitsQuery {
    static GUID = "03897BEB369D37C9977EE2B0D205F73E";
    static LENGTH = 19;
    static PRESENT = 1;

    /** @param {Buffer} body @returns {{ shopVersion: number } | null} null = not that grammar */
    static read(body) {
        if (body.length !== this.LENGTH || body[16] !== this.PRESENT) return null;
        return { shopVersion: body.readUInt16BE(17) };
    }
}
