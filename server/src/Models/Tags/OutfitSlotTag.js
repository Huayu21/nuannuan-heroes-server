import { Tag } from "./Tag.js";
import { OutfitPartItemVal } from "../Dress/OutfitPartItemVal.js";

// (the outfit-slot records the slot list and the select-save answer share)
export class OutfitSlotTag extends Tag {
    static PRESENT = 1;
    static NO_ITEM_UID = 0xFFFFFFFFFFFFFFFFn;
    static PART_FLAG = 1;
    static SLOT_WORDS = Object.freeze([0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF]);
    static SLOT_TAIL_WORDS = Object.freeze([0xFFFFFFFF, 0xFFFFFFFF]);

    /**
     * [01][cp n+1] n x [01][u32 slotNo][str name][cp parts+1][parts][cp 7][u32 x6][u32][u32]
     * @param {{ slot: number, name: string, parts: { partId: number, itemUid: bigint | null, itemVal: object }[] }[]} slots
     * @returns {Buffer}
     */
    static _slotRecords(slots) {
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(slots.length + 1),
            ...slots.flatMap(slot => [
                this._u8(this.PRESENT),
                this._u32(slot.slot),
                this._str(slot.name),
                this._cp(slot.parts.length + 1),
                ...slot.parts.flatMap(part => this._slotPart(part)),
                this._cp(this.SLOT_WORDS.length + 1),
                ...this.SLOT_WORDS.map(word => this._u32(word)),
                ...this.SLOT_TAIL_WORDS.map(word => this._u32(word)),
            ]),
        ]);
    }

    /** [01][u32 partId][u64 itemUid | ff x8][01][u32 colorSlotIndex] @param {{ partId: number, itemUid: bigint | null, itemVal: object }} part @returns {Buffer[]} */
    static _slotPart(part) {
        return [
            this._u8(this.PRESENT),
            this._u32(part.partId),
            this._u64(part.itemUid === null ? this.NO_ITEM_UID : part.itemUid),
            this._u8(this.PART_FLAG),
            this._u32(OutfitPartItemVal.colorSlotOf(part.itemVal)),
        ];
    }
}
