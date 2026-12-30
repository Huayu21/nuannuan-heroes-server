import { ColourDyeMaking } from "../Dye/ColourDyeMaking.js";
import { ItemDye } from "../Dye/ItemDye.js";
import { DyePalette } from "../Dye/DyePalette.js";
import { ItemAttributes } from "../Item/ItemAttributes.js";
import { ExchangeReflect } from "./ExchangeReflect.js";
/** @import { ItemClassTable } from "../../Repos/Db3/Tables/ItemClassTable.js" */
/** @import { TradeBoardItemClassTable } from "../../Repos/Db3/Tables/TradeBoardItemClassTable.js" */

export class DyeColourOffers {
    static COLOUR_FILTER_CHANNELS = Object.freeze(["COLOR1R", "COLOR1G", "COLOR1B"]);
    static COLOUR_FILTER_VALUE = /^\d{1,3}$/;
    static MAX_CHANNEL = 0xFF;
    static MAX_COLOUR = 0xFFFFFF;
    static DYE_COLOUR_CHANNELS = 3;
    static UNDYED_CHANNEL_COLOUR = 0;
    static UNSPECIFIED_COLOUR = 0x191919;
    static VALUE_ATTRIBUTE = "VALUE";
    static BUY_WINDOW_ITEM_CLASS = DyePalette.AVATAR_COLOUR;
    static BUY_WINDOW_PRICE_INDEX = 0;
    static DYES_BOUGHT = 1;
    static IS_BOUGHT_DYE_BOUND = false;
    static BUY_DESCRIPTOR_UNKNOWN1 = "/0/00.0.1";
    static OFFER_UID_SPACE = 1n;
    static OFFER_UID_SPACE_SHIFT = 56n;
    static ASKED_SLOT_SHIFT = 52n;
    static ASKED_SLOT_MASK = 0xFn;
    static SEARCH_SLOT = 0;
    static CLASS_INDEX_SHIFT = 32n;
    static CLASS_INDEX_MASK = 0xFFFFFn;
    static PRICE_INDEX_SHIFT = 24n;
    static PRICE_INDEX_MASK = 0xFFn;
    static COLOUR_MASK = 0xFFFFFFn;
    static CATEGORY_PAGE_SUB_KEY = "";

    /**
     * the searched colour: per channel its one value, or the lower bound of the range it was given
     * @param {{ key: string, value: string }[]} filters
     * @returns {number | null}
     */
    static searchedColourOf(filters) {
        const colourFilters = filters.filter(filter => this.COLOUR_FILTER_CHANNELS.includes(filter.key));
        if (colourFilters.length === 0) return null;
        const [r, g, b] = this.COLOUR_FILTER_CHANNELS.map(channelName => {
            const values = colourFilters.filter(filter => filter.key === channelName).map(filter => filter.value);
            if (values.length === 0 || values.some(value => typeof value !== "string" || !this.COLOUR_FILTER_VALUE.test(value) || Number(value) > this.MAX_CHANNEL)) {
                throw new Error(`dye colour search: ${channelName} = ${JSON.stringify(values)}`);
            }
            return Math.min(...values.map(Number));
        });
        return ColourDyeMaking.colourOf(r, g, b);
    }

    /** a dye ampoule class (equipment or avatar dye) @param {string} itemClass */
    static isDyeClass(itemClass) {
        return [...ItemDye.EQUIPMENT_DYE_PREFIXES, ...ItemDye.AVATAR_DYE_PREFIXES].some(prefix => itemClass.startsWith(prefix));
    }

    /** @param {number} colour @returns {number[]} */
    static dyeColoursOf(colour) {
        return Array.from({ length: ItemAttributes.WIRE_COLOURS }, (_, channel) => (channel < this.DYE_COLOUR_CHANNELS ? colour : this.UNDYED_CHANNEL_COLOUR));
    }

    /**
     * @param {number} classIndex @param {number} priceIndex @param {number} colour
     * @param {number} askedSlot the asked colour's place in a lookup, so equal colours asked twice are two offers
     * @returns {bigint}
     */
    static offerUidOf(classIndex, priceIndex, colour, askedSlot) {
        if (!Number.isInteger(colour) || colour < 0 || colour > this.MAX_COLOUR) throw new RangeError(`dye offer: colour ${colour}`);
        if (!Number.isInteger(askedSlot) || askedSlot < 0 || BigInt(askedSlot) > this.ASKED_SLOT_MASK) throw new RangeError(`dye offer: asked slot ${askedSlot}`);
        // offer uid = space << 56 | asked slot << 52 | item class index << 32 | unit price index << 24 | colour
        return (this.OFFER_UID_SPACE << this.OFFER_UID_SPACE_SHIFT) | (BigInt(askedSlot) << this.ASKED_SLOT_SHIFT) | (BigInt(classIndex) << this.CLASS_INDEX_SHIFT)
            | (BigInt(priceIndex) << this.PRICE_INDEX_SHIFT) | BigInt(colour);
    }

    /**
     * @param {ItemClassTable[]} items @param {number} classIndex @param {number} priceIndex @param {number} colour @param {number} askedSlot
     * @returns {{ listingId: bigint, itemClass: string, unitPrice: number, colour: number }}
     */
    static _offer(items, classIndex, priceIndex, colour, askedSlot) {
        return { listingId: this.offerUidOf(classIndex, priceIndex, colour, askedSlot), itemClass: items[classIndex].item_class_key, unitPrice: ExchangeReflect.UNIT_PRICES[priceIndex], colour };
    }

    /**
     * @param {bigint} listingId @param {ItemClassTable[]} items
     * @returns {{ listingId: bigint, itemClass: string, unitPrice: number, colour: number } | null}
     */
    static offerOf(listingId, items) {
        if (listingId >> this.OFFER_UID_SPACE_SHIFT !== this.OFFER_UID_SPACE) return null;
        const classIndex = Number((listingId >> this.CLASS_INDEX_SHIFT) & this.CLASS_INDEX_MASK);
        const priceIndex = Number((listingId >> this.PRICE_INDEX_SHIFT) & this.PRICE_INDEX_MASK);
        const colour = Number(listingId & this.COLOUR_MASK);
        const askedSlot = Number((listingId >> this.ASKED_SLOT_SHIFT) & this.ASKED_SLOT_MASK);
        if (classIndex >= items.length || priceIndex >= ExchangeReflect.UNIT_PRICES.length) return null;
        return this._offer(items, classIndex, priceIndex, colour, askedSlot);
    }

    /**
     * @param {{ categories: string[], items: ItemClassTable[], colour: number }} search
     * @returns {{ listingId: bigint, sellerId: bigint, sellerName: string, itemClass: string, quantity: number, unitPrice: number,
     *   secondsLeft: number, attributes: string, colours: number[] }[]}
     */
    static searchListingsOf({ categories, items, colour }) {
        const listings = [];
        for (const category of categories) {
            const classIndex = items.findIndex(row => row.item_class_key === category);
            if (classIndex === -1) continue;
            ExchangeReflect.UNIT_PRICES.forEach((_, priceIndex) => {
                const offer = this._offer(items, classIndex, priceIndex, colour, this.SEARCH_SLOT);
                listings.push({
                    listingId: offer.listingId,
                    sellerId: ExchangeReflect.SELLER_ID,
                    sellerName: ExchangeReflect.SELLER_NAME,
                    itemClass: offer.itemClass,
                    quantity: items[classIndex].max_stack,
                    unitPrice: offer.unitPrice,
                    secondsLeft: ExchangeReflect.SECONDS_LEFT,
                    attributes: `${this.VALUE_ATTRIBUTE}:${colour}`,
                    colours: this.dyeColoursOf(colour),
                });
            });
        }
        return listings.toSorted((a, b) => a.unitPrice - b.unitPrice);
    }

    /**
     * the trade board category page at a colour: one row per dye class of the board's category (TradeCategory / TradeCategorySub),
     * its listings those the colour search offers (one per unit price), its colours the dye's colours in the wire's BGR order
     * @param {{ board: string, category: string, tradeItems: TradeBoardItemClassTable[], colour: number }} page
     * @returns {{ itemClass: string, subKey: string, requiredLevel: number, listingCount: number, minPrice: number, rarity: number, colours: number[] }[]}
     */
    static categoryPageRowsOf({ board, category, tradeItems, colour }) {
        return tradeItems
            .filter(row => row.trade_category === board && row.trade_category_sub === category && this.isDyeClass(row.item_class_key))
            .map(row => ({
                itemClass: row.item_class_key,
                subKey: this.CATEGORY_PAGE_SUB_KEY,
                requiredLevel: row.required_level,
                listingCount: ExchangeReflect.UNIT_PRICES.length,
                minPrice: Math.min(...ExchangeReflect.UNIT_PRICES),
                rarity: row.rarity,
                colours: this.dyeColoursOf(colour).map(channelColour => this.wireBgrOf(channelColour)),
            }));
    }

    /** @param {number} rgb @returns {number} */
    static wireBgrOf(rgb) {
        // bgr = B << 16 | G << 8 | R, from rgb = R << 16 | G << 8 | B
        return (((rgb & 0xFF) << 16) | (rgb & 0xFF00) | ((rgb >>> 16) & 0xFF)) >>> 0;
    }

    /**
     * @param {ItemClassTable[]} items @param {number} colour @param {number} askedSlot
     * @returns {{ listingId: bigint, itemClass: string, unitPrice: number, colour: number } | null}
     */
    static buyWindowOfferOf(items, colour, askedSlot) {
        const classIndex = items.findIndex(row => row.item_class_key === this.BUY_WINDOW_ITEM_CLASS);
        return classIndex === -1 ? null : this._offer(items, classIndex, this.BUY_WINDOW_PRICE_INDEX, colour, askedSlot);
    }

    /** @param {number} colour @returns {{ color_sets: number[][], color_set_idx: number, stored_value: string }} */
    static boughtDyeValOf(colour) {
        return { color_sets: [this.dyeColoursOf(colour)], color_set_idx: 0, stored_value: String(colour) };
    }

    /** @param {{ itemClass: string, colour: number }} offer @returns {string} */
    static boughtDescriptorOf({ itemClass, colour }) {
        const shownColours = this.dyeColoursOf(colour).slice(0, this.DYE_COLOUR_CHANNELS).map(channelColour => `.${channelColour}`).join("");
        return `${itemClass}[${this.VALUE_ATTRIBUTE}:${colour}]${shownColours}${this.BUY_DESCRIPTOR_UNKNOWN1}`;
    }
}
