/** @import { Db } from "../Db/Db.js" */
/** @import { CfgCashShopCategoriesTable } from "./Tables/CfgCashShopCategoriesTable.js" */
/** @import { CfgCombinePartStatsTable } from "./Tables/CfgCombinePartStatsTable.js" */
/** @import { CfgLevelStatsTable } from "./Tables/CfgLevelStatsTable.js" */
/** @import { CfgLocalizedTextsTable } from "./Tables/CfgLocalizedTextsTable.js" */

/*
 * The cfg_ tables but the events' (EventRepo): what db3 does not have, one select per table. The server reads each once at
 * start, which keeps the rows in _data; from then on a select answers from _data.
 */
export class ShareRepo {
    /** @param {Db} db @param {string} language the boot language (GmRepo.LANGUAGES): the column of the language texts */
    constructor(db, language) {
        this._db = db;
        this._language = language;
        this._data = {};
    }

    clearCache() {
        this._data = {};
    }

    /** @returns {Promise<CfgLevelStatsTable[]>} by level */
    async selectLevelStatsAsync() {
        if (this._data.levelStats) return this._data.levelStats;
        const sql = `
SELECT
    char_level,
    base_str,
    base_dex,
    base_int,
    base_will,
    base_luck,
    base_hp,
    base_stamina
FROM cfg_level_stats
ORDER BY char_level;
`;
        const { rows } = await this._db.queryAsync(sql);
        this._data.levelStats = rows;
        return rows;
    }

    /** @returns {Promise<CfgCashShopCategoriesTable[]>} by category */
    async selectCashShopCategoriesAsync() {
        if (this._data.cashShopCategories) return this._data.cashShopCategories;
        const sql = `
SELECT
    category_id,
    category_name,
    parent_category_id,
    sort_order
FROM cfg_cash_shop_categories
ORDER BY category_id;
`;
        const { rows } = await this._db.queryAsync(sql);
        this._data.cashShopCategories = rows;
        return rows;
    }

    /** @returns {Promise<CfgCombinePartStatsTable[]>} by class and stat */
    async selectCombinePartStatsAsync() {
        if (this._data.combinePartStats) return this._data.combinePartStats;
        const sql = `
SELECT
    item_class_key,
    stat_key,
    stat_max,
    sort_order
FROM cfg_combine_part_stats
ORDER BY item_class_key, stat_key;
`;
        const { rows } = await this._db.queryAsync(sql);
        this._data.combinePartStats = rows;
        return rows;
    }

    /** the texts the boot language has @returns {Promise<CfgLocalizedTextsTable[]>} by text */
    async selectLocalizedTextsAsync() {
        if (this._data.localizedTexts) return this._data.localizedTexts;
        const sql = `
SELECT
    text_key,
    ${this._language} AS text_value,
    sort_order
FROM cfg_localized_texts
WHERE
    ${this._language} IS NOT NULL
ORDER BY text_key;
`;
        const { rows } = await this._db.queryAsync(sql);
        this._data.localizedTexts = rows;
        return rows;
    }
}
