import { CostumeTag } from "./CostumeTag.js";

// (the char's mates: a mate's ATK and Critical follow its owner's total stats)
export class CharMates extends CostumeTag {
    static GUID = "D42FE20AAB763134AA5E90BC6BEFC670";

    /**
     * @param {number} tag the packet's wire code
     * @param {object[]} mates OwnedMates.of
     * @param {number} ownerMainAttack the owner's total MATK for a magic class, else total ATK
     * @param {number} ownerCritical the owner's total Critical
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, mates, ownerMainAttack, ownerCritical) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(mates.length + 1),
            ...mates.map(mate => {
                const { attack, critical } = this._mateShare(mate, ownerMainAttack, ownerCritical);
                return this._mateRecord(mate, attack, critical, mate.is_selected ? 1 : 0);
            }),
        ]));
    }

    /**
     * the form of a world load: the mates' own stats, nothing from the owner
     * @param {number} tag the packet's wire code
     * @param {object[]} mates OwnedMates.of
     * @returns {Buffer} the frame bytes
     */
    static serialOwn(tag, mates) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(mates.length + 1),
            ...mates.map(mate => this._mateRecord(mate, mate.atk + mate.bonus.atk, mate.critical + mate.bonus.critical, mate.is_selected ? 1 : 0)),
        ]));
    }
}
