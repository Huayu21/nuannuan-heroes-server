/** a request the server refuses because its input is not valid */
export class BadRequestError extends Error {
    /** @param {string} message */
    constructor(message) {
        super(message);
        this.name = "BadRequestError";
    }
}
