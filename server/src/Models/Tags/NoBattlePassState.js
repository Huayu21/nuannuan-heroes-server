import { Tag } from "./Tag.js";

// (the battle pass state of the world load: all 0)
export class NoBattlePassState extends Tag {
    static GUID = "CEC2069095D23BDC9AD1DAB349BD97FE";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static FLAG_00 = 0;
    static BATTLE_PASS_ID = 0;
    static LEVEL = 0;
    static VALUE_0C = 0;
    static REMAINING_SECONDS = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._u8(this.FLAG_00),
            this._u32(this.BATTLE_PASS_ID),
            this._u32(this.LEVEL),
            this._u8(this.VALUE_0C),
            this._u32(this.REMAINING_SECONDS),
        ]));
    }
}
