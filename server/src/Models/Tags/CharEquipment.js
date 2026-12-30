import { ItemAttributes } from "../Item/ItemAttributes.js";
import { Tag } from "./Tag.js";
/** @import { NamedCharTable } from "../../Repos/Char/Tables/NamedCharTable.js" */
/** @import { WornItemTable } from "../../Repos/Item/Tables/WornItemTable.js" */

// (a ranked char's equipment: worn items, the quick slots of its set in use, no dress points)
export class CharEquipment extends Tag {
    static GUID = "E0C3DAAAD6983EEDA7A0C7A40FE12CEE";
    static PRESENT = 1;
    static ABSENT = 0;
    static EMPTY_LIST = 1;
    static COLOURS = 6;
    static MAX_DURABILITY_BONUS = 0;
    static DURABILITY_DIFF = 0;
    static UNKNOWN_VALUE_38 = 0;

    /**
     * @param {number} tag the packet's wire code
     * @param {NamedCharTable} char
     * @param {WornItemTable[]} worn by part
     * @param {Record<string, string>} quickSlots equip_sets.quick_slots
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, char, worn, quickSlots) {
        const slots = Object.entries(quickSlots).sort(([a], [b]) => Number(a) - Number(b));
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(char.class_id),
            this._cp(worn.length + 1),
            ...worn.flatMap(row => [
                this._u32(row.part),
                this._u8(this.PRESENT),
                this._str(ItemAttributes.text(row.val, row.category, char.class_id)),
                ...ItemAttributes.coloursInUse(row.val).slice(0, this.COLOURS).map(colour => this._u32(colour)),
            ]),
            this._cp(worn.length + 1),
            ...worn.flatMap(row => [this._u32(row.part), this._u8(this.PRESENT), this._u32(this.MAX_DURABILITY_BONUS), this._u32(this.DURABILITY_DIFF)]),
            this._u8(this.PRESENT),
            this._cp(slots.length + 1),
            ...slots.flatMap(([slot, itemClass]) => [this._u32(Number(slot)), this._str(itemClass)]),
            this._u8(this.PRESENT),
            this._u64(char.id),
            this._cp(this.EMPTY_LIST),
            this._u32(this.UNKNOWN_VALUE_38),
        ]));
    }

    /** the view of a name with no live char @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialAbsent(tag) {
        return this._frame(tag, this._u8(this.ABSENT));
    }
}
