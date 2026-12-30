import { OutfitSlotTag } from "./OutfitSlotTag.js";

export class OutfitApplied extends OutfitSlotTag {
    static GUID = "4916CA80EE743CF5842853C6C2A01C89";
    static PRESENT = 1;

    /**
     * the select-save answer: [slot records][u8 kind][u32 slot] (the ask's kind and slot)
     * @param {number} tag the packet's wire code
     * @param {{ slot: number, name: string, parts: { partId: number, itemUid: bigint | null }[] }[]} slots in list order
     * @param {number} kind
     * @param {number} slot
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, slots, kind, slot) {
        return this._frame(tag, Buffer.concat([this._slotRecords(slots), this._u8(kind), this._u32(slot)]));
    }
}
