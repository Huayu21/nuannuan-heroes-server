import { DyeColourOffers } from "./DyeColourOffers.js";
import { ExchangeReflect } from "./ExchangeReflect.js";
/** @import { TradeBoardItemClassTable } from "../../Repos/Db3/Tables/TradeBoardItemClassTable.js" */

// the trade board batch query's rows (owner ruling 2026-12-15): the asked item classes, or with none asked the classes named by the
// searched name; the keywords and their filters take no part; a dye class shows the lower bound of the searched colour, else RGB 0
export class TradeBoardBatchQuery {
    static ITEM_NAME_TOKEN_PREFIX = "HEROES_ITEM_NAME_";
    static SUB_KEY = "";
    static NO_SEARCHED_COLOUR = 0;

    /**
     * @param {{ options: string[], chosenName: string, filters: { key: string, value: string }[], tradeItems: TradeBoardItemClassTable[], textByToken: Map<string, string>,
     *   colourRules: { defaultColourByClass: Map<string, Record<string, any>>, equipInfosByClass: Map<string, object[]>, materialClasses: Set<string> } }} query
     * @returns {{ itemClass: string, subKey: string, requiredLevel: number, listingCount: number, minPrice: number, rarity: number, colours: number[] }[]}
     */
    static rowsOf({ options, chosenName, filters, tradeItems, textByToken, colourRules }) {
        const asked = options.length > 0
            ? options.map(itemClass => tradeItems.find(row => row.item_class_key === itemClass) ?? null).filter(row => row !== null)
            : tradeItems.filter(row => chosenName !== "" && textByToken.get(this.ITEM_NAME_TOKEN_PREFIX + row.item_class_key.toUpperCase()) === chosenName);
        const dyeColour = DyeColourOffers.searchedColourOf(filters) ?? this.NO_SEARCHED_COLOUR;
        return asked.map(row => ({
            itemClass: row.item_class_key,
            subKey: this.SUB_KEY,
            requiredLevel: row.required_level,
            listingCount: ExchangeReflect.UNIT_PRICES.length,
            minPrice: Math.min(...ExchangeReflect.UNIT_PRICES),
            rarity: row.rarity,
            colours: DyeColourOffers.isDyeClass(row.item_class_key)
                ? DyeColourOffers.dyeColoursOf(dyeColour).map(channelColour => DyeColourOffers.wireBgrOf(channelColour))
                : ExchangeReflect.coloursOf(row.item_class_key, colourRules),
        }));
    }
}
