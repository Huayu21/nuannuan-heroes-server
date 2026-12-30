/*
 * The gold market without a database: the table always lists one offer of 1000 lots at 30 hero coin a lot; a buy is
 * filled from it at once; a sell takes the lots' gold from the seller at once and completes SALE_COMPLETION_MS later with a
 * type-47 sale mail carrying the proceeds as a hero coin item. One lot = GOLD_PER_LOT gold. No one's sell orders are kept.
 */
export class GoldMarketSimulation {
    // placeholder: the listed offer's id (any fixed id; real ids are per posting)
    static OFFER_ID = 1n;
    static LOTS = 1000;
    static PRICE_HERO_COIN = 30;
    // placeholder: the listed offer's time left in seconds (a real offer counts down from the posting's duration; 1440 minutes)
    static SECONDS_REMAINING = 86_400;
    static GOLD_PER_LOT = 5_000_000;
    static SALE_FEE_PERCENT = 10;
    // placeholder: the gold a sell posting costs besides its lots (not known)
    static REGISTRATION_FEE_GOLD = 0;
    static SALE_COMPLETION_MS = 1000;
    // the sale mail attachment's charge type
    static SALE_CHARGE_TYPE = 218;
    static SALE_ITEM_CLASS = "gold_2nd";
    static GOLD_ITEM_CLASS = "gold";

    /** @returns {{ offerId: bigint, lotsRemaining: number, priceHeroCoin: number, secondsRemaining: number }[]} the table */
    static offers() {
        return [{ offerId: GoldMarketSimulation.OFFER_ID, lotsRemaining: GoldMarketSimulation.LOTS, priceHeroCoin: GoldMarketSimulation.PRICE_HERO_COIN, secondsRemaining: GoldMarketSimulation.SECONDS_REMAINING }];
    }

    /** @param {{ offerId: bigint, lots: number }[]} asks @returns {{ lots: number, cost: bigint } | null} null = an ask the table cannot fill */
    static buyOf(asks) {
        if (asks.length === 0) return null;
        if (asks.some(ask => ask.offerId !== GoldMarketSimulation.OFFER_ID || ask.lots < 1)) return null;
        const lots = asks.reduce((sum, ask) => sum + ask.lots, 0);
        if (lots > GoldMarketSimulation.LOTS) return null;
        // cost = price per lot x lots
        return { lots, cost: BigInt(GoldMarketSimulation.PRICE_HERO_COIN) * BigInt(lots) };
    }

    /** @param {number} lots @returns {number} the gold of the lots */
    static goldOf(lots) {
        // gold = GOLD_PER_LOT x lots
        return GoldMarketSimulation.GOLD_PER_LOT * lots;
    }

    /** @param {number} lots @returns {number} what a sell posting takes from the seller */
    static sellGoldOf(lots) {
        // gold of the lots + the registration fee
        return GoldMarketSimulation.goldOf(lots) + GoldMarketSimulation.REGISTRATION_FEE_GOLD;
    }

    /** @param {number} price hero coin a lot @param {number} lots @returns {number} what the seller receives */
    static proceedsOf(price, lots) {
        // price x lots - floor(price x lots x 10 / 100)
        const total = price * lots;
        return total - Math.floor(total * GoldMarketSimulation.SALE_FEE_PERCENT / 100);
    }

    /** @param {number} proceeds @returns {string} the sale mail attachment's item key */
    static saleAttachmentKeyOf(proceeds) {
        return `${GoldMarketSimulation.SALE_ITEM_CLASS}[VALUE:${proceeds}][CHARGETYPE:${GoldMarketSimulation.SALE_CHARGE_TYPE}]`;
    }
}
