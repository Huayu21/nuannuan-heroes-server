// (isBlessphone, isChannel) of a request -> the item class it uses
export class Megaphones {
    static CLASSES = Object.freeze([
        Object.freeze(["cash_megaphone_server", "cash_megaphone_channel"]),
        Object.freeze(["cash_blessphone_server", "cash_blessphone_channel"]),
    ]);

    /** @param {number} isBlessphone @param {number} isChannel @returns {string} */
    static classOf(isBlessphone, isChannel) {
        return this.CLASSES[isBlessphone === 0 ? 0 : 1][isChannel === 0 ? 0 : 1];
    }

    /** @param {string} itemClass @param {number} isBlessphone @param {number} isChannel @returns {boolean} */
    static isUsableClass(itemClass, isBlessphone, isChannel) {
        const base = this.classOf(isBlessphone, isChannel);
        return itemClass === base || itemClass.startsWith(`${base}_`);
    }
}
