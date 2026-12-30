import { Tag } from "./Tag.js";

export class RandomItemAcquire extends Tag {
    static GUID = "E5C5AFDA7B1436409172C38FDD0CDF59";
    static PRESENT = 1;
    static NO_COLOUR = 0xFFFFFFFF;
    static COLOURS = 6;
    static ITEM_FLAG = 1;
    // 1 = the items go to GetItemListDialog
    static IS_SHOWN = 1;
    // a key item and its count for TiticoreDialog.decreaseTiticoreKeyItem; "" = none
    static NO_KEY_ITEM = "";
    static NO_KEY_COUNT = 0;
    // 1 with IS_SHOWN 0 = nothing shown
    static UNKNOWN_FLAG_74 = 0;
    static VENDING_ITEM_FLAG = 0;
    static VENDING_UNKNOWN_FLAG_74 = 1;

    /**
     * [01] L([01][str itemClass][u32 colour x 6]) L(u32 count) L(u8 flag) [u8][str][u32][u8]
     * @param {number} tag the packet's wire code
     * @param {{ itemClass: string, count: number, colours?: number[] | null }[]} items colours = Color1..6, none = NO_COLOUR x 6
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, items) {
        return this._frame(tag, this._body(items, this.ITEM_FLAG, this.UNKNOWN_FLAG_74));
    }

    /** the guild house vending machine's form @param {number} tag the packet's wire code @param {{ itemClass: string, count: number }[]} items @returns {Buffer} the frame bytes */
    static serialVending(tag, items) {
        return this._frame(tag, this._body(items, this.VENDING_ITEM_FLAG, this.VENDING_UNKNOWN_FLAG_74));
    }

    static _body(items, itemFlag, unknownFlag74) {
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(items.length + 1),
            ...items.flatMap(({ itemClass, colours }) => [
                this._u8(this.PRESENT),
                this._str(itemClass),
                ...(colours === undefined || colours === null ? Array(this.COLOURS).fill(this.NO_COLOUR) : colours).map(colour => this._u32(colour >>> 0)),
            ]),
            this._cp(items.length + 1),
            ...items.map(({ count }) => this._u32(count)),
            this._cp(items.length + 1),
            ...items.map(() => this._u8(itemFlag)),
            this._u8(this.IS_SHOWN),
            this._str(this.NO_KEY_ITEM),
            this._u32(this.NO_KEY_COUNT),
            this._u8(unknownFlag74),
        ]);
    }
}
