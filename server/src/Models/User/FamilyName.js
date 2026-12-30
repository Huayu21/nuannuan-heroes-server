// The family name of an account: none until its first char is created, which names it
export class FamilyName {
    static NONE = null;

    /** @param {string | null} familyName @param {string} charName the created char's @returns {string} */
    static afterCreate(familyName, charName) {
        return familyName ?? charName;
    }

    /** a GM form's text, blank = none @param {string} text */
    static ofText(text) {
        return text.trim() === "" ? this.NONE : text.trim();
    }
}
