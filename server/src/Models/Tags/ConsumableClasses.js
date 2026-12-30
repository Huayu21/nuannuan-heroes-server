import { Tag } from "./Tag.js";

// (the consumable item classes the client's potion / repair quick-buy UI knows: feathers, life potions,
// repair kits and their gift / cash / term variants; right after the account wallet)
export class ConsumableClasses extends Tag {
    static GUID = "FA29DE15ACB63D32A3C5766EF08D7DE8";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static CLASSES = Object.freeze([
        "phoenix_feather_base",
        "life_potion_cash_lvl1_base",
        "life_potion_lvl1_base",
        "life_potion_lvl2_base",
        "life_potion_lvl3_base",
        "life_potion_cash_party_lvl1_base",
        "life_potion_plus_cash_lvl1_base",
        "repair_kit_lvl2_base",
        "life_potion_cash_lvl1_exchange_zhcn",
        "life_potion_cash_lvl1_term",
        "life_potion_cash_lvl1_term_zhcn",
        "life_potion_cash_lvl1_zhcn",
        "life_potion_lvl0",
        "life_potion_plus_cash_lvl1_term",
        "life_potion_plus_cash_lvl1_term_5day",
        "life_potion_todaymission",
        "party_resurrection_feather",
        "party_resurrection_feather_gift2",
        "phoenix_feather_lvl0",
        "repair_kit_lvl0",
        "repair_kit_lvl1",
        "repair_kit_lvl1_gift",
        "repair_kit_lvl3",
        "repair_kit_lvl3_gift",
    ]);

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this.ROUTE, this._u8(this.PRESENT), this._cp(this.CLASSES.length + 1), ...this.CLASSES.map(key => this._str(key))]));
    }
}
