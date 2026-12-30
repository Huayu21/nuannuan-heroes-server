import { Tag } from "./Tag.js";

// (a ship member's battle dossier, registered with the userDS: register_client_key)
export class MemberDossier extends Tag {
    static GUID = "76143D767B7339FCBBD456F7AFB36DA4";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {number} slot the member's slot @param {Buffer} dossier LaunchShip.dossier of the member @returns {Buffer} the frame bytes */
    static serial(tag, slot, dossier) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(slot), this._u8(this.PRESENT), dossier]));
    }
}
