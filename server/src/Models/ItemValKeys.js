/*
 * items.val keys (object root; a key the item has no data for is left out; json text in the column). Colours are one int: high << 24 | rgb
 * (0xFFFFFFFF = no colour). _idx starts at 0.
 */
export const itemValKeys = {
    // ---- any item ----
    item_class_key: "upper_eriu_male_6", // db3 ItemClass; base look items have none
    quantity: 1,
    is_bound: false,
    durability: 10000,
    durability_max: 10000,
    look: 6691, // costume type the item shows (a look change can change it)
    expires_at: 1893456000000, // unix milliseconds
    is_expiry_countdown: true, // EXPIRE shown as (-1)<unix seconds> (an exchange buy's ExpireIn, as the listing showed it), not as a date

    // 1..5 colour sets of 6 colours (Color1..6; sets stored before hold 5); color_set_idx = the set in use
    color_sets: [[0x2C2C2C, 0x332F2F, 0xC1B7AD, 0xC1B7AD, 0x000000, 0x000000]],
    color_set_idx: 0,
    cinner_color_sets: [null, [0xFF5997, 0xFFBFFF, 0, 0, 0]], // costume inner colours by colour set (attribute CINNER_COLOR_n); specialSkinColourFloatBitsByChannel of the part

    // enchant scrolls on slot 1 (and 2); _idx = the slot in use
    prefix_slots: ["supreme", "speedy"],
    prefix_idx: 0,
    suffix_slots: ["rage", "contemplation"],
    suffix_idx: 1,
    spirit_slots: [{ stat: "Critical", amount: 2 }, { stat: "Balance", amount: 2 }],
    spirit_idx: 1,

    enhance_level: 20,
    pollution: 53, // left hand only: pollutionByPart of part 102
    refine_order: 1,
    refine_stats: { ATK_LimitOver: 1320 },
    gem_kinds: [{ gem_type: "diamond", grade: 1 }],
    gem_stones: [{ socket_idx: 0, grade: 1, gemstone_info_id: 36, stats: [{ stat: "ATK", amount: 208 }] }],

    quality: 5,
    antibind: 3,
    is_restored: true,
    ability: 3101329,
    hairtone_match: -1,
    stored_value: "500", // attribute VALUE as text, e.g. the AP of capsule_ap_account (the client stacks by class and VALUE)
    class_attributes: { SYNTHESISGRADE: "B", BLOCK: "AVATAR_DASEM" }, // the db3 item key's [NAME:value] attributes no other key holds, shown as they are

    // ---- face / body painting ----
    x: 100,
    y: 100,
    rotation: 0,
    scale: 50,
    surface: -1, // body painting only
    clip: -1, // body painting only
    blend: -1, // body painting only

    // ---- eyebrow ----
    eyebrow_brightness: -1,

    // ---- body (the base body = chars.base_body_item_id; bodyshape_custom = a saved body shape worn on equip part 27) ----
    body_shape_name: "pretty", // bodyshape_custom only, max 16 characters (db3 FeatureMatrix BodyShapeItemNameMaxLength ZH-TW)
    skin: 0xFFFEFF,
    skin_sss: 0xFF2525, // base body only
    eye: 0xA7DAFF,
    eyebrow_type: 3000, // bodyshape_custom only
    eyebrow_color: 0x4F4133, // bodyshape_custom only
    face_shininess: 19,
    body_shininess: 9,
    beard_brightness: -1, // base body only
    // height, bust and the class's sliders (Char/BodyShape.js)
    body_shape: { height: 0.98, bust: 1, fat: -0.14, waist: -0.368, waist2: -0.454, arm: -0.4, leg: -0.574, shoulder: -0.315, shoulder2: -0.368, muscle: 0.13 },
};

// keys inside the nested values (checked against the keyword list as well)
export const itemValNestedKeys = ["stat", "amount", "gem_type", "grade", "socket_idx", "gemstone_info_id", "stats"];
