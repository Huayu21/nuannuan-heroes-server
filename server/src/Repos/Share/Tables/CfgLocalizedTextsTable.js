// a cfg_localized_texts row with the boot language's text
export class CfgLocalizedTextsTable {
    /** @type {string} */ text_key;
    /** @type {string} */ text_value; // the column of the boot language (tw / en / cn)
    /** @type {number} */ sort_order;
}
