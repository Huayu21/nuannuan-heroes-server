import { Tag } from "./Tag.js";

// Town crafting and an action pose conflict: while the char is in an action, the client does not show the
// craft ad balloon over its head.
export class CraftCommissionMenu extends Tag {
    static GUID = "F6FF3FAE941132C4AABCDE8AECED5D47";
    static PRESENT = 1;
    static UNKNOWN_ROW_FLAG = 1;

    /**
     * the recipes a town crafter takes commissions for: [01][u64 crafterCharId][cp count + 1] ([str recipeKey][u32 flag])...
     * @param {number} tag the packet's wire code
     * @param {bigint} crafterCharId the inspected crafter, as the ask named it
     * @param {string[]} recipeKeys
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, crafterCharId, recipeKeys) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(crafterCharId),
            this._cp(recipeKeys.length + 1),
            ...recipeKeys.flatMap(recipeKey => [this._str(recipeKey), this._u32(this.UNKNOWN_ROW_FLAG)]),
        ]));
    }
}
