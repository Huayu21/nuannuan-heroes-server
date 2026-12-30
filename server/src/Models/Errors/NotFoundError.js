/** a request the server refuses because what it names does not exist */
export class NotFoundError extends Error {
    /** @param {string} message */
    constructor(message) {
        super(message);
        this.name = "NotFoundError";
    }
}
