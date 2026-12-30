/** @import { FeatureTable } from "../../Repos/Db3/Tables/FeatureTable.js" */

// a saved outfit slot worn from the dress room: the cooldown between two selects (db3 FeatureMatrix), the toast and the order of
// the item / look / stat answers after it
export class OutfitSlotSelect {
    static COOLDOWN_FEATURE = "DressAppearanceSelectCooldownSec";
    static SELECTED_MESSAGE_KEY = "GameUI_Heroes_DressRoom_SelectSlot_By_User";
    static SECOND_MS = 1000;

    /** @param {FeatureTable[]} features @returns {number} the boot language's cooldown in ms */
    static cooldownMsOf(features) {
        const value = features.find(row => row.feature === this.COOLDOWN_FEATURE)?.value ?? null;
        if (value === null || value === "") throw new Error(`FeatureMatrix ${this.COOLDOWN_FEATURE}: no value for the boot language`);
        return Number(value) * this.SECOND_MS;
    }

    /** @param {number | null} selectedAtMs the last select, null = none @param {number} now unix ms @param {number} cooldownMs @returns {boolean} */
    static isCoolingDown(selectedAtMs, now, cooldownMs) {
        return selectedAtMs !== null && now - selectedAtMs < cooldownMs;
    }

    /** the toast's {0} slot number and {1} slot name @param {{ slot: number, name: string }} outfit @returns {string[]} */
    static messageArgs(outfit) {
        return [String(outfit.slot), outfit.name];
    }

    /**
     * the answers after the toast: the changed items, the worn parts, the quick slots, the look (again when items went back to the bag),
     * the stats, the synthesis
     * @template T
     * @param {{ upsert: T, worn: T, quickSlots: T, look: T, hasLeaving: boolean, stats: T, synthesis: T }} frames
     * @returns {T[]}
     */
    static answerFrames({ upsert, worn, quickSlots, look, hasLeaving, stats, synthesis }) {
        return [upsert, worn, quickSlots, look, ...(hasLeaving ? [look] : []), stats, synthesis];
    }
}
