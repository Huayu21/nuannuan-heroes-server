import { Tag } from "./Tag.js";
/** @typedef {{ pet_id: bigint, pet_name: string, pet_level: number, pet_info_id: number, owner_char_name: string }} PreschoolListedPet */

// (the pets staying at the pet preschool, of other accounts, by pet id; the server sends none for now)
export class PetPreschoolList extends Tag {
    static GUID = "0DD3C7E436AF31FEB613007F2D426656";
    static PRESENT = 1;
    static PRESCHOOL_LEVEL_LIMIT = 50;
    static UNKNOWN_6 = 0;
    static UNKNOWN_7 = 0;
    static UNKNOWN_8 = 0;
    static NO_PETS = Object.freeze([]);

    /**
     * @param {number} tag the packet's wire code
     * @param {PreschoolListedPet[]} pets by pet id, each below PRESCHOOL_LEVEL_LIMIT
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, pets) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(pets.length + 1),
            ...pets.map(pet => Buffer.concat([
                this._u8(this.PRESENT),
                this._u32(Number(pet.pet_id)),
                this._str(pet.pet_name),
                this._str(pet.owner_char_name),
                this._u32(pet.pet_level),
                this._u32(pet.pet_info_id),
                this._u32(this.UNKNOWN_6),
                this._u8(this.UNKNOWN_7),
                this._u32(this.UNKNOWN_8),
            ])),
        ]));
    }
}
