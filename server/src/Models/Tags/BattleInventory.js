import { Tag } from "./Tag.js";

// (a member's battle quick slots for the userDS: update_battle_inventory_info)
export class BattleInventory extends Tag {
    static GUID = "8EBCCBD16A733677AD52FD4DA9A96A95";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static USED_COUNT = 0;
    static UNKNOWN_TAIL = 2;
    // the member index of a solo fight
    static SOLO_MEMBER_INDEX = 0;

    /**
     * @param {number} tag the packet's wire code
     * @param {number} memberIndex
     * @param {number} nexonSn the member's account
     * @param {{ slotNo: number, shortcut: string, count: number, maxCount: number, stackable: number, itemIds: bigint[] }[]} quickSlots the filled slots
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, memberIndex, nexonSn, quickSlots) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(memberIndex),
            this._u32(nexonSn),
            this._u8(this.PRESENT),
            this._cp(quickSlots.length + 1),
            ...quickSlots.flatMap(entry => [
                this._u32(entry.slotNo),
                this._u8(this.PRESENT),
                this._str(entry.shortcut),
                this._u32(entry.count),
                this._u32(this.USED_COUNT),
                this._u32(entry.stackable),
                this._u32(entry.maxCount),
                this._cp(this.EMPTY_LIST),
                this._cp(entry.itemIds.length + 1),
                ...entry.itemIds.map(itemId => this._u64(itemId)),
            ]),
            this._u8(this.UNKNOWN_TAIL),
        ]));
    }
}
