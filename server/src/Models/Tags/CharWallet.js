import { Tag } from "./Tag.js";
/** @import { UserWalletTable } from "../../Repos/User/Tables/UserWalletTable.js" */

// (the account's currencies)
export class CharWallet extends Tag {
    static GUID = "ED7F01E49AC53089A36DC5105BEA41E0";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static ENTRY_COUNT = 3;
    static CASH_KIND = 1;
    static CASH_CURRENCY = 13001;
    static CASH_NAME = "";
    static GOLD_2ND_KIND = 2;
    static GOLD_2ND_CURRENCY = 136;
    static GOLD_2ND_NAME = "Gold_2nd";
    static MILEAGE_KIND = 3;
    static MILEAGE_CURRENCY = 165;
    static MILEAGE_NAME = "Payment_Mileage_2026";
    static FLAG = 1;

    /** @param {number} tag the packet's wire code @param {UserWalletTable} wallet @returns {Buffer} the frame bytes */
    static serial(tag, wallet) {
        return this._frame(tag, Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._cp(this.ENTRY_COUNT + 1),
            this._entry(this.CASH_KIND, this.CASH_CURRENCY, wallet.nexon_cash, this.CASH_NAME),
            this._entry(this.GOLD_2ND_KIND, this.GOLD_2ND_CURRENCY, wallet.gold_2nd, this.GOLD_2ND_NAME),
            this._entry(this.MILEAGE_KIND, this.MILEAGE_CURRENCY, wallet.payment_mileage, this.MILEAGE_NAME),
        ]));
    }

    static _entry(kind, currency, amount, name) {
        return Buffer.concat([this._u8(this.PRESENT), this._u32(kind), this._u32(currency), this._u32(Number(amount)), this._str(name), this._u8(this.FLAG)]);
    }
}
