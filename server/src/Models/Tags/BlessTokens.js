import { Tag } from "./Tag.js";

// (the bless sailing token board of a char)
export class BlessTokens extends Tag {
    static GUID = "28A139803F943EFBB71969DB3549ED28";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static NO_OWNER = 0n;
    static NO_ITEM = 0xFFFFFFFFFFFFFFFFn;
    static SLOTS = [0, 2, 1, 3];

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes of a board without an owner */
    static serialEmpty(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(this.NO_OWNER), this._cp(this.EMPTY_LIST), this._cp(this.EMPTY_LIST)]));
    }

    /** @param {number} tag ROUTE_TAG @returns {Buffer} the frame bytes of a board without an owner, routed by the guid */
    static serialEmptyRouted(tag) {
        return this._frame(tag, Buffer.concat([Buffer.from(this.GUID, "hex"), this._u8(this.PRESENT), this._u64(this.NO_OWNER), this._cp(this.EMPTY_LIST), this._cp(this.EMPTY_LIST)]));
    }

    /** @param {number} tag the packet's wire code @param {bigint} charId @returns {Buffer} the frame bytes of a char's board, its four slots without a token */
    static serial(tag, charId) {
        return this.serialChosen(tag, charId, []);
    }

    /**
     * @param {number} tag the packet's wire code @param {bigint} ownerCharId the ship owner (its leader)
     * @param {Map<number, bigint>} placerOf the char that placed each token on the ship
     * @returns {Buffer} the frame bytes of a ship's board, the slot of each placed token holding its placer's id
     */
    static serialPlaced(tag, ownerCharId, placerOf) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(ownerCharId),
            this._cp(this.SLOTS.length + 1),
            ...this.SLOTS.map(token => this._u64(placerOf.has(token) ? placerOf.get(token) : this.NO_ITEM)),
            this._cp(this.SLOTS.length + 1),
            ...this.SLOTS.map(slot => this._u32(slot)),
        ]));
    }

    /**
     * @param {number} tag the packet's wire code @param {bigint} charId @param {number[]} chosenTokens the token ids the char took on the departure
     * @returns {Buffer} the frame bytes of a char's board, the slot of each chosen token holding the char id
     */
    static serialChosen(tag, charId, chosenTokens) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(charId),
            this._cp(this.SLOTS.length + 1),
            ...this.SLOTS.map(token => this._u64(chosenTokens.includes(token) ? charId : this.NO_ITEM)),
            this._cp(this.SLOTS.length + 1),
            ...this.SLOTS.map(slot => this._u32(slot)),
        ]));
    }
}
