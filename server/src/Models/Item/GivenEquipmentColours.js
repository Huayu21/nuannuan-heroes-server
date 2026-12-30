import { BlackWhiteColours } from "./BlackWhiteColours.js";

// -1 as the colours carry it, signed or unsigned
const NO_COLOUR = 0xFFFFFFFF;
// an avatar weapon given no colours (db3 has none for any of its looks) gets one grey (RGB 128) set, laid out as a costume
// row's colours: three colours, then 0
const AVATAR_WEAPON_CATEGORY = "AVATAR_WEAPON";
const AVATAR_WEAPON_GREY = 0x808080;
const AVATAR_WEAPON_COLOURS = Object.freeze([AVATAR_WEAPON_GREY, AVATAR_WEAPON_GREY, AVATAR_WEAPON_GREY, 0, 0, 0]);
const CRAFTED_OR_TRADED_COLOURS = Object.freeze(BlackWhiteColours.colours());

/** @param {number[] | null} colours @returns {boolean} null or every colour -1 */
function isUncoloured(colours) {
    return colours === null || colours.every(colour => colour >>> 0 === NO_COLOUR);
}

export class GivenEquipmentColours {
    /**
     * the colour set a gained piece of equipment gets: the colours given, the grey set for an avatar weapon given none (null or
     * every colour -1), null = no colour set
     * @param {string} category ItemClassInfo category
     * @param {number[] | null} colours Color1..6 as db3 stores them, null = none
     * @returns {readonly number[] | null}
     */
    static setOf(category, colours) {
        return category === AVATAR_WEAPON_CATEGORY && isUncoloured(colours) ? AVATAR_WEAPON_COLOURS : colours;
    }

    /**
     * the colours given to an item made by a craft commission order, bought at the exchange or bought uncoloured at an NPC shop: none
     * for an avatar weapon (setOf gives it the grey set), BlackWhiteColours for anything else (GainedItems.grantOf keeps it on
     * equipment only)
     * @param {string} category ItemClassInfo category
     * @returns {readonly number[] | null}
     */
    static ofCraftedOrTraded(category) {
        return category === AVATAR_WEAPON_CATEGORY ? null : CRAFTED_OR_TRADED_COLOURS;
    }

    /**
     * the colours given to an item drawn from a random box recipe row: the row's colours when it carries any, ofCraftedOrTraded
     * when it carries none (null or every colour -1)
     * @param {string} category ItemClassInfo category
     * @param {number[] | null} colours the row's Color1..6 as db3 stores them, null = none
     * @returns {readonly number[] | null}
     */
    static ofRandomBoxRow(category, colours) {
        return isUncoloured(colours) ? GivenEquipmentColours.ofCraftedOrTraded(category) : colours;
    }
}
