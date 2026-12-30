import { VocationCouponUseRequest } from "../Tags/Requests/VocationCouponUseRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// the vocation coupon (owner ruling 2026-12-07): light and dark swap, every vocation skill washed, every skill of the new vocation at its top rank, one coupon spent (the item use flow)
export class VocationSwitch {
    static TOKEN = Object.freeze({
        COUPON_USE: VocationCouponUseRequest.GUID,
    });

    static COUPON_CLASS = "coupon_cash_vocation";
    static NO_VOCATION = -1;
    static VOCATIONS = Object.freeze([-1, 0, 1]);
    static VOCATION_SKILL_PREFIX = "skill_voc_";
    static SKILL_PREFIX_BY_VOCATION = new Map([
        [0, "skill_voc_pl_"],
        [1, "skill_voc_dk_"],
    ]);
    static OTHER_VOCATION = new Map([
        [0, 1],
        [1, 0],
    ]);

    /** [token][01][u64BE couponUid][u32 unknown1] @param {Buffer} body @returns {{ couponUid: bigint }} */
    static readCouponUse(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("vocation coupon use: no request");
        if (body.length !== 29) throw new Error(`vocation coupon use: ${body.length} bytes`);
        return { couponUid: body.readBigUInt64BE(17) };
    }

    /** @param {number} vocation @returns {number | null} the other vocation, null = the char has none to swap */
    static otherVocationOf(vocation) {
        return this.OTHER_VOCATION.get(vocation) ?? null;
    }

    /**
     * every skill of the vocation at its top rank, by skill key; NO_VOCATION = none
     * @param {{ skill_key: string, skill_rank: number }[]} vocationSkillRanks db3 VocationSkillRankInfo rows @param {number} vocation
     * @returns {{ skill_key: string, skill_rank: number }[]}
     */
    static maxSkillsOf(vocationSkillRanks, vocation) {
        if (vocation === this.NO_VOCATION) return [];
        const prefix = this.SKILL_PREFIX_BY_VOCATION.get(vocation);
        const topRankBySkill = new Map();
        for (const row of vocationSkillRanks) {
            if (!row.skill_key.startsWith(prefix)) continue;
            topRankBySkill.set(row.skill_key, Math.max(topRankBySkill.get(row.skill_key) ?? 0, row.skill_rank));
        }
        return [...topRankBySkill].toSorted(([a], [b]) => a.localeCompare(b)).map(([skill_key, skill_rank]) => ({ skill_key, skill_rank }));
    }
}
