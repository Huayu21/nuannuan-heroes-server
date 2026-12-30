// a BattlePassV2LineInfo row: a reward line of a pass
export class BattlePassLineTable {
    /** @type {number} */ pass_id;
    /** @type {number} */ line_id;
    /** @type {number} */ line_type; // 0 = the free line, open for every account
    /** @type {string | null} */ open_product_id; // the item class whose purchase opens the line (OpenProductID), null = none
}
