// one QualityStatInfo row: a quality grade adds multiplier x the item's own base stat_key
export class QualityStatTable {
    /** @type {string} */ quality_type_key;
    /** @type {number} */ quality_grade;
    /** @type {string} */ stat_key;
    /** @type {number} */ multiplier;
}
