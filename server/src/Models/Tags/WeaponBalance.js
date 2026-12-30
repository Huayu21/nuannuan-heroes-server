import { Tag } from "./Tag.js";

// (the shadow castle weapon balance of every class)
export class WeaponBalance extends Tag {
    static GUID = "CD2C7D6C879D3986A5A4D1B951FB7121";
    static PRESENT = 1;
    static STATUS_EFFECT_PREFIX = "status_shadow_castle";

    // [classId, [[weaponType, buffBasis], ...]] - a per-build table (the client only receives it - no db3 home)
    static CLASSES = Object.freeze([
        [0, [["DUALSPEAR", 25791624], ["DUALSWORD", 27600604]]],
        [1, [["HAMMER", 24878524], ["LONGSWORD", 24603182]]],
        [2, [["SCYTHE", 23442912], ["STAFF", 28881560]]],
        [3, [["BLASTER", 29603307], ["PILLAR", 23578196]]],
        [4, [["BOW", 24463120], ["CROSSGUN", 27449370]]],
        [5, [["DUALBLADE", 23342639], ["DUALSWORD", 26115434]]],
        [6, [["GREATSWORD", 26773283], ["TEIDE", 24565715]]],
        [7, [["BATTLEGLAIVE", 28489257], ["BLUTE", 27958009]]],
        [8, [["LONGBLADE", 26724483], ["WHIP", 28151798]]],
        [9, [["PHANTOMDAGGER", 25927516]]],
        [10, [["BASTARDSWORD", 28484446]]],
        [11, [["DRAKER", 24083179]]],
        [12, [["KATAMADHAR", 21667808]]],
        [13, [["MANAREVOLVER", 25502761]]],
        [14, [["BATTLEAXE", 25141145], ["NoItem", 39738]]],
        [15, [["CREST", 24616360]]],
        [16, [["SWORDSPEAR", 22897353]]],
        [17, [["NoItem", 0], ["RAPIER", 24816173]]],
        [18, [["NoItem", 231860], ["SOULBLADE", 24567596]]],
        [19, [["HEAVYCANNON", 24868991], ["NoItem", 1642]]],
        [20, [["LANCE", 24473749]]],
        [21, [["ORBIS", 27044312]]],
        [22, [["HASTA", 26475661]]],
        [23, [["NoItem", 29556], ["ORIENTALBLADE", 24175366]]],
        [24, [["DUALKNIFE", 23236929]]],
        [25, [["PIKE", 27095214]]],
        [26, [["CLAYMORE", 25825157]]],
        [27, [["ARC", 26586983]]],
    ]);

    /** @param {number} tag the packet's wire code @param {[number, [string, number][]][]} classes [classId, [[weaponType, buffBasis], ...]] @returns {Buffer} the frame bytes */
    static serial(tag, classes) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(classes.length + 1),
            ...classes.flatMap(([classId, weapons]) => [
                this._u32(classId),
                this._cp(weapons.length + 1),
                ...weapons.flatMap(([weaponType, buffBasis]) => [this._str(weaponType), this._u32(buffBasis)]),
            ]),
            this._str(this.STATUS_EFFECT_PREFIX),
        ]));
    }
}
