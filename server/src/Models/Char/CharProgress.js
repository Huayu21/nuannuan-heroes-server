/** @import { LevelExpTable } from "../../Repos/Db3/Tables/LevelExpTable.js" */

// a char's level and exp after exp won (LevelUpExpInfo.RequiredExp(L) = the exp inside level L a char needs to reach L + 1, per level)
export class CharProgress {
    /** the level the last enabled LevelUpExpInfo row leads to (a disabled row has no next level) @param {LevelExpTable[]} levelExps @returns {number} */
    static maxLevelOf(levelExps) {
        const enabled = levelExps.filter(row => !row.is_disabled);
        if (enabled.length === 0) throw new Error("LevelUpExpInfo has no enabled level");
        // max level = highest enabled level + 1
        return Math.max(...enabled.map(row => row.char_level)) + 1;
    }

    /**
     * the level and exp after expWon: none at the max level; else levels are left while the exp covers the level's RequiredExp, and on
     * reaching the max level the exp is 0 (the max level has no bar)
     * @param {{ charLevel: number, exp: bigint }} progress @param {number} expWon @param {LevelExpTable[]} levelExps
     * @returns {{ charLevel: number, exp: bigint }}
     */
    static afterExpWon({ charLevel, exp }, expWon, levelExps) {
        const maxLevel = CharProgress.maxLevelOf(levelExps);
        if (charLevel >= maxLevel) return { charLevel, exp };
        const requiredExpOf = level => {
            const row = levelExps.find(candidate => candidate.char_level === level);
            if (row === undefined) throw new Error(`LevelUpExpInfo has no level ${level}`);
            return row.required_exp;
        };
        let level = charLevel;
        // exp after = exp before + exp won; leaving level L takes RequiredExp(L) off it, while L < max level
        let total = exp + BigInt(expWon);
        while (level < maxLevel && total >= requiredExpOf(level)) {
            total -= requiredExpOf(level);
            level += 1;
        }
        // at the max level: exp = 0
        if (level === maxLevel) total = 0n;
        return { charLevel: level, exp: total };
    }
}
