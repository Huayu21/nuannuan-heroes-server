import { Tag } from "./Tag.js";

// (the bless bonus rolls per char: no owner and no entries on a settlement clears every char's rolls; a char's rolls, routed by the guid,
// at the battle-ready moment)
export class NoOwnerMap extends Tag {
    static GUID = "4F815F4F0F9436A99A351F1D7667D4D9";
    static PRESENT = 1;
    static NO_OWNER = 0xFFFFFFFFFFFFFFFFn;
    static EMPTY_LIST = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(this.NO_OWNER), this._cp(this.EMPTY_LIST)]));
    }

    /**
     * @param {number} tag ROUTE_TAG @param {bigint} ownerId the char the rolls are for
     * @param {{ bonusKind: number, bonusValue: number }[]} bonuses its rolls, none without a bless sailing status
     * @returns {Buffer} the frame bytes
     */
    static serialOwnerRouted(tag, ownerId, bonuses) {
        return this._frame(tag, Buffer.concat([
            Buffer.from(this.GUID, "hex"),
            this._u8(this.PRESENT),
            this._u64(ownerId),
            this._cp(bonuses.length + 1),
            ...bonuses.flatMap(bonus => [this._u32(bonus.bonusKind), this._u32(bonus.bonusValue)]),
        ]));
    }
}
