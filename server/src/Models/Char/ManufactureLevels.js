/** @import { ManufactureGradeTable } from "../../Repos/Db3/Tables/ManufactureGradeTable.js" */

// Every char holds its own manufactures at the top of its top grade; no manufacture is shared.
export class ManufactureLevels {
    static CHAR_MANUFACTURE_KEYS = Object.freeze(["gathering", "cooking", "spirit_stone", "decomposition", "metal_weapon", "armor", "sewing", "workmanship"]);
    static SHARED_MANUFACTURE_KEYS = Object.freeze([]);

    /** @param {string} manufactureKey @returns {boolean} */
    static isShared(manufactureKey) {
        return ManufactureLevels.SHARED_MANUFACTURE_KEYS.includes(manufactureKey);
    }

    /** @param {string} manufactureKey @returns {boolean} the char holds it, on its own board or the shared one */
    static isHeld(manufactureKey) {
        return ManufactureLevels.CHAR_MANUFACTURE_KEYS.includes(manufactureKey) || ManufactureLevels.isShared(manufactureKey);
    }

    /** @param {ManufactureGradeTable[]} grades @returns {{ manufactureKey: string, schoolExp: number, grade: number }[]} the char's own board */
    static charSchoolExpsOf(grades) {
        return ManufactureLevels._topSchoolExpsOf(grades, ManufactureLevels.CHAR_MANUFACTURE_KEYS);
    }

    /** @param {ManufactureGradeTable[]} grades @returns {{ manufactureKey: string, schoolExp: number, grade: number }[]} the shared board */
    static sharedSchoolExpsOf(grades) {
        return ManufactureLevels._topSchoolExpsOf(grades, ManufactureLevels.SHARED_MANUFACTURE_KEYS);
    }

    /**
     * each manufacture of the keys at its top grade, at the top of that grade's exp
     * @param {ManufactureGradeTable[]} grades @param {readonly string[]} keys
     * @returns {{ manufactureKey: string, schoolExp: number, grade: number }[]} in the keys' order
     */
    static _topSchoolExpsOf(grades, keys) {
        return keys.map(manufactureKey => {
            const top = grades.filter(grade => grade.manufacture_key === manufactureKey).reduce((best, grade) => (grade.grade > best.grade ? grade : best));
            return { manufactureKey, schoolExp: top.exp_max, grade: top.grade };
        });
    }
}
