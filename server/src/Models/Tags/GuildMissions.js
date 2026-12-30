import { Tag } from "./Tag.js";

// (the guild missions of the char's guild: the seconds to the daily reset and every boot-language guild mission with its progress; none =
// the no-guild form)
export class GuildMissions extends Tag {
    static GUID = "EBD025D9A8FA3D82B8BCAF7E2BC033C6";
    static PRESENT = 1;
    static NO_GUILD_SECONDS = 0n;
    static EMPTY_LIST = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {{ mission_id: number, progress: number, is_done: boolean }[]} missions in wire order
     * @param {number} secondsToDailyReset
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, missions, secondsToDailyReset) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(BigInt(secondsToDailyReset)),
            this._cp(missions.length + 1),
            ...missions.flatMap(mission => [this._u8(this.PRESENT), this._u32(mission.mission_id), this._u32(mission.progress), this._u8(mission.is_done ? 1 : 0)]),
        ]));
    }

    /** the no-guild form @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialNoGuild(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(this.NO_GUILD_SECONDS), this._cp(this.EMPTY_LIST)]));
    }
}
