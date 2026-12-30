/** the mate's four body-appearance groups (MateBodyGroupInfo's BodyGroup 1..4) */
export class MateBodyGroup {
    static FIRST = 1;
    static LAST = 4;

    static contains(groupNo) {
        return Number.isInteger(groupNo) && groupNo >= this.FIRST && groupNo <= this.LAST;
    }
}
