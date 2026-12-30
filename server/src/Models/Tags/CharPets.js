import { TimeUtil } from "../../Utils/TimeUtil.js";
import { CostumeTag } from "./CostumeTag.js";
/** @import { OwnerPetTable } from "../../Repos/Char/Tables/OwnerPetTable.js" */

// (the pets of the char's account by slot, the summoned one first by state; a world load's list; each pet's record
// carries its skill rows of pets_has_skills, learned slots first then the auto rows)
export class CharPets extends CostumeTag {
    static GUID = "BDAEC819938F3E0E85FF2FDCBD1D786E";
    static SUMMONED = 4;
    static RESTING = 3;
    // the summon request's uid 0 = summon none (the unsummon); also the 13-byte frame tail's u64, always 0 (never the
    // summoned pet's id), with the flag 1 only on a world load's push and the count 1 while a summoned pet is in a battle
    static NO_PET = 0n;
    static TAIL_WORLD_LOAD = 1;
    static TAIL_AFTER_REQUEST = 0;
    static NO_SUMMON_COUNT = 0;
    static BATTLE_SUMMON_COUNT = 1;
    static NO_PETS = Object.freeze([]);
    // a pet preschool deposit or recall answers the list twice: the first with the flag 1, the second with 0
    static TAIL_PRESCHOOL_FIRST = 1;
    static TAIL_PRESCHOOL_SECOND = 0;

    /**
     * @param {number} tag the packet's wire code
     * @param {number} tailSummonCount NO_SUMMON_COUNT, BATTLE_SUMMON_COUNT while a summoned pet is in a battle
     * @returns {Buffer} the frame bytes of the pet dialog's list on an expedition: empty
     */
    static serialEmpty(tag, tailSummonCount) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(this.NO_PETS.length + 1),
            this._u8(this.TAIL_AFTER_REQUEST),
            this._u64(this.NO_PET),
            this._u32(tailSummonCount),
        ]));
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {OwnerPetTable[]} pets by slot
     * @param {bigint | null} summonedPetId
     * @param {string} nowTicks the server clock in .NET ticks
     * @param {number} tailFlag TAIL_WORLD_LOAD on a world load's push, TAIL_AFTER_REQUEST on a request's answer, TAIL_PRESCHOOL_* at the preschool
     * @param {number} tailSummonCount NO_SUMMON_COUNT, BATTLE_SUMMON_COUNT while a summoned pet is in a battle
     * @param {bigint} preschoolPetId the account's pet staying at the pet preschool, NO_PET = none
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, pets, summonedPetId, nowTicks, tailFlag, tailSummonCount, preschoolPetId) {
        const snapshot = this._u64(BigInt(TimeUtil.dotNetBinaryUtcOfTicks(nowTicks)));
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(pets.length + 1),
            ...pets.map((pet, slotNo) => this._petRecord(pet, slotNo, pet.id === summonedPetId ? this.SUMMONED : this.RESTING, snapshot)),
            this._u8(tailFlag),
            this._u64(preschoolPetId),
            this._u32(tailSummonCount),
        ]));
    }
}
