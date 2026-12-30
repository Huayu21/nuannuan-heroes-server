/*
 * json kept in a text column. Integers beyond 2^53 (item ids) are read and written exactly: parse turns them into BigInt
 * from their source text, stringify writes a BigInt as a plain json number.
 */
export class JsonText {
    /** @param {string | null} text */
    static parse(text) {
        if (text === null) return null;
        return JSON.parse(text, (key, value, context) => (Number.isInteger(value) && !Number.isSafeInteger(value) ? BigInt(context.source) : value));
    }

    /** @returns {string | null} */
    static stringify(value) {
        if (value === null || value === undefined) return null;
        return JSON.stringify(value, (key, field) => (typeof field === "bigint" ? JSON.rawJSON(field.toString()) : field));
    }
}
