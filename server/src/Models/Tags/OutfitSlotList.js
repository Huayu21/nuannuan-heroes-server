import { OutfitSlotTag } from "./OutfitSlotTag.js";

// (the char's outfit slots)
export class OutfitSlotList extends OutfitSlotTag {
    static GUID = "3B9E55809E8D32F095B5EC9892B213DB";
    static PRESENT = 1;
    static TABLE_TAIL = 0;

    /**
     * [slot records][u32 0]
     * @param {number} tag the packet's wire code
     * @param {{ slot: number, name: string, parts: { partId: number, itemUid: bigint | null }[] }[]} slots in list order
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, slots) {
        return this._frame(tag, Buffer.concat([this._slotRecords(slots), this._u32(this.TABLE_TAIL)]));
    }
}
