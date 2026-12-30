// [token][01][u64 crafterCharId][u64 commissionId]: the orderer collects a finished commission from its crafter
export class CraftCommissionCollectRequest {
    static GUID = "E1DE9A106E403F9A816E996D477CBCB3";
    static ASK_BYTES = 33;
    static PRESENT = 1;

    /**
     * @param {Buffer} body
     * @returns {{ crafterCharId: bigint, commissionId: bigint } | null} null = not that grammar
     */
    static read(body) {
        if (body.length !== CraftCommissionCollectRequest.ASK_BYTES || body[16] !== CraftCommissionCollectRequest.PRESENT) return null;
        return { crafterCharId: body.readBigUInt64BE(17), commissionId: body.readBigUInt64BE(25) };
    }
}
