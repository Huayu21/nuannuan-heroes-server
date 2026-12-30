// the char's outfit slots as the slot list carries them: by the time of each slot's last name write, a tie slot-ascending
export class OrderedOutfitSlots {
    static UNNAMED = "";
    static NO_ITEM_UID = 0xFFFFFFFFFFFFFFFFn;
    static STORED_NO_ITEM = -1n;

    /** @param {bigint} itemUid as the ask carries it @returns {bigint} as chars_has_outfit_parts.item_id stores it */
    static storedItemId(itemUid) {
        return itemUid === this.NO_ITEM_UID ? this.STORED_NO_ITEM : itemUid;
    }

    /** @param {bigint} itemUid as the ask carries it @returns {bigint | null} null = no item */
    static itemIdOf(itemUid) {
        return itemUid === this.NO_ITEM_UID ? null : itemUid;
    }

    /**
     * @param {{ slot_no: number, name: string, updated_at: bigint }[]} slotRows
     * @param {{ slot_no: number, part_id: number, item_id: bigint, item_val_json: string }[]} partRows in part order
     * @returns {{ slot: number, name: string, parts: { partId: number, itemUid: bigint | null, itemVal: object }[] }[]}
     */
    static of(slotRows, partRows) {
        const ordered = slotRows.toSorted((a, b) => (
            BigInt(a.updated_at) === BigInt(b.updated_at) ? a.slot_no - b.slot_no : (BigInt(a.updated_at) < BigInt(b.updated_at) ? -1 : 1)
        ));
        return ordered.map(row => ({
            slot: row.slot_no,
            name: row.name,
            parts: partRows
                .filter(part => part.slot_no === row.slot_no)
                .map(part => ({
                    partId: part.part_id,
                    itemUid: BigInt(part.item_id) === this.STORED_NO_ITEM ? null : BigInt(part.item_id),
                    itemVal: JSON.parse(part.item_val_json),
                })),
        }));
    }
}
