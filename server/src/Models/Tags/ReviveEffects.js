import { ReviveEffectsModel } from "../Item/ReviveEffectsModel.js";
import { Tag } from "./Tag.js";

// (a revive took effect: the caster's member index, the item, the effect rows; on the userDS relay for a revive item used in a party
// battle, on the world lane for a goddess revive; a goddess revive names the service the client asked for)
export class ReviveEffects extends Tag {
    static GUID = "AC9D3BBBBAEA3EA58DD792962663B172";
    static PRESENT = 1;
    static GODDESS_CASTER_INDEX = 0;
    static GODDESS_TARGET_INDEX = 0;
    static GUILD_FEATHER_CASTER_INDEX = -1;
    static GUILD_FEATHER_TARGET_INDEX = 0;

    /** @param {number} tag the packet's wire code @param {string} serviceKey the goddess service the client asked for @returns {Buffer} the frame bytes of a goddess revive */
    static serialGoddess(tag, serviceKey) {
        return this.serial(tag, this.GODDESS_CASTER_INDEX, serviceKey, ReviveEffectsModel.rowsOf(serviceKey, [this.GODDESS_TARGET_INDEX]));
    }

    /** @param {number} tag the packet's wire code @param {string} featherClass a guild feather @returns {Buffer} the frame bytes of a guild feather revive, to the revived char */
    static serialGuildFeather(tag, featherClass) {
        return this.serial(tag, this.GUILD_FEATHER_CASTER_INDEX, featherClass, ReviveEffectsModel.guildFeatherRowsOf(featherClass, this.GUILD_FEATHER_TARGET_INDEX));
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {number} casterIndex
     * @param {string} itemClass
     * @param {{ target: number, effectType: number, value: number, name: string | null }[]} rows
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, casterIndex, itemClass, rows) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._i32(casterIndex),
            this._str(itemClass),
            this._cp(rows.length + 1),
            ...rows.flatMap(row => [this._u8(this.PRESENT), this._u32(row.target), this._u32(row.effectType), this._u32(row.value), this._str(row.name)]),
        ]));
    }

    static Model = ReviveEffectsModel;
}
