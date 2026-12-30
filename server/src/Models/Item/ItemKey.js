// an item key as db3 writes it: the item class with [NAME:value] attributes, e.g. "avatar_x_head[SYNTHESISGRADE:B][BIND:1]"
export class ItemKey {
    static PATTERN = /^([^[\]]+)((?:\[[A-Za-z_0-9]+:[^\]]*\])*)$/;
    static ATTRIBUTE = /\[([A-Za-z_0-9]+):([^\]]*)\]/g;

    /** @param {string} itemKey @returns {{ itemClass: string, attributes: [string, string][] }} the attributes in key order */
    static parse(itemKey) {
        const match = ItemKey.PATTERN.exec(itemKey);
        if (match === null) throw new Error(`item key ${itemKey}: not a class with [NAME:value] parts`);
        return { itemClass: match[1], attributes: [...match[2].matchAll(ItemKey.ATTRIBUTE)].map(([, name, value]) => [name, value]) };
    }

    /** the EXPIRE attribute "YYYY/MM/DD/h/m/s" (UTC) @param {string} text @returns {number} unix ms */
    static expiryOf(text) {
        const [year, month, day, hour, minute, second] = text.split("/").map(Number);
        const unixMs = Date.UTC(year, month - 1, day, hour, minute, second);
        if (!Number.isSafeInteger(unixMs)) throw new Error(`EXPIRE ${text}: not YYYY/MM/DD/h/m/s`);
        return unixMs;
    }
}
