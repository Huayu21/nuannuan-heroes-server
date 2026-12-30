// [token][01][u64 petUid][u32 unknownActionArg]: an action on one of the account's pets
export class PetActionRequest {
    static GUID = "31DC47F0F57A3DA2A7475FBB105B9B5C";
    static LENGTH = 29;

    /** @param {Buffer} body @returns {{ petUid: bigint, unknownActionArg: number } | null} null = not the presence form of that length */
    static read(body) {
        if (body.length !== this.LENGTH || body[16] !== 1) return null;
        return { petUid: body.readBigUInt64BE(17), unknownActionArg: body.readUInt32BE(25) };
    }
}
