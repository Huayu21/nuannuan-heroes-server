import { GearSelectSlots } from "./GearSelectSlots.js";
/** @import { ItemTuningLineTable } from "../../Repos/Db3/Tables/ItemTuningLineTable.js" */
/** @import { ItemTuningMaterialTable } from "../../Repos/Db3/Tables/ItemTuningMaterialTable.js" */
/** @import { AbilityChangeTable } from "../../Repos/Db3/Tables/AbilityChangeTable.js" */

const NO_ORDER = 0;

// An item's tuning (refine, items.val refine_stats by stat, refine_order = the item's TUNING_ORDER, its stage): every try is a basic
// success and nothing is gated (no enhance level, no stage, no cap refusal), each asked line raised by its step per
// try up to its cap, its materials taken per try.
export class ItemTuning {
    /**
     * the tuning of the asked lines of the item's group; a line of a later stage moves the item to that stage (TUNING_ORDER n counts
     * every lower stage at its cap and lists only its own stats: StatFormula addRefine); a line at its cap stays there
     * @param {object} val items.val @param {string} groupKey ItemTuningGroupInfo.TuningGroup @param {{ tuningId: number, count: number }[]} asked
     * @param {ItemTuningLineTable[]} lines @param {ItemTuningMaterialTable[]} materials
     * @returns {{ refusal: string } | { refusal: null, val: object, costs: Map<string, number>, outcomes: { tuningId: number, count: number }[] }}
     */
    static planOf(val, groupKey, asked, lines, materials) {
        let order = Number(val.refine_order ?? NO_ORDER);
        let stats = { ...(val.refine_stats ?? {}) };
        const groupLines = lines.filter(row => row.tuning_group_key === groupKey);
        const costs = new Map();
        const outcomes = [];
        for (const { tuningId, count } of asked.filter(entry => entry.count > 0)) {
            const line = groupLines.find(row => row.tuning_id === tuningId) ?? null;
            if (line === null) return { refusal: `line ${tuningId} is not of group ${groupKey}` };
            if (line.line_order > order) {
                order = line.line_order;
                stats = {};
            }
            const old = stats[line.stat_key] ?? 0;
            // value = min(old + step x tries, cap)
            stats[line.stat_key] = Math.min(old + line.increase_value * count, line.increase_value_max);
            for (const material of materials.filter(row => row.tuning_material_id === line.tuning_material_id)) {
                // cost = per-try quantity x tries
                costs.set(material.item_class_key, (costs.get(material.item_class_key) ?? 0) + material.quantity * count);
            }
            outcomes.push({ tuningId, count });
        }
        if (outcomes.length === 0) return { refusal: "no line asked" };
        const tunedVal = order === NO_ORDER ? { ...val, refine_stats: stats } : { ...val, refine_order: String(order), refine_stats: stats };
        return { refusal: null, val: GearSelectSlots.withSelection(tunedVal), costs, outcomes };
    }

    /**
     * an ability change (owner ruling 2026-12-07): the item's ability set to one its tuning group may change to, the
     * change's material group taken once, no line raised
     * @param {object} val items.val @param {string} groupKey ItemTuningGroupInfo.TuningGroup @param {number} abilityId AbilityClassInfo.ID
     * @param {AbilityChangeTable[]} abilityChanges @param {ItemTuningMaterialTable[]} materials
     * @returns {{ refusal: string } | { refusal: null, val: object, costs: Map<string, number>, outcomes: { tuningId: number, count: number }[] }}
     */
    static abilityChangePlanOf(val, groupKey, abilityId, abilityChanges, materials) {
        const change = abilityChanges.find(row => row.tuning_group_key === groupKey && row.ability_id === abilityId) ?? null;
        if (change === null) return { refusal: `ability ${abilityId} is not a change of group ${groupKey}` };
        const costs = new Map();
        for (const material of materials.filter(row => row.tuning_material_id === change.tuning_material_id)) {
            costs.set(material.item_class_key, (costs.get(material.item_class_key) ?? 0) + material.quantity);
        }
        return { refusal: null, val: { ...val, ability: abilityId }, costs, outcomes: [] };
    }

    /**
     * what pays the costs: per material class, the stacks the ask placed first, then the other held stacks of the class (worn items
     * left out); null when a class falls short
     * @param {Map<string, number>} costs @param {{ id: bigint, val: object }[]} held @param {bigint[]} placedUids
     * @returns {{ item: { id: bigint, val: object }, pieces: number }[] | null}
     */
    static paymentsOf(costs, held, placedUids) {
        const placed = new Set(placedUids.map(String));
        const payments = [];
        for (const [itemClassKey, due] of costs) {
            const stacks = held.filter(item => item.val.item_class_key === itemClassKey).toSorted((a, b) => Number(placed.has(String(b.id))) - Number(placed.has(String(a.id))));
            let left = due;
            for (const item of stacks) {
                if (left === 0) break;
                const taken = Math.min(left, item.val.quantity);
                payments.push({ item, pieces: taken });
                left -= taken;
            }
            if (left > 0) return null;
        }
        return payments;
    }
}
