import { Tag } from "./Tag.js";
/** @import { EquipTabTable } from "../../Repos/Char/Tables/EquipTabTable.js" */

// (the equipment set tabs, their names and the one in use)
export class EquipTabs extends Tag {
    static GUID = "C1D0786A0E2D3D119BC404271AF1EEC2";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {EquipTabTable[]} tabs in tab order @returns {Buffer} the frame bytes */
    static serial(tag, tabs) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(tabs.findIndex(tab => tab.is_selected)),
            this._cp(tabs.length + 1),
            ...tabs.flatMap((tab, index) => [this._u8(this.PRESENT), this._u32(index), this._str(tab.set_name)]),
        ]));
    }
}
