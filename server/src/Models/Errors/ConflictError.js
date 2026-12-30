/** a request the server refuses because it collides with the current state (already taken, worn, no room, offline) */
export class ConflictError extends Error {
    /** @param {string} message */
    constructor(message) {
        super(message);
        this.name = "ConflictError";
    }
}
