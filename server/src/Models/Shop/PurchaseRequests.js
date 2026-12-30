// the web shop's purchase request: GET Purchase.aspx?passport=NP12:tw:0:<sn>:<tail>&ServerCode=1&productno=<n>&quantity=<n>
// &characterid=<char id>&giftcharacterid=<char id, 0 = none>&giftmessage=&seq=<n>&PaymentType=<payment type>
export class PurchaseRequests {
    static PATH = "/Purchase.aspx";
    static PASSPORT_PARTS = 5;
    static PASSPORT_SN_PART = 3;

    /**
     * @param {string} query the URL's query text (after "?")
     * @returns {{ sn: string, productNo: number, quantity: number, characterId: bigint, giftCharacterId: bigint, paymentType: number }}
     */
    static purchase2(query) {
        const fields = new URLSearchParams(query);
        const passport = PurchaseRequests._text(fields, "passport").split(":");
        if (passport.length !== PurchaseRequests.PASSPORT_PARTS) throw new Error(`purchase: passport of ${passport.length} parts`);
        return {
            sn: passport[PurchaseRequests.PASSPORT_SN_PART],
            productNo: PurchaseRequests._whole(fields, "productno"),
            quantity: PurchaseRequests._whole(fields, "quantity"),
            characterId: BigInt(PurchaseRequests._digits(fields, "characterid")),
            giftCharacterId: BigInt(PurchaseRequests._digits(fields, "giftcharacterid")),
            paymentType: PurchaseRequests._whole(fields, "PaymentType"),
        };
    }

    static _text(fields, name) {
        const text = fields.get(name);
        if (text === null) throw new Error(`purchase: no ${name}`);
        return text;
    }

    static _digits(fields, name) {
        const text = PurchaseRequests._text(fields, name);
        if (!/^\d+$/.test(text)) throw new Error(`purchase: ${name} ${text} is not a whole number`);
        return text;
    }

    static _whole(fields, name) {
        const value = Number(PurchaseRequests._digits(fields, name));
        if (!Number.isSafeInteger(value)) throw new Error(`purchase: ${name} out of range`);
        return value;
    }
}
