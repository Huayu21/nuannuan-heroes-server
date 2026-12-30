import { WorldWire } from "../../Wires/WorldWire.js";

/**
 * @typedef {{ cartIndex: number, productKey: string, slotKey: string, colours: number[], unknownWide: bigint, unknownWord: number,
 *   term: number, paymentText: string, couponUid: bigint, unknownTail: bigint }} CustomizePurchaseItem
 * @typedef {{ cartIndex: number, itemKey: string, values: number[] }} CustomizePaintingSettings face: 4 values, body: 7 (names unread)
 * @typedef {{ cartIndex: number, height: number, bust: number, faceShininess: number, bodyShininess: number, skin: number, eye: number,
 *   eyebrowKey: string, eyebrowColor: number, morphs: { morph: number, magnitude: number }[], unknownWords: number[], name: string,
 *   unknownFlag: number }} CustomizeAppearanceSettings height and bust x100; magnitude f32
 * @typedef {{ items: CustomizePurchaseItem[], facePaintings: CustomizePaintingSettings[], bodyPaintings: CustomizePaintingSettings[],
 *   appearances: CustomizeAppearanceSettings[], currency: number }} CustomizePurchase currency: CURRENCY, what the items not paid by
 *   coupon are paid with
 */

// a customize purchase (the customize window or the dress-room cart's checkout): the items, then three settings lists keyed by cart
// index (the face paintings', the body paintings' and the appearance changes'), each empty ([01]) unless the buy carries one
export class CustomizePurchaseRequest {
    static GUID = "2D3C13FEE23D316981438759F797DF5C";
    static PRESENT = 1;
    // the checkout's currency choice (N Point 0, hero coin 3)
    static CURRENCY = Object.freeze({ NPOINT: 0, HERO_COIN: 3 });
    static COLOURS = 3;
    static FACE_PAINTING_VALUES = 4;
    static BODY_PAINTING_VALUES = 7;
    static APPEARANCE_UNKNOWN_WORDS = 2;

    /**
     * [token][01][01][u32 currency]
     * [cp n+1] n x ([u32 cartIndex][01][str productKey][str slotKey][u32 colour x3][u64][u32][i32 term][str paymentText][u64 couponUid][u64])
     * [cp n+1] n x ([u32 cartIndex][01][str itemKey][u32 x4])                                  face paintings
     * [cp n+1] n x ([u32 cartIndex][01][str itemKey][u32 x7])                                  body paintings
     * [cp n+1] n x ([u32 cartIndex][01][u32 height x100][u32 bust x100][u32 face shininess][u32 body shininess][u32 skin][u32 eye]
     *               [str eyebrowKey][u32 eyebrowColor][cp m+1] m x ([u32 morph][f32 magnitude]) [i32 x2][str name][u8])  appearances
     * @param {Buffer} body @returns {CustomizePurchase}
     */
    static deserialize(body) {
        let at = 16;
        const presence = () => {
            if (!WorldWire.readPresence(body, at)) throw new Error(`customize purchase: no presence at ${at}`);
            at += 1;
        };
        const u32 = () => { const value = body.readUInt32BE(at); at += 4; return value; };
        const i32 = () => { const value = body.readInt32BE(at); at += 4; return value; };
        const u64 = () => { const value = body.readBigUInt64BE(at); at += 8; return value; };
        const f32 = () => { const value = body.readFloatBE(at); at += 4; return value; };
        const str = () => {
            const read = WorldWire.readStr(body, at);
            if (read.text === null) throw new Error(`customize purchase: null text at ${at}`);
            at = read.end;
            return read.text;
        };
        const list = readEntry => {
            const count = WorldWire.readCp(body, at);
            at = count.end;
            return Array.from({ length: count.value - 1 }, () => {
                const cartIndex = u32();
                presence();
                return { cartIndex, ...readEntry() };
            });
        };
        const words = count => Array.from({ length: count }, u32);
        const signedWords = count => Array.from({ length: count }, i32);
        presence();
        presence();
        const currency = u32();
        const items = list(() => ({
            productKey: str(), slotKey: str(), colours: words(CustomizePurchaseRequest.COLOURS), unknownWide: u64(), unknownWord: u32(),
            term: i32(), paymentText: str(), couponUid: u64(), unknownTail: u64(),
        }));
        const facePaintings = list(() => ({ itemKey: str(), values: signedWords(CustomizePurchaseRequest.FACE_PAINTING_VALUES) }));
        const bodyPaintings = list(() => ({ itemKey: str(), values: signedWords(CustomizePurchaseRequest.BODY_PAINTING_VALUES) }));
        const appearances = list(() => {
            const head = { height: u32(), bust: u32(), faceShininess: u32(), bodyShininess: u32(), skin: u32(), eye: u32(), eyebrowKey: str(), eyebrowColor: u32() };
            const morphCount = WorldWire.readCp(body, at);
            at = morphCount.end;
            const morphs = Array.from({ length: morphCount.value - 1 }, () => ({ morph: u32(), magnitude: f32() }));
            const unknownWords = Array.from({ length: CustomizePurchaseRequest.APPEARANCE_UNKNOWN_WORDS }, i32);
            const name = str();
            const unknownFlag = body[at];
            at += 1;
            return { ...head, morphs, unknownWords, name, unknownFlag };
        });
        if (at !== body.length) throw new Error(`customize purchase: ${body.length - at} trailing bytes`);
        if (items.length === 0) throw new Error("customize purchase: no item");
        return { currency, items, facePaintings, bodyPaintings, appearances };
    }

    /** the ask's body after the token (deserialize's layout) @param {CustomizePurchase} purchase @returns {Buffer} */
    static serialize({ currency, items, facePaintings, bodyPaintings, appearances }) {
        const u8 = value => Buffer.from([value]);
        const u32 = value => { const bytes = Buffer.alloc(4); bytes.writeUInt32BE(value >>> 0); return bytes; };
        const i32 = value => { const bytes = Buffer.alloc(4); bytes.writeInt32BE(value); return bytes; };
        const u64 = value => { const bytes = Buffer.alloc(8); bytes.writeBigUInt64BE(value); return bytes; };
        const f32 = value => { const bytes = Buffer.alloc(4); bytes.writeFloatBE(value); return bytes; };
        const str = text => { const bytes = Buffer.from(text, "utf8"); return Buffer.concat([WorldWire._encodeCp(bytes.length + 1), bytes]); };
        const list = (entries, writeEntry) => Buffer.concat([WorldWire._encodeCp(entries.length + 1),
            ...entries.flatMap(entry => [u32(entry.cartIndex), u8(this.PRESENT), ...writeEntry(entry)])]);
        return Buffer.concat([
            u8(this.PRESENT), u8(this.PRESENT), u32(currency),
            list(items, item => [str(item.productKey), str(item.slotKey), ...item.colours.map(u32), u64(item.unknownWide), u32(item.unknownWord),
                i32(item.term), str(item.paymentText), u64(item.couponUid), u64(item.unknownTail)]),
            list(facePaintings, painting => [str(painting.itemKey), ...painting.values.map(u32)]),
            list(bodyPaintings, painting => [str(painting.itemKey), ...painting.values.map(u32)]),
            list(appearances, look => [u32(look.height), u32(look.bust), u32(look.faceShininess), u32(look.bodyShininess), u32(look.skin), u32(look.eye),
                str(look.eyebrowKey), u32(look.eyebrowColor), WorldWire._encodeCp(look.morphs.length + 1),
                ...look.morphs.flatMap(({ morph, magnitude }) => [u32(morph), f32(magnitude)]), ...look.unknownWords.map(i32), str(look.name), u8(look.unknownFlag)]),
        ]);
    }
}
