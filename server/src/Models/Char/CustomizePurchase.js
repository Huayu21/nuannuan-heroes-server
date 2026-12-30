import { EquipPart } from "../Names.js";
import { BodyShape } from "./BodyShape.js";
import { AccountCurrencies } from "../Wallet/AccountCurrencies.js";
import { CustomizePurchaseRequest } from "../Tags/Requests/CustomizePurchaseRequest.js";
/** @import { CustomizeAppearanceSettings } from "../Tags/Requests/CustomizePurchaseRequest.js" */

// a hair / makeup bought in the customize window: the new look item (the ask's three colours, its costume type, its term), the part
// it is worn on and how it is paid (a coupon of the category, or cash by db3 CustomizePriceInfo)
export class CustomizePurchase {
    // the worn part of a customize product's category (CustomizeItemInfo.Category), each item worn on buy as hair and makeup are
    // (assumption for the dress-room cart's categories: the part of the chars column of that name); an APPEARANCE change is a saved
    // body shape worn on the body part (APPEARANCE_ITEM_CLASS); a BEARD is worn on the make-up part (CharLookModel tells it by its
    // category); HAIR_COLOR and INNER_COLOR recolour the worn item (COLOUR_CHANGE_PART_OF_CATEGORY), no new item
    static PART_OF_CATEGORY = Object.freeze({
        APPEARANCE: EquipPart.body,
        BEARD: EquipPart.make_up,
        HAIR: EquipPart.hair, MAKEUP: EquipPart.make_up, INNERARMOR: EquipPart.inner, SCAR: EquipPart.scar, FACEPAINTING: EquipPart.face_painting,
        BODYPAINTING: EquipPart.body_painting, LENS: EquipPart.lens, AVATAR_HELM: EquipPart.avatar_head, AVATAR_TUNIC: EquipPart.avatar_upper,
        AVATAR_PANTS: EquipPart.avatar_lower, AVATAR_GLOVES: EquipPart.avatar_hand, AVATAR_BOOTS: EquipPart.avatar_leg,
    });
    static APPEARANCE_CATEGORY = "APPEARANCE";
    // a colour change voucher recolours the item worn on its part with the ask's three colours (assumption: the colour set in use)
    static COLOUR_CHANGE_PART_OF_CATEGORY = Object.freeze({ HAIR_COLOR: EquipPart.hair, INNER_COLOR: EquipPart.inner });
    // a painting's settings, in the order the purchase carries them (assumption: the look's order, CharLookModel facePaint* / bodyPaint*)
    static FACE_PAINTING_FIELDS = Object.freeze(["x", "y", "rotation", "scale"]);
    static BODY_PAINTING_FIELDS = Object.freeze(["x", "y", "rotation", "scale", "surface", "clip", "blend"]);
    // what an appearance change makes: the saved body shape item (db3 Category BODYSHAPE)
    static APPEARANCE_ITEM_CLASS = "bodyshape_custom";
    // the purchase carries height and bust x100
    static BODY_SCALE = 100;
    // a costume package bought here is the box item, not worn (opened later by the item use)
    static PACKAGE_CATEGORY = "AVATAR_PACKAGE";
    static NO_COUPON = 0xFFFFFFFFFFFFFFFFn;
    // the coupon's item lasts 30 days (cash_freepass_30_hair; db3 TargetDuration is null)
    static COUPON_DURATION_DAYS = 30;
    static PERMANENT_DURATION_DAYS = -1;
    static COLOUR_SET_LENGTH = 5;
    static NO_COLOUR = 0xFFFFFFFF;
    static ITEM_IS_BOUND = false;
    static DAY_MS = 86_400_000;

    // the users column a cash item is paid from, by the ask's currency
    static WALLET_COLUMN_OF_CURRENCY = Object.freeze({
        [CustomizePurchaseRequest.CURRENCY.NPOINT]: AccountCurrencies.NPOINT,
        [CustomizePurchaseRequest.CURRENCY.HERO_COIN]: AccountCurrencies.GOLD_2ND,
    });

    /** @param {number} currency CustomizePurchaseRequest.CURRENCY @returns {string | null} the users column, null = a currency not known */
    static walletColumnOf(currency) {
        return Object.hasOwn(this.WALLET_COLUMN_OF_CURRENCY, currency) ? this.WALLET_COLUMN_OF_CURRENCY[currency] : null;
    }

    /** @param {bigint} couponUid @returns {boolean} the ask pays with a coupon */
    static isCouponPayment(couponUid) {
        return couponUid !== this.NO_COUPON;
    }

    /** @param {number} durationDays @param {number} now unix ms @returns {number | null} unix ms, null = never */
    static expiresAtOf(durationDays, now) {
        return durationDays === this.PERMANENT_DURATION_DAYS ? null : now + durationDays * this.DAY_MS;
    }

    /** a package box's val: its class, one piece, its expiry @param {{ productKey: string, expiresAt: number | null }} box @returns {object} */
    static packageVal({ productKey, expiresAt }) {
        return { item_class_key: productKey, quantity: 1, is_bound: this.ITEM_IS_BOUND, ...(expiresAt === null ? {} : { expires_at: expiresAt }) };
    }

    /** a painting's val fields from its settings @param {readonly string[]} fields @param {number[]} values @returns {object} */
    static paintingFieldsOf(fields, values) {
        return Object.fromEntries(fields.map((field, at) => [field, values[at]]));
    }

    /**
     * the worn item recoloured: the colour set in use takes the ask's three colours
     * @param {{ val: object }} item @param {number[]} colours @returns {object} the new val
     */
    static recolouredVal(item, colours) {
        const idx = item.val.color_set_idx ?? 0;
        const sets = item.val.color_sets ?? [];
        const colourSet = [...colours, ...Array(this.COLOUR_SET_LENGTH).fill(this.NO_COLOUR)].slice(0, this.COLOUR_SET_LENGTH).map(colour => colour >>> 0);
        return { ...item.val, color_sets: Array.from({ length: Math.max(sets.length, idx + 1) }, (none, at) => (at === idx ? colourSet : sets[at])), color_set_idx: idx };
    }

    /**
     * the saved body shape an appearance change makes: height and bust (x100 on the wire), the class's sliders from the morphs
     * (BodyShape.fromMorphs), the skin, eye and eyebrow, the shininess and the shape's name
     * @param {{ appearance: CustomizeAppearanceSettings, classId: number, eyebrowType: number, expiresAt: number | null }} change
     * @returns {object}
     */
    static bodyShapeVal({ appearance, classId, eyebrowType, expiresAt }) {
        const morphs = appearance.morphs.map(({ morph, magnitude }) => ({ morphIdU32: morph, magnitudeF32: magnitude }));
        const bodyShape = {
            ...BodyShape.defaults(classId),
            height: appearance.height / this.BODY_SCALE,
            ...(BodyShape.hasBust(classId) ? { bust: appearance.bust / this.BODY_SCALE } : {}),
            ...BodyShape.fromMorphs(classId, morphs),
        };
        return {
            item_class_key: this.APPEARANCE_ITEM_CLASS, quantity: 1, is_bound: this.ITEM_IS_BOUND,
            body_shape: bodyShape, body_shape_name: appearance.name,
            skin: appearance.skin, eye: appearance.eye, eyebrow_type: eyebrowType, eyebrow_color: appearance.eyebrowColor,
            face_shininess: appearance.faceShininess, body_shininess: appearance.bodyShininess,
            ...(expiresAt === null ? {} : { expires_at: expiresAt }),
        };
    }

    /**
     * the new item's val: its class, one piece, the ask's colours as the first colour set, the costume type when it has one
     * @param {{ productKey: string, colours: number[], look: number | null, expiresAt: number | null }} item
     * @returns {object}
     */
    static itemVal({ productKey, colours, look, expiresAt }) {
        const colourSet = [...colours, ...Array(this.COLOUR_SET_LENGTH).fill(this.NO_COLOUR)].slice(0, this.COLOUR_SET_LENGTH).map(colour => colour >>> 0);
        return {
            item_class_key: productKey, quantity: 1, is_bound: this.ITEM_IS_BOUND,
            ...(look === null ? {} : { look }),
            color_sets: [colourSet], color_set_idx: 0,
            ...(expiresAt === null ? {} : { expires_at: expiresAt }),
        };
    }
}
