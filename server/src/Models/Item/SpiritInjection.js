import { GearSelectSlots } from "./GearSelectSlots.js";
/** @import { EquipItemTable } from "../../Repos/Db3/Tables/EquipItemTable.js" */
/** @import { SpiritInjectionPoolTable } from "../../Repos/Db3/Tables/SpiritInjectionPoolTable.js" */

const SECOND_SLOT = 1;
const EMPTY_STAT = "EMPTY";
// the stats a wash can move, as db3 and the wire name them, with the EquipItemInfo column of each
const STAT_COLUMNS = Object.freeze({
    STR: "str", DEX: "dex", INT: "int", WILL: "will", ATK: "atk", MATK: "matk", DEF: "def", HP: "hp", STAMINA: "stamina",
    Critical: "critical", Balance: "balance", ATK_Speed: "atk_speed", Res_Critical: "res_critical",
});
// SimulationSpiritInjectionInfo.EquipPart of an item category
const EQUIP_PART_BY_CATEGORY = Object.freeze({
    WEAPON: 1, SHIELD: 2, LARGESHIELD: 2, CASTLET: 2, SPELLBOOK: 2, GRANDTARGE: 2,
    HELM: 4, TUNIC: 5, PANTS: 6, GLOVES: 7, BOOTS: 8, RING: 11, EARRING: 13, BELT: 14, CHARM: 15, NECKLACE: 19,
});
// the largest move of a stat no Simulation row of the part names
const OBSERVED_TOP = Object.freeze({
    STR: 3, DEX: 3, INT: 3, WILL: 3, HP: 25, STAMINA: 2, DEF: 100, ATK: 170, MATK: 170, Critical: 3, Balance: 3, ATK_Speed: 2, Res_Critical: 2,
});
const OWN_STAT_WEIGHT = 3;
const OTHER_STAT_WEIGHT = 1;
const ALL_CLASSES = "all";
const MELEE_ROWS = "str";
const MAGIC_ROWS = "int";

// An item's spirit injection slots (items.val spirit_slots: slot 1, slot 2 as { stat, amount }) and a wash's roll. Every wash
// succeeds; only the stat and its amount are random.
export class SpiritInjection {
    static SECOND_SLOT = SECOND_SLOT;
    static EMPTY_STAT = EMPTY_STAT;

    /** the slot takes a wash: slot 1 always, slot 2 once opened @param {object} val items.val */
    static isSlotOpen(val, slotIndex) {
        if (slotIndex === 0) return true;
        return slotIndex === SECOND_SLOT && (val.spirit_slots?.[SECOND_SLOT] ?? null) !== null;
    }

    /** what the slot held: { stat: "", amount: 0 } when nothing @param {object} val items.val @returns {{ stat: string, amount: number }} */
    static slotBefore(val, slotIndex) {
        const slot = val.spirit_slots?.[slotIndex] ?? null;
        return slot === null ? { stat: "", amount: 0 } : { stat: slot.stat, amount: slot.amount ?? 0 };
    }

    /** the val with the slot washed to { stat, amount }, the other slot kept @param {object} val items.val @returns {object} */
    static washedVal(val, slotIndex, stat, amount) {
        return GearSelectSlots.withSelection({ ...val, spirit_slots: SpiritInjection._slotsWith(val.spirit_slots, slotIndex, { stat, amount }) });
    }

    /** the val with slot 2 opened empty, slot 1 kept (null when it held none) @param {object} val items.val @returns {object} */
    static secondSlotOpenedVal(val) {
        return GearSelectSlots.withSelection({ ...val, spirit_slots: SpiritInjection._slotsWith(val.spirit_slots, SECOND_SLOT, { stat: EMPTY_STAT, amount: 0 }) });
    }

    /**
     * a wash's roll: a stat drawn from the item part's Simulation stats and the item's own non-zero stats (own stats weigh 3, the
     * others 1; a weapon takes the ATK rows when its ATK leads, the MATK rows when its MATK does), its amount 1..top (top = the part
     * rows' largest value of the stat, else OBSERVED_TOP), lowered or raised at even odds
     * @param {string} category items.category @param {EquipItemTable} equip @param {SpiritInjectionPoolTable[]} pool every Simulation row
     * @param {{ randomPick: (list: any[]) => any, randomInt: (min: number, max: number) => number }} runtime
     * @returns {{ stat: string, amount: number }}
     */
    static roll(category, equip, pool, runtime) {
        const part = EQUIP_PART_BY_CATEGORY[category] ?? null;
        const attackRows = equip.matk > equip.atk ? MAGIC_ROWS : MELEE_ROWS;
        const partRows = pool.filter(row => row.equip_part === part && (row.class_restriction === ALL_CLASSES || row.class_restriction === attackRows));
        const ownStats = Object.keys(STAT_COLUMNS).filter(stat => equip[STAT_COLUMNS[stat]] !== 0);
        const stats = [...new Set([...partRows.map(row => row.stat_name), ...ownStats])].filter(stat => Object.hasOwn(STAT_COLUMNS, stat));
        const weighted = stats.flatMap(stat => Array(ownStats.includes(stat) ? OWN_STAT_WEIGHT : OTHER_STAT_WEIGHT).fill(stat));
        const stat = runtime.randomPick(weighted);
        const partTop = Math.max(0, ...partRows.filter(row => row.stat_name === stat).map(row => row.stat_value));
        const top = partTop > 0 ? partTop : OBSERVED_TOP[stat];
        const size = runtime.randomInt(1, top + 1);
        return { stat, amount: runtime.randomInt(0, 2) === 0 ? -size : size };
    }

    static _slotsWith(slots, slotIndex, value) {
        const next = [slots?.[0] ?? null, slots?.[SECOND_SLOT] ?? null];
        next[slotIndex] = value;
        return next[SECOND_SLOT] === null ? [next[0]] : next;
    }
}
