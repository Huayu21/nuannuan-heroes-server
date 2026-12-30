// [token][01]: the assignment slots the char is offered, asked by the bond panel
export class AssignmentSlotQueryRequest {
    static GUID = "4B02D8E51FF33DE4B68AB74C8C297E7C";
    static LENGTH = 17;

    /** @param {Buffer} body @returns {boolean} the ask is the bare presence form */
    static isBare(body) {
        return body.length === this.LENGTH && body[16] === 1;
    }
}
