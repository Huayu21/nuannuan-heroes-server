import { Tag } from "./Tag.js";
/** @import { UsersHasExpeditionMissionsTable } from "../../Repos/User/Tables/UsersHasExpeditionMissionsTable.js" */
/** @import { UsersTable } from "../../Repos/User/Tables/UsersTable.js" */

export class AccountExpedition extends Tag {
    static GUID = "0E88DC5B8450305EBD58F691A48AB8B5";
    static PRESENT = 1;
    static REQUIRED_LEVEL = 105;
    static NO_SLOT = -1;
    static NO_END = -1;
    static NO_REFRESH = -1;
    static IDLE = 0;
    static RUNNING = 1;
    static FINISHED = 3;
    static MAX_POINT = 15;
    static ASSIGNED = 2;
    static FREE = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {UsersTable} user
     * @param {UsersHasExpeditionMissionsTable[]} missions by slot
     * @param {{ char_id: bigint, char_name: string, class_id: number, char_level: number, expedition_slot_no: number | null }[]} roster every char of the account, by level descending
     * @param {number} now unix ms
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, user, missions, roster, now) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(user.expedition_level),
            this._u64(user.expedition_exp),
            this._u32(this.qualifiedCountOf(roster)),
            this._u32(user.relic_points),
            this._u32(user.relic_points_today),
            this._cp(roster.length + 1),
            ...roster.flatMap(char => [
                this._u8(this.PRESENT),
                this._u64(char.char_id),
                this._str(char.char_name),
                this._u8(char.class_id),
                this._u32(char.char_level),
                this._i32(char.expedition_slot_no ?? this.NO_SLOT),
            ]),
            this._cp(missions.length + 1),
            ...missions.flatMap(mission => [this._u8(this.PRESENT), this._mission(mission, roster, now)]),
            this._cp(roster.length + 1),
            ...roster.flatMap(char => [
                this._u8(this.PRESENT),
                this._u64(char.char_id),
                this._u8(char.expedition_slot_no === null ? this.FREE : this.ASSIGNED),
                this._u8(this.PRESENT),
                this._u8(this.PRESENT),
            ]),
        ]));
    }

    /** @param {{ char_level: number }[]} roster @returns {number} the chars at the required level */
    static qualifiedCountOf(roster) {
        return roster.filter(char => this.isQualified(char)).length;
    }

    /** @param {{ char_level: number }} char @returns {boolean} */
    static isQualified(char) {
        return char.char_level >= this.REQUIRED_LEVEL;
    }

    /** a qualified char sent on no expedition mission @param {{ char_level: number, expedition_slot_no: number | null }} char @returns {boolean} */
    static isIdleMember(char) {
        return this.isQualified(char) && char.expedition_slot_no === null;
    }

    static _mission(mission, roster, now) {
        const isIdle = mission.mission_state === this.IDLE;
        const assignee = roster.find(char => char.expedition_slot_no === mission.slot_no) ?? null;
        const isOver = mission.mission_state === this.RUNNING && mission.ends_at !== null && Number(mission.ends_at) <= now;
        return Buffer.concat([
            this._u32(mission.slot_no),
            this._str(mission.mission_key),
            this._u8(isOver ? this.FINISHED : mission.mission_state),
            this._i32(mission.ends_at === null ? this.NO_END : Math.max(0, Math.floor((Number(mission.ends_at) - now) / 1000))),
            this._i32(isIdle ? 0 : this.NO_REFRESH),
            this._u32(mission.expedition_points),
            this._u32(isIdle ? 0 : this.MAX_POINT),
            this._cp(mission.condition_keys.length + 1),
            ...mission.condition_keys.map(key => this._str(key)),
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._u8(assignee === null ? this.FREE : this.ASSIGNED),
            ...(assignee === null ? [] : [this._u64(assignee.char_id)]),
        ]);
    }
}
