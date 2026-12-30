// The guild house supper: a supper item used in the house gives its timed effects.
export class GuildSupper {
    /** @param {{ item_class_key: string }[]} foods @param {string} itemClass @returns {{ bath_time_sec: number, overlap_min_sec: number } | null} */
    static foodOf(foods, itemClass) {
        return foods.find(food => food.item_class_key === itemClass) ?? null;
    }

    /** @param {{ item_class_key: string }[]} effects @param {string} itemClass @returns {{ status_effect_key: string, effect_level: number, duration_sec: number }[]} */
    static effectsOf(effects, itemClass) {
        return effects.filter(effect => effect.item_class_key === itemClass);
    }

    /** @param {number} seconds @param {number} now unix ms @returns {bigint} unix ms the effect ends */
    static endsAt(seconds, now) {
        // end = now + seconds x 1000
        return BigInt(now + seconds * 1000);
    }

    /** @param {{ bath_time_sec: number, overlap_min_sec: number }} food @param {number} now unix ms @returns {{ bathTimeEndsAt: number, overlapMinEndsAt: number }} unix seconds */
    static servedWindowsOf(food, now) {
        // ends at = floor(now / 1000) + window seconds - 1
        const nowSeconds = Math.floor(now / 1000);
        return {
            bathTimeEndsAt: nowSeconds + food.bath_time_sec - 1,
            overlapMinEndsAt: nowSeconds + food.overlap_min_sec - 1,
        };
    }
}
