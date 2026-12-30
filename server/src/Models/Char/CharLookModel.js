import { BodyShape } from "./BodyShape.js";
import { ItemAttributes } from "../Item/ItemAttributes.js";
import { WeaponEffect } from "../Item/WeaponEffect.js";
import { ItemEnhance } from "../Item/ItemEnhance.js";
import { LookOptions } from "./LookOptions.js";

const NO_COLOUR = 0xFFFFFFFF;
const NO_LOOK = -1;
const NO_ENHANCE = -1;
const NO_BRIGHTNESS = -1;
const LOCKED_BUST = 0xFFFFFFFF;
const WORN_POLLUTION = 255;
const BEARD_CATEGORY = "BEARD";

const BODY_PART = 0;
const INNER_PART = 1;
const SKIN_EYE_PART = 2;
const HAIR_PART = 3;
// the two costume parts of the left hand: an item shows on the one its category gives (EquipPartInfo), the other stays empty
const LEFT_HAND_PARTS = [101, 102];
// the roster's key of the left hand's item; the item's own costume part is the one used
const LEFT_HAND_ROSTER_KEY = 102;
const SPIRIT_PART = 200;
const SKIN_KEY = 6;
const SKIN_SSS_KEY = 7;
const EYE_KEY = 8;
const EYEBROW_DECORATION = 0;
const MAKE_UP_DECORATION = 1;
const BEARD_DECORATION = 4;

// costume part -> the set part whose item gives its enhance effect
const ENHANCE_PARTS = { 100: "right_hand", 6: "head", 4: "upper", 5: "lower", 8: "hand", 7: "leg" };
// the set part of the weapon, whose effect value is the highest weapon effect the char can pick
const WEAPON_COLUMN = "right_hand";
// costume parts that list no effect once something is on them
const NO_EFFECT_PARTS = [BODY_PART, 9, 10, SPIRIT_PART];
// decoration part -> the worn item; 1 and 4 share the make-up part, the item's category tells them apart
const DECORATION_PARTS = { 1: "make_up", 2: "face_painting", 3: "scar", 4: "make_up", 6: "body_painting", 7: "lens" };
// the character select form: costume part -> the items that feed it, first found
const ROSTER_PARTS = {
    1: ["inner", "base_inner"],
    3: ["hair", "base_hair"],
    4: ["avatar_upper", "upper"],
    5: ["avatar_lower", "lower"],
    6: ["avatar_head", "head"],
    7: ["avatar_leg", "leg"],
    8: ["avatar_hand", "hand"],
    9: ["avatar_rear"],
    10: ["avatar_tail"],
    100: ["avatar_weapon", "right_hand"],
    102: ["left_hand"],
    200: ["spirit"],
};
const ROSTER_BASE_PARTS = { 1: ["base_inner"], 3: ["base_hair"] };
const ROSTER_POLLUTED_PARTS = [INNER_PART, HAIR_PART, SPIRIT_PART];
const ITEM_COLUMNS = [
    "base_body", "base_hair", "base_eyebrow", "base_inner",
    "body", "hair", "eyebrow", "inner", "scar", "face_painting", "body_painting", "make_up", "lens",
    "avatar_head", "avatar_upper", "avatar_lower", "avatar_hand", "avatar_leg", "avatar_weapon", "avatar_rear", "avatar_tail", "spirit",
    "right_hand", "left_hand", "head", "upper", "lower", "hand", "leg",
];

const channelKeys = part => [part * 3, part * 3 + 1, part * 3 + 2];
const paint = (val, key) => val?.[key] ?? 0;
const withHigh = (value, high) => ((high * 0x1000000) + (value & 0xFFFFFF));
const highOf = value => value >>> 24;

const WEAPON_EFFECT_OTHERS = 0;
const TAIL_PLACEHOLDER = 0;

export class CharLookModel {
    /** the items a look reads @param {object} char @returns {bigint[]} */
    static itemIds(char) {
        return ITEM_COLUMNS.map(column => char[`${column}_item_id`]).filter(id => id !== null && id !== undefined);
    }

    /**
     * @param {object} char @param {{ id: bigint, category: string, val: object }[]} items
     * @param {{ totalAtkLimitOver: number, weaponLevel: number | null, leftHandCostumePart: number | null }} weaponEffectBasis the char's total
     *   ATK_LimitOver, its weapon's level and the costume part of its left-hand item
     */
    constructor(char, items, weaponEffectBasis) {
        this._char = char;
        this._itemById = new Map(items.map(item => [item.id, item]));
        this._weaponEffectBasis = weaponEffectBasis;
    }

    _avatarValues() {
        return new Map(Object.entries(LookOptions.SHOWN_FLAG_OF_PART).map(([part, flag]) => [Number(part), Number(!this._char.look_options[flag])]));
    }

    _item(column) {
        return this._itemById.get(this._char[`${column}_item_id`]) ?? null;
    }

    // the shown item of a costume part: its avatar while the option shows it, else the equipment under it (the head and
    // the weapon by their own option, the upper, lower, hand and leg always, the rear, the tail and the spirit have none)
    _shownHead() {
        const avatar = this._item("avatar_head");
        if (avatar !== null && this._char.look_options.is_avatar_head_shown) return avatar;
        const own = this._item("head");
        if (own !== null && this._char.look_options.is_helmet_shown) return own;
        return null;
    }

    _shownUpper() {
        const avatar = this._item("avatar_upper");
        if (avatar !== null && this._char.look_options.is_avatar_upper_shown) return avatar;
        return this._item("upper");
    }

    _shownLower() {
        const avatar = this._item("avatar_lower");
        if (avatar !== null && this._char.look_options.is_avatar_lower_shown) return avatar;
        return this._item("lower");
    }

    _shownHand() {
        const avatar = this._item("avatar_hand");
        if (avatar !== null && this._char.look_options.is_avatar_hand_shown) return avatar;
        return this._item("hand");
    }

    _shownLeg() {
        const avatar = this._item("avatar_leg");
        if (avatar !== null && this._char.look_options.is_avatar_leg_shown) return avatar;
        return this._item("leg");
    }

    _shownWeapon() {
        const avatar = this._item("avatar_weapon");
        if (avatar !== null && this._char.look_options.is_avatar_weapon_shown) return avatar;
        const own = this._item("right_hand");
        if (own !== null && this._char.look_options.is_weapon_shown) return own;
        return null;
    }

    _shownRear() {
        const avatar = this._item("avatar_rear");
        return avatar !== null && this._char.look_options.is_avatar_rear_shown ? avatar : null;
    }

    _shownTail() {
        const avatar = this._item("avatar_tail");
        return avatar !== null && this._char.look_options.is_avatar_tail_shown ? avatar : null;
    }

    _shownSpirit() {
        const spirit = this._item("spirit");
        return spirit !== null && this._char.look_options.is_spirit_shown ? spirit : null;
    }

    // one costume part's shown item over the base look: its look value, colours, the avatar mark and the avatar's inner colours
    _wear(look, part, item, avatar) {
        look.avatarWorn.set(part, avatar === null ? 0 : 1);
        look.costumeTypes.set(part, item?.val.look ?? look.costumeTypes.get(part) ?? NO_LOOK);
        if (item !== null) {
            const wire = ItemAttributes.coloursInUse(item.val);
            channelKeys(part).forEach((colourKey, channel) => {
                look.colours.set(colourKey, wire[channel]);
                look.secondColours.set(colourKey, wire[channel + 3]);
            });
        } else {
            for (const colourKey of channelKeys(part)) {
                look.colours.set(colourKey, look.colours.get(colourKey) ?? NO_COLOUR);
                look.secondColours.set(colourKey, look.secondColours.get(colourKey) ?? NO_COLOUR);
            }
        }
        if (part !== HAIR_PART && part !== INNER_PART) look.pollution.set(part, 0);
        const inner = avatar?.val.cinner_color_sets?.[avatar.val.color_set_idx ?? 0];
        if (inner) channelKeys(part).forEach((colourKey, channel) => look.innerColours.push([colourKey, inner[channel]]));
    }

    // [c1, c2, c3] colour, [c4, c5, 0] second colour
    _channelColours(item) {
        const set = item?.val.color_sets?.[item.val.color_set_idx ?? 0];
        if (!set) return { first: [NO_COLOUR, NO_COLOUR, NO_COLOUR], second: [NO_COLOUR, NO_COLOUR, NO_COLOUR] };
        return { first: set.slice(0, 3), second: [set[3], set[4], 0] };
    }

    _putColours(firstMap, secondMap, keys, item) {
        const { first, second } = this._channelColours(item);
        keys.forEach((key, channel) => {
            firstMap.set(key, first[channel]);
            secondMap.set(key, second[channel]);
        });
    }

    /** the own body under whatever is worn */
    base() {
        const hair = this._item("base_hair");
        const inner = this._item("base_inner");
        const eyebrow = this._item("base_eyebrow");
        const body = this._item("base_body").val;
        const facePaint = this._item("face_painting")?.val;
        const { height, bust } = body.body_shape;
        const colours = new Map();
        const secondColours = new Map();
        this._putColours(colours, secondColours, channelKeys(HAIR_PART), hair);
        this._putColours(colours, secondColours, channelKeys(INNER_PART), inner);
        colours.set(SKIN_KEY, body.skin).set(SKIN_SSS_KEY, body.skin_sss).set(EYE_KEY, body.eye);
        secondColours.set(SKIN_KEY, NO_COLOUR).set(SKIN_SSS_KEY, NO_COLOUR).set(EYE_KEY, NO_COLOUR);
        const decorationColours = new Map();
        const decorationSecondColours = new Map();
        this._putColours(decorationColours, decorationSecondColours, channelKeys(EYEBROW_DECORATION), eyebrow);
        return {
            costumeTypes: new Map([[HAIR_PART, hair.val.look], [INNER_PART, inner.val.look]]),
            colours,
            secondColours,
            avatarWorn: new Map([[HAIR_PART, 0], [INNER_PART, 0], [SKIN_EYE_PART, 0]]),
            pollution: new Map([[HAIR_PART, WORN_POLLUTION], [INNER_PART, WORN_POLLUTION]]),
            enhanceEffects: new Map([[HAIR_PART, NO_ENHANCE], [INNER_PART, NO_ENHANCE], [SKIN_EYE_PART, NO_ENHANCE]]),
            decorationTypes: new Map([[EYEBROW_DECORATION, eyebrow.val.look]]),
            decorationColours,
            decorationSecondColours,
            innerColours: [],
            eyebrowBrightness: eyebrow.val.eyebrow_brightness ?? NO_BRIGHTNESS,
            beardBrightness: body.beard_brightness ?? NO_BRIGHTNESS,
            faceShininess: body.face_shininess,
            bodyShininess: body.body_shininess,
            height: Math.round(height * 100),
            bust: bust === undefined ? LOCKED_BUST : Math.round(bust * 100),
            facePaintX: paint(facePaint, "x"),
            facePaintY: paint(facePaint, "y"),
            facePaintRotate: paint(facePaint, "rotation"),
            facePaintScale: paint(facePaint, "scale"),
            hideHelmet: Number(!this._char.look_options.is_helmet_shown),
            weaponEffectPlaceholder: Number(this._weaponEffectMode() === WeaponEffect.NONE),
            hideWeapon: Number(!this._char.look_options.is_weapon_shown),
            hideSubWeapon: Number(!this._char.look_options.is_sub_weapon_shown),
            weaponEffect: 0,
            bodyPaintX: 0,
            bodyPaintY: 0,
            bodyPaintRotate: 0,
            bodyPaintScale: 0,
            bodyPaintSurface: 0,
            bodyPaintClip: 0,
            bodyPaintBlend: 0,
            morphs: CharLookModel._morphs(this._char.class_id, body.body_shape),
            avatarValues: this._avatarValues(),
        };
    }

    /** the base with everything worn over it */
    current() {
        const look = this.base();
        const ownBody = this._item("body");
        const eyebrow = this._item("eyebrow");
        const bodyPaint = this._item("body_painting")?.val;
        const leftHand = this._item("left_hand");

        this._wear(look, BODY_PART, ownBody, null);
        this._wear(look, INNER_PART, this._item("inner"), null);
        this._wear(look, HAIR_PART, this._item("hair"), null);

        const upper = this._shownUpper();
        this._wear(look, 4, upper, upper === this._item("avatar_upper") ? upper : null);

        const lower = this._shownLower();
        this._wear(look, 5, lower, lower === this._item("avatar_lower") ? lower : null);

        const head = this._shownHead();
        this._wear(look, 6, head, head === this._item("avatar_head") ? head : null);

        const leg = this._shownLeg();
        this._wear(look, 7, leg, leg === this._item("avatar_leg") ? leg : null);

        const hand = this._shownHand();
        this._wear(look, 8, hand, hand === this._item("avatar_hand") ? hand : null);

        const rear = this._shownRear();
        this._wear(look, 9, rear, rear);

        const tail = this._shownTail();
        this._wear(look, 10, tail, tail);

        const weapon = this._shownWeapon();
        this._wear(look, 100, weapon, weapon === this._item("avatar_weapon") ? weapon : null);

        const leftHandPart = leftHand === null ? null : this._weaponEffectBasis.leftHandCostumePart;
        for (const part of LEFT_HAND_PARTS) this._wear(look, part, part === leftHandPart ? leftHand : null, null);

        const spirit = this._shownSpirit();
        this._wear(look, SPIRIT_PART, spirit, null);
        look.pollution.set(BODY_PART, ownBody === null ? 0 : WORN_POLLUTION);
        look.pollution.set(SPIRIT_PART, spirit === null ? 0 : WORN_POLLUTION);
        for (const part of LEFT_HAND_PARTS) look.pollution.set(part, part === leftHandPart ? leftHand.val.pollution ?? 0 : 0);

        for (const [part, column] of Object.entries(ENHANCE_PARTS)) {
            look.enhanceEffects.set(Number(part), this._enhanceEffectOf(column));
        }
        for (const part of LEFT_HAND_PARTS) look.enhanceEffects.set(part, part === leftHandPart ? ItemEnhance.levelOf(leftHand.val) : NO_ENHANCE);
        for (const part of NO_EFFECT_PARTS) if (look.costumeTypes.get(part) !== NO_LOOK) look.enhanceEffects.set(part, NO_ENHANCE);

        if (eyebrow !== null) {
            look.decorationTypes.set(EYEBROW_DECORATION, eyebrow.val.look ?? NO_LOOK);
            this._putColours(look.decorationColours, look.decorationSecondColours, channelKeys(EYEBROW_DECORATION), eyebrow);
        }
        for (const [key, column] of Object.entries(DECORATION_PARTS)) {
            const part = Number(key);
            const worn = this._item(column);
            const isBeard = worn?.category === BEARD_CATEGORY;
            const item = (part === MAKE_UP_DECORATION && isBeard) || (part === BEARD_DECORATION && !isBeard) ? null : worn;
            look.decorationTypes.set(part, item?.val.look ?? NO_LOOK);
            this._putColours(look.decorationColours, look.decorationSecondColours, channelKeys(part), item);
        }

        look.eyebrowBrightness = (eyebrow ?? this._item("base_eyebrow")).val.eyebrow_brightness ?? NO_BRIGHTNESS;
        look.weaponEffect = this._weaponEffectMode();
        look.bodyPaintX = paint(bodyPaint, "x");
        look.bodyPaintY = paint(bodyPaint, "y");
        look.bodyPaintRotate = paint(bodyPaint, "rotation");
        look.bodyPaintScale = paint(bodyPaint, "scale");
        look.bodyPaintSurface = paint(bodyPaint, "surface");
        look.bodyPaintClip = paint(bodyPaint, "clip");
        look.bodyPaintBlend = paint(bodyPaint, "blend");
        if (ownBody?.val.body_shape !== undefined) this._applyBodyShape(look, ownBody.val);
        return look;
    }

    /**
     * the character select form of a layer: only the parts whose item has a look, skin and eye always, no avatar marks, the
     * colours of the items as stored
     * @param {boolean} isCurrent the worn look, else the own body
     */
    roster(isCurrent) {
        const sources = isCurrent ? ROSTER_PARTS : ROSTER_BASE_PARTS;
        const defaultBody = this._item("base_body").val;
        const body = (isCurrent ? this._item("body")?.val : undefined) ?? defaultBody;
        const facePaint = isCurrent ? this._item("face_painting")?.val : undefined;
        const bodyPaint = isCurrent ? this._item("body_painting")?.val : undefined;
        const bodyShape = body.body_shape;
        const look = {
            costumeTypes: new Map(), colours: new Map(), secondColours: new Map(), avatarWorn: new Map(), pollution: new Map(), enhanceEffects: new Map(),
            decorationTypes: new Map(), decorationColours: new Map(), decorationSecondColours: new Map(), innerColours: [],
        };
        for (const [key, columns] of Object.entries(sources)) {
            const item = this._firstItem(columns);
            if (item?.val.look === undefined) continue;
            const part = Number(key) === LEFT_HAND_ROSTER_KEY ? this._weaponEffectBasis.leftHandCostumePart : Number(key);
            if (part === null) continue;
            look.costumeTypes.set(part, item.val.look);
            this._putColours(look.colours, look.secondColours, channelKeys(part), item);
            const inner = item.val.cinner_color_sets?.[item.val.color_set_idx ?? 0];
            if (inner) channelKeys(part).forEach((colourKey, channel) => look.innerColours.push([colourKey, inner[channel]]));
            if (part !== SPIRIT_PART) look.avatarWorn.set(part, 0);
            look.pollution.set(part, ROSTER_POLLUTED_PARTS.includes(part) ? WORN_POLLUTION : 0);
            if (part === SPIRIT_PART) continue;
            look.enhanceEffects.set(part, isCurrent && ENHANCE_PARTS[part] ? this._enhanceEffectOf(ENHANCE_PARTS[part]) : NO_ENHANCE);
        }
        look.colours.set(SKIN_KEY, body.skin).set(SKIN_SSS_KEY, defaultBody.skin_sss).set(EYE_KEY, body.eye);
        look.secondColours.set(SKIN_KEY, NO_COLOUR).set(SKIN_SSS_KEY, NO_COLOUR).set(EYE_KEY, NO_COLOUR);
        look.avatarWorn.set(SKIN_EYE_PART, 0);
        look.enhanceEffects.set(SKIN_EYE_PART, NO_ENHANCE);

        const eyebrow = (isCurrent ? this._item("eyebrow") : null) ?? this._item("base_eyebrow");
        if (eyebrow?.val.look !== undefined) {
            look.decorationTypes.set(EYEBROW_DECORATION, body.eyebrow_type ?? eyebrow.val.look);
            this._putColours(look.decorationColours, look.decorationSecondColours, channelKeys(EYEBROW_DECORATION), eyebrow);
            if (body.eyebrow_color !== undefined) look.decorationColours.set(EYEBROW_DECORATION, body.eyebrow_color);
        }
        if (isCurrent) {
            for (const [key, column] of Object.entries(DECORATION_PARTS)) {
                const part = Number(key);
                const worn = this._item(column);
                const isBeard = worn?.category === BEARD_CATEGORY;
                const item = (part === MAKE_UP_DECORATION && isBeard) || (part === BEARD_DECORATION && !isBeard) ? null : worn;
                if (item?.val.look === undefined) continue;
                look.decorationTypes.set(part, item.val.look);
                this._putColours(look.decorationColours, look.decorationSecondColours, channelKeys(part), item);
            }
        }
        return {
            ...look,
            eyebrowBrightness: eyebrow?.val.eyebrow_brightness ?? NO_BRIGHTNESS,
            beardBrightness: defaultBody.beard_brightness ?? NO_BRIGHTNESS,
            faceShininess: body.face_shininess,
            bodyShininess: body.body_shininess,
            height: Math.round(bodyShape.height * 100),
            bust: bodyShape.bust === undefined ? LOCKED_BUST : Math.round(bodyShape.bust * 100),
            facePaintX: paint(facePaint, "x"),
            facePaintY: paint(facePaint, "y"),
            facePaintRotate: paint(facePaint, "rotation"),
            facePaintScale: paint(facePaint, "scale"),
            hideHelmet: isCurrent ? Number(!this._char.look_options.is_helmet_shown) : 0,
            weaponEffectPlaceholder: TAIL_PLACEHOLDER,
            hideWeapon: isCurrent ? Number(!this._char.look_options.is_weapon_shown) : 0,
            hideSubWeapon: isCurrent ? Number(!this._char.look_options.is_sub_weapon_shown) : 0,
            weaponEffect: isCurrent ? WeaponEffect.AUTO : WEAPON_EFFECT_OTHERS,
            bodyPaintX: paint(bodyPaint, "x"),
            bodyPaintY: paint(bodyPaint, "y"),
            bodyPaintRotate: paint(bodyPaint, "rotation"),
            bodyPaintScale: paint(bodyPaint, "scale"),
            bodyPaintSurface: paint(bodyPaint, "surface"),
            bodyPaintClip: paint(bodyPaint, "clip"),
            bodyPaintBlend: paint(bodyPaint, "blend"),
            morphs: CharLookModel._morphs(this._char.class_id, bodyShape),
        };
    }

    _firstItem(columns) {
        for (const column of columns) {
            const item = this._item(column);
            if (item !== null) return item;
        }
        return null;
    }

    /**
     * the effect value of a set part's item: its enhance level (0 when not enhanced, -1 with nothing worn); the weapon's is
     * the highest weapon effect the char can pick (WeaponEffect.fromAtkLimitOver of its enhance level, the char's total
     * ATK_LimitOver and the weapon's level)
     */
    _enhanceEffectOf(column) {
        const val = this._item(column)?.val;
        if (val === undefined) return NO_ENHANCE;
        if (column !== WEAPON_COLUMN) return ItemEnhance.levelOf(val);
        return WeaponEffect.fromAtkLimitOver(ItemEnhance.levelOf(val), this._weaponEffectBasis.totalAtkLimitOver, this._weaponEffectBasis.weaponLevel);
    }

    /** the weapon-effect setting this look carries: the set in use's, from the char's look options */
    _weaponEffectMode() {
        return this._char.look_options.weapon_effect;
    }

    // a saved body shape item replaces the shape and the skin; skin subsurface and the base look stay
    _applyBodyShape(look, val) {
        const { height, bust } = val.body_shape;
        if (val.skin !== undefined) look.colours.set(SKIN_KEY, withHigh(val.skin, highOf(look.colours.get(SKIN_KEY))));
        if (val.eye !== undefined) look.colours.set(EYE_KEY, withHigh(val.eye, highOf(look.colours.get(EYE_KEY))));
        if (val.eyebrow_type !== undefined) look.decorationTypes.set(EYEBROW_DECORATION, val.eyebrow_type);
        if (val.eyebrow_color !== undefined) look.decorationColours.set(EYEBROW_DECORATION, withHigh(val.eyebrow_color, highOf(look.decorationColours.get(EYEBROW_DECORATION))));
        if (val.face_shininess !== undefined) look.faceShininess = val.face_shininess;
        if (val.body_shininess !== undefined) look.bodyShininess = val.body_shininess;
        look.height = Math.round(height * 100);
        if (bust !== undefined) look.bust = Math.round(bust * 100);
        look.morphs = new Map([...CharLookModel._morphs(this._char.class_id, val.body_shape)].filter(([, magnitude]) => magnitude !== 0));
    }

    static _morphs(classId, bodyShape) {
        return new Map(BodyShape.toCoreMorphs(classId, bodyShape).map(({ morph, magnitude }) => [morph, Math.fround(magnitude)]));
    }
}
