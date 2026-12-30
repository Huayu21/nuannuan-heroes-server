/** @import { FeatureTable } from "../../Repos/Db3/Tables/FeatureTable.js" */
/** @import { UsersTable } from "../../Repos/User/Tables/UsersTable.js" */

const DAY_MS = 86_400_000;

/**
 * The care mark byte of a CHARACTER record and of a PARTY_MEMBER:
 * bit 0 = newbie, the green heart; bit 1 = returning, the yellow heart; the client draws the newbie one when both are set
 * (on the name plate). The client never works them out: the server does, from these db3 FeatureMatrix values.
 * @typedef {{ isNewbieMarkOn: boolean, newbieDays: number, isReturnMarkOn: boolean, returnIntervalDays: number, returnDays: number }} CareMarkRules
 */
export class CareMark {
    static NEWBIE = 1;
    static RETURNING = 2;
    static FEATURES = Object.freeze({
        newbieMark: "NewbieMark",
        newbieDays: "NewbieMarkActiveDuration",
        returnMark: "ReturnUserMark",
        returnIntervalDays: "ReturnUserMarkInterval",
        returnDays: "ReturnUserMarkActiveDuration",
    });

    /** @param {FeatureTable[]} features @returns {CareMarkRules} a missing day count = 0 days */
    static rulesOf(features) {
        const valueOf = feature => features.find(row => row.feature === feature)?.value ?? null;
        const daysOf = feature => Number(valueOf(feature) ?? 0);
        const isOn = feature => valueOf(feature) !== null && valueOf(feature) !== "" && valueOf(feature) !== "0";
        const { FEATURES } = CareMark;
        return {
            isNewbieMarkOn: isOn(FEATURES.newbieMark), newbieDays: daysOf(FEATURES.newbieDays),
            isReturnMarkOn: isOn(FEATURES.returnMark), returnIntervalDays: daysOf(FEATURES.returnIntervalDays), returnDays: daysOf(FEATURES.returnDays),
        };
    }

    /**
     * a char row read with its account's user_created_at / user_returned_at, with its care_mark_flags
     * @template {{ user_created_at: bigint, user_returned_at: bigint | null }} T
     * @param {FeatureTable[]} features @param {T} row @param {number} now unix ms
     * @returns {T & { care_mark_flags: number }}
     */
    static ofChar(features, row, now) {
        return { ...row, care_mark_flags: CareMark.flagsOf(row.user_created_at, row.user_returned_at, CareMark.rulesOf(features), now) };
    }

    /** an account with its care_mark_flags @param {FeatureTable[]} features @param {UsersTable} user @param {number} now unix ms @returns {UsersTable & { care_mark_flags: number }} */
    static ofUser(features, user, now) {
        return { ...user, care_mark_flags: CareMark.flagsOf(user.created_at, user.returned_at, CareMark.rulesOf(features), now) };
    }

    /**
     * newbie while now - createdAt < newbieDays; returning while now - returnedAt < returnDays
     * @param {bigint} createdAt unix ms, the account's
     * @param {bigint | null} returnedAt unix ms the account's return state began, null = never
     * @param {CareMarkRules} rules @param {number} now unix ms
     * @returns {number} the care mark byte
     */
    static flagsOf(createdAt, returnedAt, rules, now) {
        const isNewbie = rules.isNewbieMarkOn && now - Number(createdAt) < rules.newbieDays * DAY_MS;
        const isReturning = rules.isReturnMarkOn && returnedAt !== null && now - Number(returnedAt) < rules.returnDays * DAY_MS;
        return (isNewbie ? CareMark.NEWBIE : 0) | (isReturning ? CareMark.RETURNING : 0);
    }

    /**
     * a char pick: the return state begins when the account was last in at least returnIntervalDays ago (a first login is not a return)
     * @param {bigint | null} lastLoginAt unix ms, null = never
     * @param {bigint | null} returnedAt unix ms, null = never
     * @param {CareMarkRules} rules @param {number} now unix ms
     * @returns {bigint | null} the account's returned_at after the pick
     */
    static returnedAtOnLogin(lastLoginAt, returnedAt, rules, now) {
        if (!rules.isReturnMarkOn || lastLoginAt === null) return returnedAt;
        return now - Number(lastLoginAt) >= rules.returnIntervalDays * DAY_MS ? BigInt(now) : returnedAt;
    }
}
