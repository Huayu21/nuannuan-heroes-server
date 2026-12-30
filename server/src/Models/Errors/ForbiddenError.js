/** a request the server refuses because of where it comes from */
export class ForbiddenError extends Error {
    /** @param {string} message */
    constructor(message) {
        super(message);
        this.name = "ForbiddenError";
    }
}
