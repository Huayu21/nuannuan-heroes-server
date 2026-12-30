// [token][01][u32 unknown1][u32 unknown2][u32 productId]: the free reward of the time shop's product productId claimed
export class TimeShopFreeRewardClaimRequest {
    static GUID = "C506AEC91538396E83603C13469A7D2D";
    static LENGTH = 29;

    /** @param {Buffer} body @returns {{ unknown1: number, unknown2: number, productId: number } | null} null = not the presence form of that length */
    static read(body) {
        if (body.length !== this.LENGTH || body[16] !== 1) return null;
        return { unknown1: body.readUInt32BE(17), unknown2: body.readUInt32BE(21), productId: body.readUInt32BE(25) };
    }
}
