// [token][01][u32 groupSelect][u32 slotSelect]: the slot slotSelect of the time shop's product group groupSelect opened
export class TimeShopSlotOpenRequest {
    static GUID = "5AC5D93F36C4371D8E5C2DA9D0074E80";
    static LENGTH = 25;

    /** @param {Buffer} body @returns {{ groupSelect: number, slotSelect: number } | null} null = not the presence form of that length */
    static read(body) {
        if (body.length !== this.LENGTH || body[16] !== 1) return null;
        return { groupSelect: body.readUInt32BE(17), slotSelect: body.readUInt32BE(21) };
    }
}
