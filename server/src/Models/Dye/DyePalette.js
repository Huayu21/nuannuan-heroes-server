import { EquipPart } from "../Names.js";


export class DyePalette {
    static AVATAR_COLOUR = "dye_color_avatar_avatarcolor";
    static CASH = "dye_color_cash";

    static _OF = new Map([
        [this.AVATAR_COLOUR, { coloursHex: "81243b00".repeat(5) + "81243b", head: "01000000010000010000000000005d14200000000100" }],
        [this.CASH, { coloursHex: "79156e00".repeat(3), head: "01000000010000003e000000000007a1200000000100" }],
    ]);

    /** @param {string} effectCode @returns {{ coloursHex: string, head: string } | null} */
    static of(effectCode) {
        return this._OF.get(effectCode) ?? null;
    }

    /** the palette colour as an rgb int, for painting items */
    static colourOf(effectCode) {
        const palette = this.of(effectCode);
        return palette === null ? null : Number.parseInt(palette.coloursHex.slice(0, 6), 16);
    }

    static scopeOf(effectCode, worn) {
        const P = EquipPart;
        const parts = effectCode === this.AVATAR_COLOUR
            ? [P.avatar_head, P.avatar_upper, P.avatar_lower, P.avatar_hand, P.avatar_leg, P.avatar_weapon, P.avatar_rear, P.avatar_tail]
            : [P.right_hand, P.left_hand, P.head, P.upper, P.lower, P.hand, P.leg];
        const partSet = new Set(parts);
        return worn.filter(row => partSet.has(row.part));
    }

    /**
     * the item with the dye colour over the three visible channels of its in-use colour set
     * @param {{ id: bigint, val: object }} item
     * @param {number} colour
     */
    static painted(item, colour) {
        const sets = item.val.color_sets ?? [];
        const idx = item.val.color_set_idx ?? 0;
        const set = [...(sets[idx] ?? [0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0x00000000])];
        while (set.length < 5) set.push(0x00000000);
        set[0] = colour;
        set[1] = colour;
        set[2] = colour;
        const colorSets = [...sets];
        while (colorSets.length < idx + 1) colorSets.push(null);
        colorSets[idx] = set;
        return { ...item, val: { ...item.val, color_sets: colorSets } };
    }
}
