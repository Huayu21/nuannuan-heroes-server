/**
 * @typedef {{ channel_no: number, town_no: number, powder_item_class_key: string, owner_name: string, effect_level: number,
 *   poured_at: number, replaceable_at: number, ends_at: number }} HotSpringPowder times unix ms
 */

// The powders poured in the hot springs, one per (channel, town) (runtime only, never written); none at start.
export class HotSpringTopic {
    constructor() {
        /** @type {HotSpringPowder[]} */
        this._powders = [];
    }

    /** the powders still in the water @param {number} now unix ms @returns {HotSpringPowder[]} */
    powders(now) {
        return this._powders.filter(powder => powder.ends_at > now);
    }

    /** @param {number} channel @param {number} now unix ms @returns {HotSpringPowder[]} */
    channelPowders(channel, now) {
        return this.powders(now).filter(powder => powder.channel_no === channel);
    }

    /** @param {number} channel @param {number} town @param {number} now unix ms @returns {HotSpringPowder | null} */
    powder(channel, town, now) {
        return this.channelPowders(channel, now).find(powder => powder.town_no === town) ?? null;
    }

    /** the powder takes its spring, over the one there @param {HotSpringPowder} powder */
    pour(powder) {
        this._powders = [...this._powders.filter(other => other.channel_no !== powder.channel_no || other.town_no !== powder.town_no), powder];
    }
}
