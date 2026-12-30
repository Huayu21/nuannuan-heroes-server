import { Tag } from "./Tag.js";
/** @import { GuildHouseObjectsTable } from "../../Repos/Char/Tables/GuildHouseObjectsTable.js" */

// (the objects placed in the guild house)
export class GuildHouseObjects extends Tag {
    static GUID = "98F94C2E44A63A75A66895F2072B0C75";
    static PRESENT = 1;
    static UNKNOWN_ZERO = 0;

    /** @param {number} tag the packet's wire code @param {GuildHouseObjectsTable[]} objects @returns {Buffer} the frame bytes */
    static serial(tag, objects) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(objects.length + 1),
            ...objects.flatMap(object => [this._u8(this.PRESENT), this._u32(object.object_id), this._u32(this.UNKNOWN_ZERO), this._u32(object.object_state)]),
        ]));
    }
}
