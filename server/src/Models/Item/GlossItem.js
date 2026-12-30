// a gloss item writes the shininess slider value into the base body's face or body shininess, by its class
export class GlossItem {
    static SHININESS_KEY_OF_CLASS = Object.freeze({
        cash_gloss_face_cosmetics: "face_shininess",
        cash_gloss_face_cosmetics_gift: "face_shininess",
        cash_gloss_body_cosmetics: "body_shininess",
        cash_gloss_body_cosmetics_gift: "body_shininess",
    });

    /** @param {string} itemClassKey @returns {string | null} the base body val key it writes, null = not a gloss item */
    static shininessKeyOf(itemClassKey) {
        return Object.hasOwn(GlossItem.SHININESS_KEY_OF_CLASS, itemClassKey) ? GlossItem.SHININESS_KEY_OF_CLASS[itemClassKey] : null;
    }
}
