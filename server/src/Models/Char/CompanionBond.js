// Every companion relationship as the server answers it: one level and one share of the level's exp for every companion
export class CompanionBond {
    static BOND_LEVEL = 5;
    static BOND_PERCENT = 100;

    /** the exp of a relationship at BOND_PERCENT of the level's exp @param {bigint} levelExp @returns {bigint} */
    static expOf(levelExp) {
        // exp = levelExp * BOND_PERCENT / 100
        return levelExp * BigInt(CompanionBond.BOND_PERCENT) / 100n;
    }
}
