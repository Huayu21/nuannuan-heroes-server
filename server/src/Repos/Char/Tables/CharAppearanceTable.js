
export class CharAppearanceTable {
    /** @type {bigint} */ id;
    /** @type {number} */ user_id;
    /** @type {string} */ char_name;
    /** @type {number} */ class_id;
    /** @type {number} */ char_level;
    /** @type {bigint} */ exp;
    /** @type {bigint} */ created_at;
    /** @type {number} */ vocation;
    /** @type {number} */ title_id;
    /** @type {number} */ title_color_idx;
    /** @type {string} */ free_title;
    /** @type {number | null} */ equipped_pattern_id;
    /** @type {bigint | null} */ summoned_pet_id;
    /** @type {number | null} */ selected_mate_id;
    /** @type {bigint} */ base_body_item_id;
    /** @type {bigint} */ base_hair_item_id;
    /** @type {bigint} */ base_eyebrow_item_id;
    /** @type {bigint} */ base_inner_item_id;
    /** @type {bigint | null} */ body_item_id;
    /** @type {bigint | null} */ hair_item_id;
    /** @type {bigint | null} */ eyebrow_item_id;
    /** @type {bigint | null} */ inner_item_id;
    /** @type {bigint | null} */ scar_item_id;
    /** @type {bigint | null} */ face_painting_item_id;
    /** @type {bigint | null} */ body_painting_item_id;
    /** @type {bigint | null} */ make_up_item_id;
    /** @type {bigint | null} */ lens_item_id;
    /** @type {bigint | null} */ avatar_head_item_id;
    /** @type {bigint | null} */ avatar_upper_item_id;
    /** @type {bigint | null} */ avatar_lower_item_id;
    /** @type {bigint | null} */ avatar_hand_item_id;
    /** @type {bigint | null} */ avatar_leg_item_id;
    /** @type {bigint | null} */ avatar_weapon_item_id;
    /** @type {bigint | null} */ avatar_rear_item_id;
    /** @type {bigint | null} */ avatar_tail_item_id;
    /** @type {bigint | null} */ spirit_item_id;
    /** @type {string | null} */ look_optionsJson;
    /** @type {bigint | null} */ right_hand_item_id;
    /** @type {bigint | null} */ left_hand_item_id;
    /** @type {bigint | null} */ head_item_id;
    /** @type {bigint | null} */ upper_item_id;
    /** @type {bigint | null} */ lower_item_id;
    /** @type {bigint | null} */ hand_item_id;
    /** @type {bigint | null} */ leg_item_id;
    /** @type {bigint | null} */ guild_id;
    /** @type {string | null} */ guild_name;
    /** @type {bigint} */ family_id;
    /** @type {string} */ family_name;
    /** @type {bigint} */ user_created_at; // unix ms, the account's
    /** @type {bigint | null} */ user_returned_at; // unix ms, the account's return state began, null = never
    /** @type {number} */ care_mark_flags; // worked out by CareMark, not a column
    /** @type {number} */ cafe_type;
}
