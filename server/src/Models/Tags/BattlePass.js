import { Tag } from "./Tag.js";

// (the battle pass of an account: PartyHandler.battlePassAsync)
export class BattlePass extends Tag {
    static GUID = "86B1E2B3BE17327C9961B3525074C5C2";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static UNKNOWN_10 = 0;
    static UNKNOWN_14 = 0;
    static UNKNOWN_18 = 0;
    static EMPTY_LIST = 1;
    static MISSION_FLAG = 0;

    /**
     * @param {number} tag the packet's wire code
     * @param {{ pass_id: number, level: number, level_progress_exp: number, total_exp: number, lines: { line_id: number, claimed_level: number }[],
     *   missions: { mission_id: number, progress: number, goal_total: number, cleared_count: number, period_count: number }[] }} pass lines by line, missions by sort order
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, pass) {
        return this._frame(tag, Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._u32(pass.pass_id),
            this._u32(pass.level),
            this._u32(pass.level_progress_exp),
            this._u32(pass.total_exp),
            this._u32(this.UNKNOWN_10),
            this._u32(this.UNKNOWN_14),
            this._u32(this.UNKNOWN_18),
            this._cp(pass.lines.length + 1),
            ...pass.lines.flatMap(line => [this._u8(this.PRESENT), this._u32(line.line_id), this._u32(line.claimed_level)]),
            this._cp(this.EMPTY_LIST),
            this._cp(pass.missions.length + 1),
            ...pass.missions.flatMap(mission => [
                this._u8(this.PRESENT),
                this._u32(mission.mission_id),
                this._u32(mission.progress),
                this._u32(mission.goal_total),
                this._u32(mission.cleared_count),
                this._u32(mission.period_count),
                this._u8(this.MISSION_FLAG),
            ]),
        ]));
    }

    /**
     * a battle pass record given field by field
     * @param {number} tag the packet's wire code
     * @param {{ passId: number, level: number, levelProgress: number, passExp: number, unknown10: number, unknown14: number, unknown18: number,
     *   lines: { lineId: number, value: number }[],
     *   missions: { missionId: number, progress: number, goal: number, clearedCount: number, periodCount: number, flag: number }[] }} record
     * @returns {Buffer} the frame bytes
     */
    static serialRecord(tag, record) {
        return this._frame(tag, Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._u32(record.passId),
            this._u32(record.level),
            this._u32(record.levelProgress),
            this._u32(record.passExp),
            this._u32(record.unknown10),
            this._u32(record.unknown14),
            this._u32(record.unknown18),
            this._cp(record.lines.length + 1),
            ...record.lines.flatMap(line => [this._u8(this.PRESENT), this._u32(line.lineId), this._u32(line.value)]),
            this._cp(this.EMPTY_LIST),
            this._cp(record.missions.length + 1),
            ...record.missions.flatMap(mission => [
                this._u8(this.PRESENT),
                this._u32(mission.missionId),
                this._u32(mission.progress),
                this._u32(mission.goal),
                this._u32(mission.clearedCount),
                this._u32(mission.periodCount),
                this._u8(mission.flag),
            ]),
        ]));
    }
}
