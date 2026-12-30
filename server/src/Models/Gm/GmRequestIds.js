import { BadRequestError } from "../Errors/BadRequestError.js";

const CHAR_ID_TEXT = /^\d{1,19}$/;
const MAX_BIGINT_COLUMN = 0x7FFFFFFFFFFFFFFFn;

/** the ids a GM request names */
export class GmRequestIds {
    /** a char id of a request (decimal text: ids above 2^53 are strings) @param {unknown} text @returns {bigint} */
    static charIdOf(text) {
        if (typeof text !== "string" || !CHAR_ID_TEXT.test(text) || BigInt(text) > MAX_BIGINT_COLUMN) throw new BadRequestError("charId must be decimal text");
        return BigInt(text);
    }

    /** an item id of a request (decimal text) @param {unknown} text @returns {bigint} */
    static itemIdOf(text) {
        return GmRequestIds._idOf(text, "itemId");
    }

    /** a mail id of a request (decimal text) @param {unknown} text @returns {bigint} */
    static mailIdOf(text) {
        return GmRequestIds._idOf(text, "mailId");
    }

    static _idOf(text, name) {
        if (typeof text !== "string" || !CHAR_ID_TEXT.test(text) || BigInt(text) > MAX_BIGINT_COLUMN) throw new BadRequestError(`${name} must be decimal text`);
        return BigInt(text);
    }
}
