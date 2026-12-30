import { ClassType } from "../Char/ClassType.js";
import { CLASS_GROUP_MASKS } from "./StatRules.js";

// CharacterRestrictionInfo mask of 'all' / 'str' / 'int' or a class name (one bit); another group throws
export const characterRestrictionMask = group => {
    if (Object.hasOwn(CLASS_GROUP_MASKS, group)) return CLASS_GROUP_MASKS[group];
    if (Object.hasOwn(ClassType, group) && Number.isInteger(ClassType[group])) return 2 ** ClassType[group];
    throw new Error(`class group ${group} is not in the cfg`);
};

// whether a class is in a CharacterRestrictionInfo group: bit classId of the group's CharacterRestriction mask
export const classInGroup = (group, classId) => (BigInt(characterRestrictionMask(group)) >> BigInt(classId)) % 2n === 1n;
