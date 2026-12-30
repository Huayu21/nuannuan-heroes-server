/** @import { GuildMemberTable } from "../../Repos/Char/Tables/GuildMemberTable.js" */

// a guild member as the client lists it: the stored member and its live state
export class GuildMemberView {
    static MS_PER_DAY = 86400000n;
    static NEVER_OFFLINE_DAYS = 0;

    /** @param {GuildMemberTable} member @param {{ isOnline: boolean, isInHouse: boolean, daysSinceLastOnline: number }} state */
    static of(member, { isOnline, isInHouse, daysSinceLastOnline }) {
        return { ...member, isOnline, isInHouse, daysSinceLastOnline };
    }

    /** @param {bigint | null} lastLogoutAtMs @param {number} nowMs @returns {number} */
    static daysSinceLastOnline(lastLogoutAtMs, nowMs) {
        if (lastLogoutAtMs === null) return GuildMemberView.NEVER_OFFLINE_DAYS;
        // days = floor((now - last logout) / one day), never below 0
        const days = (BigInt(nowMs) - BigInt(lastLogoutAtMs)) / GuildMemberView.MS_PER_DAY;
        return days < 0n ? 0 : Number(days);
    }
}
