// [token][01]: the move out to the town, from a dialog or the map change
export class TownMoveRequest {
    static GUID = "7FC2FF14BC1B3A5C9E01DC2DAC40369B";
    static LENGTH = 17;

    /** @param {Buffer} body @returns {boolean} the ask is the bare presence form */
    static isBare(body) {
        return body.length === this.LENGTH && body[16] === 1;
    }
}
