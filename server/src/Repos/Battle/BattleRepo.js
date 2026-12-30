/** @import { Db } from "../Db/Db.js" */
/** @import { CfgBattlesTable } from "./Tables/CfgBattlesTable.js" */

// The battles (the sectors of each quest that can be fought), read once at start.
export class BattleRepo {
    /** @param {Db} db */
    constructor(db) {
        this._db = db;
        this._data = {};
    }

    clearCache() {
        this._data = {};
    }

    /** @returns {Promise<CfgBattlesTable[]>} */
    async selectBattlesAsync() {
        if (this._data.battles) return this._data.battles;
        const sql = `
SELECT
    quest_key,
    sectors AS "sectorsJson"
FROM cfg_battles;
`;
        const { rows } = await this._db.queryAsync(sql);
        this._data.battles = rows;
        return rows;
    }
}
