import { Tag } from "./Tag.js";
import { TimeUtil } from "../../Utils/TimeUtil.js";
/** @import { InteractionTable } from "../../Repos/Db3/Tables/InteractionTable.js" */
/** @import { CharsTable } from "../../Repos/Char/Tables/CharsTable.js" */

// (the char's interaction mission: the running one, or none = the reset form; the session-init form at the world load, the update form after)
export class InteractionMission extends Tag {
    static GUID = "35311039F10D3C27A781953F880E62FB";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static NO_INTERACTION = -1;
    static FORM = Object.freeze({ SESSION_INIT: "session_init", UPDATE: "update" });
    static IS_SESSION_INIT = 1;
    static IS_UPDATE = 0;
    static INTERACTION_COUNT_FRESH = 0;
    static INTERACTION_COUNT_RUNNING = 5;
    static INTERACTION_COUNT_AFTER_CLAIM = 4;

    /**
     * @param {number} tag the packet's wire code
     * @param {CharsTable} char
     * @param {InteractionTable[]} interactions
     * @param {number} now unix ms
     * @param {string} form FORM.SESSION_INIT (the world load) or FORM.UPDATE (after a claim)
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, char, interactions, now, form) {
        const interaction = interactions.find(row => row.interaction_id === char.interaction_id);
        const endsAt = char.interaction_ends_at === null ? null : Number(char.interaction_ends_at);
        const isSessionInit = form === this.FORM.SESSION_INIT;
        const count = char.interaction_id !== null ? this.INTERACTION_COUNT_RUNNING : isSessionInit ? this.INTERACTION_COUNT_FRESH : this.INTERACTION_COUNT_AFTER_CLAIM;
        return this._frame(tag, Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._i32(char.interaction_id ?? this.NO_INTERACTION),
            this._i32(endsAt === null ? 0 : Math.max(0, TimeUtil.remainingSeconds(endsAt, now))),
            this._u32(count),
            this._u8(isSessionInit ? this.IS_SESSION_INIT : this.IS_UPDATE),
            this._u32(char.interaction_progress ?? 0),
            this._u32(interaction?.goal_count ?? 0),
        ]));
    }
}
