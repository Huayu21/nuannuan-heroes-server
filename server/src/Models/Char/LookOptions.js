import { WeaponEffect } from "../Item/WeaponEffect.js";

export class LookOptions {
    /** @type {boolean} */ is_helmet_shown;
    /** @type {boolean} */ is_weapon_shown;
    /** @type {boolean} */ is_sub_weapon_shown;
    /** @type {boolean} */ is_avatar_head_shown;
    /** @type {boolean} */ is_avatar_upper_shown;
    /** @type {boolean} */ is_avatar_lower_shown;
    /** @type {boolean} */ is_avatar_hand_shown;
    /** @type {boolean} */ is_avatar_leg_shown;
    /** @type {boolean} */ is_avatar_weapon_shown;
    /** @type {boolean} */ is_avatar_rear_shown;
    /** @type {boolean} */ is_avatar_tail_shown;
    /** @type {boolean} */ is_spirit_shown;

    // the hidden-part number of a look (its avatar values) and of a request -> the option that shows it
    static SHOWN_FLAG_OF_PART = Object.freeze({
        54: "is_avatar_head_shown",
        55: "is_avatar_upper_shown",
        56: "is_avatar_lower_shown",
        57: "is_avatar_hand_shown",
        58: "is_avatar_leg_shown",
        59: "is_avatar_weapon_shown",
        60: "is_avatar_rear_shown",
        61: "is_avatar_tail_shown",
        63: "is_spirit_shown",
    });
    // part of the equipped helmet
    static HELMET_PART = 0xFFFFFFFF;
    // the costume part an avatar option dresses: its avatar is drawn only while the option shows it
    static AVATAR_FLAG_OF_COSTUME_PART = Object.freeze({
        4: "is_avatar_upper_shown",
        5: "is_avatar_lower_shown",
        6: "is_avatar_head_shown",
        7: "is_avatar_leg_shown",
        8: "is_avatar_hand_shown",
        9: "is_avatar_rear_shown",
        10: "is_avatar_tail_shown",
        100: "is_avatar_weapon_shown",
    });
    // the costume parts whose equipment has a show option of its own under a hidden avatar; the upper, lower, hand and
    // leg always show their equipment, the rear and the tail have none under them
    static OWN_SHOWN_FLAG_OF_COSTUME_PART = Object.freeze({
        6: "is_helmet_shown",
        100: "is_weapon_shown",
    });

    static defaults() {
        return {
            weapon_effect: WeaponEffect.AUTO,
            is_helmet_shown: true,
            is_weapon_shown: true,
            is_sub_weapon_shown: true,
            is_avatar_head_shown: true,
            is_avatar_upper_shown: true,
            is_avatar_lower_shown: true,
            is_avatar_hand_shown: true,
            is_avatar_leg_shown: true,
            is_avatar_weapon_shown: true,
            is_avatar_rear_shown: true,
            is_avatar_tail_shown: true,
            is_spirit_shown: true,
        };
    }

    /** @param {LookOptions} options @param {boolean} isHidden @returns {LookOptions} */
    static withWeaponHidden(options, isHidden) {
        return { ...options, is_weapon_shown: !isHidden };
    }

    /**
     * the helmet (part HELMET_PART, its own hidden byte) or an avatar part of SHOWN_FLAG_OF_PART (its hidden word)
     * @param {LookOptions} options @param {{ isHelmetHidden: boolean, part: number, isPartHidden: boolean }} request
     * @returns {LookOptions | null} null = a part no option shows
     */
    static withPartHidden(options, { isHelmetHidden, part, isPartHidden }) {
        if (part === LookOptions.HELMET_PART) return { ...options, is_helmet_shown: !isHelmetHidden };
        const flag = LookOptions.SHOWN_FLAG_OF_PART[part];
        return flag === undefined ? null : { ...options, [flag]: !isPartHidden };
    }
}
