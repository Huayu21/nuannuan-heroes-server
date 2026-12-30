// The stats a PvP dossier carries: the char's totals, the PvP attack, magic attack and defence being its attack, magic attack and
// defence (no 15,000 cap, no
// equalising; the game server's PvP branch reads the dossier's stats)
export class PvpDossierStats {
    /** @param {Record<string, number>} total StatFormula computeCharacterStats total @returns {Record<string, number>} */
    static of(total) {
        return { ...total, PVP_ATK: total.ATK, PVP_MATK: total.MATK, PVP_DEF: total.DEF };
    }
}
