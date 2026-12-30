/** @import { GemstoneTable } from "../../Repos/Db3/Tables/GemstoneTable.js" */
/** @import { GemstoneTopRowTable } from "../../Repos/Db3/Tables/GemstoneTopRowTable.js" */

// GemstoneInfo.Type -> the socket type items.val gem_kinds names
const GEM_TYPE_NAMES = Object.freeze(["diamond", "sapphire", "ruby", "emerald"]);
const EMPTY_GRADE = 0;
const GEM_STATS = Object.freeze([["ATK", "atk"], ["MATK", "matk"], ["DEF", "def"], ["HP", "hp"]]);

/*
 * A bracelet's gem sockets (items.val gem_kinds: each socket's type and the grade seated, 0 = empty) and seated gems (gem_stones:
 * socket, grade, GemstoneInfo.ID, stats). Every combine and change succeeds and seats the gem at its maximum: the
 * gem's top SimulationGemstoneInfo row (high), or its GemstoneInfo values where it has none (rank 1 and the tutorial gems).
 * A combine or change binds the bracelet.
 */
export class BraceletGems {
    static BRACELET_CATEGORY = "BRACELET";

    /** a fresh bracelet's sockets (assumption: one empty socket of each type, as the 4-socket bracelets show) @param {object} val */
    static withEmptySockets(val) {
        if ((val.gem_kinds ?? []).length > 0) return val;
        return { ...val, gem_kinds: GEM_TYPE_NAMES.map(gemType => ({ gem_type: gemType, grade: EMPTY_GRADE })) };
    }

    /** a gem's stats at their maximum @param {GemstoneTable} gemstone @param {GemstoneTopRowTable | undefined} topRow @returns {{ stat: string, amount: number }[]} */
    static topStatsOf(gemstone, topRow) {
        const source = topRow ?? gemstone;
        return GEM_STATS.map(([stat, column]) => ({ stat, amount: source[column] })).filter(entry => entry.amount > 0);
    }

    /** the gem seated in the socket, null when none @param {object} val items.val */
    static seatedOf(val, socketIndex) {
        return (val.gem_stones ?? []).find(stone => stone.socket_idx === socketIndex) ?? null;
    }

    /**
     * the socket takes the gem: it exists, its type is the gem's, and it is empty for a combine, filled for a change
     * @param {object} val items.val @param {GemstoneTable} gemstone
     */
    static socketFits(val, socketIndex, gemstone, isChanging) {
        const kind = val.gem_kinds?.[socketIndex] ?? null;
        if (kind === null || kind.gem_type !== GEM_TYPE_NAMES[gemstone.gem_type]) return false;
        return (BraceletGems.seatedOf(val, socketIndex) !== null) === isChanging;
    }

    /** the val with the gem seated in the socket (replacing any seated one), bound @param {object} val items.val @param {GemstoneTable} gemstone */
    static withGem(val, socketIndex, gemstone, stats) {
        return BraceletGems.withSeated({ ...val, is_bound: true }, { socket_idx: socketIndex, grade: gemstone.grade, gemstone_info_id: gemstone.gemstone_id, stats });
    }

    /** the val with the seated entry put back into its socket (a change rolled back) @param {object} val items.val */
    static withSeated(val, stone) {
        const kinds = (val.gem_kinds ?? []).map((kind, index) => (index === stone.socket_idx ? { ...kind, grade: stone.grade } : kind));
        const stones = [...(val.gem_stones ?? []).filter(seated => seated.socket_idx !== stone.socket_idx), stone].toSorted((a, b) => a.socket_idx - b.socket_idx);
        return { ...val, gem_kinds: kinds, gem_stones: stones };
    }
}
