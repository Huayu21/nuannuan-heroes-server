import { ItemAttributes } from "../Item/ItemAttributes.js";
/** @import { DyeablePartsTable } from "../../Repos/Db3/Tables/DyeablePartsTable.js" */

const AVATAR_CATEGORY_PREFIX = "AVATAR";
const DYE_COLOUR_CHANNEL = 0;
const DEFAULT_COLOUR_COLUMNS = ["color1", "color2", "color3", "color4", "color5", "color6"];

// An item's colour sets (COLOR_EX_0..4): the set in use (color_set_idx), a set that does not exist yet starting from the
// item's CustomizeDefaultInfo colours, a part of a set dyed with the colour a dye ampoule carries.
export class ItemDye {
    // a colour slot index under 5
    static MAX_COLOR_SLOTS = 5;
    // DyeableParts channel1..5; the first 3 are the primary colours, 4-5 the extended ones (EquipItemInfo.UseExColor)
    static DYE_PARTS = 5;
    static PRIMARY_DYE_PARTS = 3;
    // the colour of a new set when the item has no CustomizeDefaultInfo row
    static NO_DEFAULT_COLOUR = 0x808080;
    static INNER_SET_PARTS = 5;
    static NO_INNER_COLOUR = 0;
    // the ampoule classes (prefixes) that dye equipment and avatars
    static EQUIPMENT_DYE_PREFIXES = Object.freeze(["dye_color_cash"]);
    static AVATAR_DYE_PREFIXES = Object.freeze(["dye_color_avatar_avatarcolor", "dye_color_select_avatarcolor"]);

    /** @param {string} category items.category */
    static isAvatarCategory(category) {
        return category.startsWith(AVATAR_CATEGORY_PREFIX);
    }

    /** the ampoule dyes an item of the category @param {string} dyeItemClass @param {string} targetCategory */
    static dyesCategory(dyeItemClass, targetCategory) {
        const prefixes = this.isAvatarCategory(targetCategory) ? this.AVATAR_DYE_PREFIXES : this.EQUIPMENT_DYE_PREFIXES;
        return prefixes.some(prefix => dyeItemClass.startsWith(prefix));
    }

    /**
     * the part (0-based) is dyeable on a dyeable item: its DyeableParts row (most items have none) limits the parts to the channels
     * it marks 1; without one, the 3 primary parts, and parts 4-5 too when the item uses the extended colours (EquipItemInfo.UseExColor)
     * @param {DyeablePartsTable | undefined} dyeableParts @param {number} partIndex @param {boolean} usesExtendedColours
     */
    static isDyeablePart(dyeableParts, partIndex, usesExtendedColours) {
        if (dyeableParts !== undefined) return partIndex < this.DYE_PARTS && dyeableParts.channels[partIndex] === 1;
        return partIndex < (usesExtendedColours ? this.DYE_PARTS : this.PRIMARY_DYE_PARTS);
    }

    /**
     * the set a missing colour set starts as: the item's CustomizeDefaultInfo Color1..Color6, else all NO_DEFAULT_COLOUR
     * @param {Record<string, number> | undefined} defaultColours a CustomizeDefaultInfo row @returns {number[]}
     */
    static newSetOf(defaultColours) {
        if (defaultColours === undefined) return Array(ItemAttributes.WIRE_COLOURS).fill(this.NO_DEFAULT_COLOUR);
        return DEFAULT_COLOUR_COLUMNS.map(column => defaultColours[column]);
    }

    /** the item's sets as they are stored, every missing set up to the slot added as the new set @param {object} val items.val @param {number[]} newSet */
    static setsUpTo(val, colorSlotIndex, newSet) {
        const sets = [...(val.color_sets ?? [])];
        while (sets.length <= colorSlotIndex) sets.push(null);
        return sets.map((set, index) => (set === null && index <= colorSlotIndex ? [...newSet] : set));
    }

    /** the val with the slot's set in use @param {object} val items.val @param {number[]} newSet @returns {object} */
    static withColorSlot(val, colorSlotIndex, newSet) {
        return { ...val, color_sets: this.setsUpTo(val, colorSlotIndex, newSet), color_set_idx: colorSlotIndex };
    }

    /** the val with one part of the slot's set dyed, the slot's set in use @param {object} val items.val @param {number[]} newSet @returns {object} */
    static dyed(val, colorSlotIndex, partIndex, colour, newSet) {
        const sets = this.setsUpTo(val, colorSlotIndex, newSet);
        sets[colorSlotIndex] = sets[colorSlotIndex].map((current, part) => (part === partIndex ? colour : current));
        return { ...val, color_sets: sets, color_set_idx: colorSlotIndex };
    }

    /**
     * the val with the colours over the first parts of its inner colour set in use (cinner_color_sets), its other parts and sets as they are
     * @param {object} val items.val @param {number[]} colours @returns {object}
     */
    static withInnerColoursInUse(val, colours) {
        const colorSlotIndex = val.color_set_idx ?? 0;
        const sets = [...(val.cinner_color_sets ?? [])];
        while (sets.length <= colorSlotIndex) sets.push(null);
        const set = [...(sets[colorSlotIndex] ?? Array(this.INNER_SET_PARTS).fill(this.NO_INNER_COLOUR))];
        colours.forEach((colour, partIndex) => { set[partIndex] = colour >>> 0; });
        sets[colorSlotIndex] = set;
        return { ...val, cinner_color_sets: sets };
    }

    /** the val without the inner colour set in use, no cinner_color_sets left when no set is left @param {object} val items.val @returns {object} */
    static withoutInnerColoursInUse(val) {
        const colorSlotIndex = val.color_set_idx ?? 0;
        const sets = (val.cinner_color_sets ?? []).map((set, index) => (index === colorSlotIndex ? null : set));
        const { cinner_color_sets: _, ...rest } = val;
        return sets.some(set => set !== null) ? { ...rest, cinner_color_sets: sets } : rest;
    }

    /** the rgb a dye ampoule carries (its first set's first colour, else its stored VALUE), null when it carries none @param {object} dyeVal items.val */
    static colourOf(dyeVal) {
        const colour = dyeVal.color_sets?.[0]?.[DYE_COLOUR_CHANNEL] ?? (dyeVal.stored_value === undefined ? undefined : Number(dyeVal.stored_value));
        return colour === undefined || !Number.isInteger(colour) ? null : colour & ItemAttributes.COLOUR_RGB;
    }
}
