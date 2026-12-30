import { BlackWhiteColours } from "../Item/BlackWhiteColours.js";
/** @import { ItemClassTable } from "../../Repos/Db3/Tables/ItemClassTable.js" */
/** @import { EnchantTable } from "../../Repos/Db3/Tables/EnchantTable.js" */

/*
 * The temporary exchange without a market: a search is answered with listings made from exactly what was asked. Each searched
 * category that is an item class (with the searched enchant word as its PREFIX or SUFFIX attribute, when a word is given) is
 * offered at each of UNIT_PRICES gold, the whole stack of the class per listing, by one fixed seller. A listing of equipment
 * carries the class's CustomizeDefaultInfo Color1..6, else every channel black or white by its index; other items none. A buy takes unit price x pieces in gold and gives the listing's item.
 */
export class ExchangeReflect {
    static UNIT_PRICES = Object.freeze([100, 200, 300]);
    static SECONDS_LEFT = 604800;
    static SELLER_ID = 1n;
    static SELLER_NAME = "GM";
    static NO_COLOUR = 0xFFFFFFFF;
    static WIRE_COLOURS = 6;
    static DEFAULT_COLOUR_COLUMNS = Object.freeze(["color1", "color2", "color3", "color4", "color5", "color6"]);
    static MATERIAL_COLOUR = 0;
    static PREFIX_ATTRIBUTE = "PREFIX";
    static SUFFIX_ATTRIBUTE = "SUFFIX";
    static EXPIRE_ATTRIBUTE = "EXPIRE";
    static NO_EXPIRE_REMAINDER = -1;
    static BUY_MESSAGE_KEY = "GameUI_Heroes_TradeMessage_Buy_Console";
    static BUY_RESULT_OK = 0;
    static MS_PER_SECOND = 1000;

    /**
     * the listings of a search: per resolved category, one listing per unit price, ids from firstListingId on
     * @param {{ categories: string[], word: string, items: ItemClassTable[], enchants: EnchantTable[], nowMs: number, firstListingId: bigint,
     *   colourRules: { defaultColourByClass: Map<string, Record<string, any>>, equipInfosByClass: Map<string, object[]>, materialClasses: Set<string> } }} search
     * @returns {{ listingId: bigint, sellerId: bigint, sellerName: string, itemClass: string, itemKey: string, quantity: number,
     *   unitPrice: number, secondsLeft: number, attributes: string, colours: number[], expireInSeconds: number | null }[]}
     */
    static listingsOf({ categories, word, items, enchants, nowMs, firstListingId, colourRules }) {
        const enchant = word === "" ? null : enchants.find(row => row.enchant_key === word) ?? null;
        if (word !== "" && enchant === null) return [];
        const listings = [];
        for (const category of categories) {
            const info = items.find(row => row.item_class_key === category) ?? null;
            if (info === null) continue;
            const enchantAttribute = enchant === null ? [] : [[enchant.is_prefix ? ExchangeReflect.PREFIX_ATTRIBUTE : ExchangeReflect.SUFFIX_ATTRIBUTE, enchant.enchant_key]];
            const expireInSeconds = info.expire_in_seconds;
            const colours = ExchangeReflect.coloursOf(category, colourRules);
            // expiry shown on a listing = now + ExpireIn, in unix seconds
            const shownExpiry = expireInSeconds === null ? [] : [[ExchangeReflect.EXPIRE_ATTRIBUTE, `(${ExchangeReflect.NO_EXPIRE_REMAINDER})<${Math.floor(nowMs / ExchangeReflect.MS_PER_SECOND) + expireInSeconds}>`]];
            for (const unitPrice of ExchangeReflect.UNIT_PRICES) {
                listings.push({
                    listingId: firstListingId + BigInt(listings.length),
                    sellerId: ExchangeReflect.SELLER_ID,
                    sellerName: ExchangeReflect.SELLER_NAME,
                    itemClass: category,
                    itemKey: `${category}${enchantAttribute.map(([name, value]) => `[${name}:${value}]`).join("")}`,
                    quantity: info.max_stack,
                    unitPrice,
                    secondsLeft: ExchangeReflect.SECONDS_LEFT,
                    attributes: [...shownExpiry, ...enchantAttribute].map(([name, value]) => `${name}:${value}`).join(","),
                    colours: [...colours],
                    expireInSeconds,
                });
            }
        }
        return listings;
    }

    /**
     * a listing's 6 colours: equipment (an EquipItemInfo row) the class's CustomizeDefaultInfo Color1..6 when it has a row, else
     * BlackWhiteColours by channel index. A material with an EquipItemInfo row (a scroll): six 0. Other items: none
     * @param {string} itemClass
     * @param {{ defaultColourByClass: Map<string, Record<string, any>>, equipInfosByClass: Map<string, object[]>, materialClasses: Set<string> }} colourRules
     * @returns {number[]}
     */
    static coloursOf(itemClass, { defaultColourByClass, equipInfosByClass, materialClasses }) {
        if (!equipInfosByClass.has(itemClass)) return new Array(ExchangeReflect.WIRE_COLOURS).fill(ExchangeReflect.NO_COLOUR);
        if (materialClasses.has(itemClass)) return new Array(ExchangeReflect.WIRE_COLOURS).fill(ExchangeReflect.MATERIAL_COLOUR);
        const defaults = defaultColourByClass.get(itemClass);
        return defaults !== undefined ? ExchangeReflect.DEFAULT_COLOUR_COLUMNS.map(column => defaults[column] >>> 0) : BlackWhiteColours.colours();
    }

    /** the colours a bought listing's item takes: none when the listing shows none or only 0 @param {number[]} colours @returns {number[] | null} */
    static boughtColoursOf(colours) {
        const isUncoloured = colours.every(colour => colour >>> 0 === ExchangeReflect.NO_COLOUR) || colours.every(colour => colour === ExchangeReflect.MATERIAL_COLOUR);
        return isUncoloured ? null : colours;
    }

    /** @param {{ quantity: number }} listing @param {number} pieces @returns {boolean} */
    static isBuyable(listing, pieces) {
        return Number.isInteger(pieces) && pieces >= 1 && pieces <= listing.quantity;
    }
}
