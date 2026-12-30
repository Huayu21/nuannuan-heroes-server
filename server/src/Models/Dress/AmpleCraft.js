/** @import { FeatureTable } from "../../Repos/Db3/Tables/FeatureTable.js" */

// the dress-room ample craft (dress room: craft ampoule): db3 FeatureMatrix names the empty ample classes it takes, the gold of a new candidate
// and the ample pieces a craft uses; the crafted ample is the box's MakeColorAmpleInfo colour ample with the chosen colour as VALUE
export class AmpleCraft {
    static SOURCE_CLASSES_FEATURE = "DressCraftAmple_SourceItemClasses";
    static NEW_CANDIDATE_GOLD_FEATURE = "DressCraftAmpleGoldQuick";
    static AMPLES_USED_FEATURE = "DressCraftConsumeAmpleQuick";
    static SOURCE_CLASS_SEPARATOR = ";";
    static CLASS_PART_SEPARATOR = "_";
    static COLOUR_LIST_PART_SUFFIX = "color";
    // placeholder: the rule of the dialog's four words is unread; four rolls of 0..255
    static ROLLED_WORD_COUNT = 4;
    static ROLLED_WORD_LIMIT = 256;
    static CRAFTED_AMPLES = 1;
    static COLOUR_CHANNELS = 6;

    /** @param {FeatureTable[]} features @param {string} feature @returns {string} the boot language's value */
    static featureValueOf(features, feature) {
        const value = features.find(row => row.feature === feature)?.value ?? null;
        if (value === null || value === "") throw new Error(`FeatureMatrix ${feature}: no value for the boot language`);
        return value;
    }

    /** @param {FeatureTable[]} features @param {string} itemClass @returns {boolean} true = an empty ample the craft takes */
    static isSource(features, itemClass) {
        return this.featureValueOf(features, this.SOURCE_CLASSES_FEATURE).split(this.SOURCE_CLASS_SEPARATOR).map(part => part.trim()).includes(itemClass);
    }

    /** @param {FeatureTable[]} features @returns {number} the gold a new candidate costs */
    static newCandidateGoldOf(features) {
        return Number(this.featureValueOf(features, this.NEW_CANDIDATE_GOLD_FEATURE));
    }

    /** @param {FeatureTable[]} features @returns {number} the box pieces a craft uses */
    static amplesUsedOf(features) {
        return Number(this.featureValueOf(features, this.AMPLES_USED_FEATURE));
    }

    /** @param {string} boxClass @returns {string | null} the box class's colour part (…_avatarcolor…), null = none */
    static colourListTypeOf(boxClass) {
        return boxClass.split(this.CLASS_PART_SEPARATOR).find(part => part.endsWith(this.COLOUR_LIST_PART_SUFFIX)) ?? null;
    }

    /** @param {string} colourClass @param {number} colour @returns {string} the class with the colour as its decimal VALUE */
    static craftedClassText(colourClass, colour) {
        return `${colourClass}[VALUE:${colour}]`;
    }

    /** the crafted ample's val: the colour on all six channels of its one colour set and as its VALUE @param {string} colourClass @param {number} colour @returns {object} */
    static craftedVal(colourClass, colour) {
        return { item_class_key: colourClass, color_sets: [Array(this.COLOUR_CHANNELS).fill(colour)], color_set_idx: 0, stored_value: String(colour) };
    }
}
