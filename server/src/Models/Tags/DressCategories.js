import { DressPoints } from "../Dress/DressPoints.js";
import { Tag } from "./Tag.js";
/** @import { DressPointTable } from "../../Repos/Db3/Tables/DressPointTable.js" */
/** @import { AccountDressItemTable } from "../../Repos/Char/Tables/AccountDressItemTable.js" */

// (the dress points of every live char of the account, the char first, then by id; a category with 0 points stays out)
export class DressCategories extends Tag {
    static GUID = "6B816A6A19F23AE0A08ECCAB4529D198";
    static PRESENT = 1;
    static CATEGORIES = Object.freeze(["AVATAR_HELM", "AVATAR_TUNIC", "AVATAR_PANTS", "AVATAR_GLOVES", "AVATAR_BOOTS", "AVATAR_REAR", "AVATAR_TAIL", "OBJECT"]);

    /**
     * @param {number} tag the packet's wire code
     * @param {bigint} charId
     * @param {bigint[]} accountCharIds
     * @param {AccountDressItemTable[]} items
     * @param {DressPointTable[]} dressPoints
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, charId, accountCharIds, items, dressPoints) {
        const pointsOfChar = DressPoints.ofChars(items, dressPoints);
        const chars = accountCharIds.toSorted((a, b) => (a === charId ? -1 : b === charId ? 1 : a < b ? -1 : 1));
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(chars.length + 1),
            ...chars.flatMap(id => {
                const points = pointsOfChar.get(id) ?? new Map();
                const categories = this.CATEGORIES.filter(category => (points.get(category) ?? 0) > 0);
                return [
                    this._u8(this.PRESENT),
                    this._u64(id),
                    this._cp(categories.length + 1),
                    ...categories.flatMap(category => [this._str(category), this._u32(points.get(category))]),
                ];
            }),
        ]));
    }
}
