/*
 * Part name <-> wire part number (the core keys body slots by name, the codec owns the numbers).
 * Names = the equip part / costume part / colour / decoration part labels, plus the core's names for parts not
 * labelled there. Numbers are the wire values.
 */

export const EQUIP_PART_NAMES = {
    1: "rightHand", 2: "leftHand", 3: "subWeapon", 4: "head", 5: "upper", 6: "lower", 7: "hand", 8: "leg",
    9: "rhod", 10: "insignia", 11: "rightFinger", 12: "leftFinger", 13: "earring", 14: "belt", 15: "charm", 16: "artifact",
    17: "rightWrist", 18: "leftWrist", 19: "necklace", 21: "avatarHair", 22: "eyeBrow", 23: "eyeColor", 24: "scar",
    25: "painting", 26: "bodyPainting", 27: "bodyShape", 28: "makeUp", 29: "skinColor", 30: "innerArmor",
    31: "badge", 32: "epauletA", 33: "epauletB", 34: "lens",
    54: "avatarHelm", 55: "avatarTunic", 56: "avatarPants", 57: "avatarGloves", 58: "avatarBoots",
    59: "avatarWeapon", 60: "avatarRear", 61: "avatarTail", 62: "avatarSubWeapon", 63: "spiritCreature",
};
// alias names of the same parts accepted on input
const EQUIP_PART_ALIASES = { facePainting: 25, epaulet: 32, rightEpaulet: 32, leftEpaulet: 33, avatarWeaponSub: 62, hair: 21, avatarDoll: 63 };

export const COSTUME_PART_NAMES = {
    1: "innerArmor", 2: "skinEye", 3: "hair", 4: "upper", 5: "lower", 6: "head", 7: "leg", 8: "hand",
    9: "avatarRear", 10: "avatarTail", 100: "rightHand", 101: "leftHand", 102: "spellbook", 200: "avatarDoll",
};

export const DECORATION_PART_NAMES = { 0: "eyebrow", 1: "makeUp", 2: "facePainting", 3: "scar", 4: "beard", 6: "bodyPainting", 7: "lens" };

const SKIN_EYE_KEYS = { 6: "skin", 7: "skinSubsurface", 8: "eye" };
export const colourKeyName = key => SKIN_EYE_KEYS[key]
    ?? `${COSTUME_PART_NAMES[Math.floor(key / 3)] ?? `unknownPart${Math.floor(key / 3)}`}.channel${key % 3 + 1}`;
export const decorationColourKeyName = key => `${DECORATION_PART_NAMES[Math.floor(key / 3)] ?? `unknownDecoration${Math.floor(key / 3)}`}.channel${key % 3 + 1}`;

const invert = table => Object.fromEntries(Object.entries(table).map(([number, name]) => [name, Number(number)]));
const equipNumbers = { ...EQUIP_PART_ALIASES, ...invert(EQUIP_PART_NAMES) };
const costumeNumbers = invert(COSTUME_PART_NAMES);
const decorationNumbers = invert(DECORATION_PART_NAMES);
const colourNumbers = Object.fromEntries(Array.from({ length: 700 }, (_, key) => [colourKeyName(key), key]));
const decorationColourNumbers = Object.fromEntries(Array.from({ length: 30 }, (_, key) => [decorationColourKeyName(key), key]));

const numberFrom = (numbers, kind) => key => {
    if (/^-?\d+$/.test(String(key))) return Number(key);
    if (/^#\d+$/.test(key)) return Number(key.slice(1));
    const unnamed = /^unknown(?:Part|Decoration)(\d+)$/.exec(key);
    if (unnamed) return Number(unnamed[1]);
    if (numbers[key] === undefined) throw new Error(`no ${kind} part number for name "${key}"`);
    return numbers[key];
};
export const equipPartNumber = numberFrom(equipNumbers, "equip");
export const costumePartNumber = numberFrom(costumeNumbers, "costume");
export const decorationPartNumber = numberFrom(decorationNumbers, "decoration");
export const colourKeyNumber = numberFrom(colourNumbers, "colour key");
export const decorationColourKeyNumber = numberFrom(decorationColourNumbers, "decoration colour key");
