// (a coupon shop row bought: [token][01][u16 shopVersion][u16 order][u32 count][u32 unknown4])
export class CouponShopBuyRequest {
    static GUID = "0CA29ABEEA2430CBA3E0117187E4A987";
    static LENGTH = 29;
    static PRESENT = 1;

    /** @param {Buffer} body @returns {{ shopVersion: number, order: number, count: number } | null} null = not that grammar */
    static read(body) {
        if (body.length !== this.LENGTH || body[16] !== this.PRESENT) return null;
        return { shopVersion: body.readUInt16BE(17), order: body.readUInt16BE(19), count: body.readUInt32BE(21) };
    }
}
