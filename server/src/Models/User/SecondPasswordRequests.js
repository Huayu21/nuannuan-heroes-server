import { SecondPasswordSetUpRequest } from "../Tags/Requests/SecondPasswordSetUpRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// World c2s request of the second password set up at the character select (payload after the 16-byte token, starting with
// [01]): an account without one sets it up (first word 1). The submit ask is WorldWire.isSecwinSubmitBody.
export class SecondPasswordRequests {
    static TOKEN = Object.freeze({
        SET_UP: SecondPasswordSetUpRequest.GUID,
    });

    /** [token][01][str digits] @param {Buffer} body @returns {string} the digits */
    static pin2(body) {
        const { text, end } = WorldWire.readStr(body, 17);
        if (end !== body.length) throw new Error(`second password: ${body.length - end} trailing bytes`);
        if (!/^\d+$/.test(text ?? "")) throw new Error(`second password: not digits`);
        return text;
    }
}
