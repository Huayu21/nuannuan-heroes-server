import { Tag } from "./Tag.js";

// (the order to connect to the dedicated server: its coordination leg opens the service with this ticket)
export class BattleServerOrder extends Tag {
    static GUID = "9357ECADC7A337C8BA58A7BB0C39886F";
    static PRESENT = 1;
    static PORT = 27005;
    static SERVICE = "MicroPlayServiceCore.MicroPlayService";
    static UNKNOWN_6C = 0xFFFFFFFFFFFFFFFFn;
    static UNKNOWN_7C = 0n;

    /** @param {number} tag the packet's wire code @param {string} host @param {number} ticket @param {number} ticketSecret @returns {Buffer} the frame bytes */
    static serial(tag, host, ticket, ticketSecret) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(host),
            this._u16(this.PORT),
            this._u32(ticket),
            this._u32(ticketSecret),
            this._str(this.SERVICE),
            this._u64(this.UNKNOWN_6C),
            this._u64(this.UNKNOWN_7C),
        ]));
    }
}
