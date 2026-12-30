import { TimeUtil } from "../../Utils/TimeUtil.js";
import { CostumeTag } from "./CostumeTag.js";

// (the summoned pet's state beside the roster: its record on a summon, empty on a recall)
export class PetState extends CostumeTag {
    static GUID = "8C537711B10C3DC7ACF6471F68291F8A";

    /**
     * @param {number} tag the packet's wire code
     * @param {object | null} pet the summoned pet, null on a recall
     * @param {number} now unix ms (the record's snapshot)
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, pet, now) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(0),
            pet === null ? this._u8(this.ABSENT) : this._petRecord(pet, this.PET_ROSTER_INDEX, this.PET_SUMMONED_STATE, this._u64(BigInt(TimeUtil.dotNetBinaryUtcOfTicks(TimeUtil.dotNetTicksText(now))))),
        ]));
    }
}
