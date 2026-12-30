import { BodyShape } from "./BodyShape.js";

const PART_OF_CATEGORY = Object.freeze({ HAIR: "hair", EYEBROW: "eyebrow" });
const COLOUR_SET_LENGTH = 5;
const NO_COLOUR = -1;
const HUNDREDTHS = 100;
const NO_BUST = -1;

// The looks of a char made on the character creation screen (CharCreateRequests.create2), in the shape NewCharacter.baseItems
// takes. The screen picks hair, eyebrow, skin, eye, height, bust and body morphs; the inner comes from the class's base looks.
export class NewCharacterPick {
    /**
     * @param {ReturnType<typeof import("./CharCreateRequests.js").CharCreateRequests.create2>} pick
     * @param {{ body: object, hair: object, eyebrow: object, inner: object }} baseLooks NewCharacterDefaults.looks of the class
     * @param {(itemClass: string) => number | null} costumeTypeOf EquipItemInfo.CostumeType of an item class
     * @returns {{ body: object, hair: object, eyebrow: object, inner: object }}
     */
    static looks(pick, baseLooks, costumeTypeOf) {
        const looks = { ...baseLooks };
        for (const part of pick.parts) {
            const name = PART_OF_CATEGORY[part.category];
            if (name === undefined) throw new Error(`pick: part category ${part.category}`);
            const look = costumeTypeOf(part.itemClass);
            if (look === null) throw new Error(`pick: ${part.itemClass} has no costume type`);
            const colours = [...part.colours, NO_COLOUR, NO_COLOUR].slice(0, COLOUR_SET_LENGTH).map(colour => colour >>> 0);
            looks[name] = { ...baseLooks[name], look, color_sets: [colours], color_set_idx: 0 };
        }
        const bodyShape = { ...BodyShape.defaults(pick.classId), ...BodyShape.fromMorphs(pick.classId, pick.morphs), height: pick.height / HUNDREDTHS };
        if (BodyShape.hasBust(pick.classId) && pick.bust !== NO_BUST) bodyShape.bust = pick.bust / HUNDREDTHS;
        looks.body = { ...baseLooks.body, skin: pick.skin >>> 0, eye: pick.eye >>> 0, body_shape: bodyShape };
        return looks;
    }
}
