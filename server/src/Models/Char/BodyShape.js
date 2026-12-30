import { ClassType } from "./ClassType.js";

const NULL_MORPH = 0;
const CONSTANT_MORPH_MAGNITUDE = 1;
const SLIDER_STEPS_PER_UNIT = 1000;

const partsOf = classId => Object.entries(classOf(classId)).filter(([, part]) => typeof part === "object");
const slidersOf = classId => partsOf(classId).filter(([, part]) => "negativeMorph" in part || "positiveMorph" in part);
const noNegativeZero = value => value + 0;

export class BodyShape {
    static lethita = {
        id: ClassType.lethita,
        height: { min: 0.97, max: 1.03, default: 1 },
        fat: { min: -1, max: 0.32, default: 0, negativeMorph: 37, positiveMorph: 36 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 31 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.26, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 41 },
    };

    static fiona = {
        id: ClassType.fiona,
        height: { min: 0.97, max: 1.03, default: 1 },
        bust: { min: 0.7, max: 1.31, default: 1 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 178, positiveMorph: 179 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 185, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
        constantMorph: 193,
    };

    static evy = {
        id: ClassType.evy,
        height: { min: 0.92, max: 0.98, default: 0.95 },
        bust: { min: 0.45, max: 1, default: 0.7 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
    };

    static kalok = {
        id: ClassType.kalok,
        height: { min: 0.97, max: 1.03, default: 1 },
        fat: { min: -1, max: 0.66, default: 0, negativeMorph: 26, positiveMorph: 27 },
        head: { min: -1, max: 1, default: 0, negativeMorph: 66, positiveMorph: 67 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 70, positiveMorph: 31 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 28, positiveMorph: 29 },
        leg: { min: -1, max: 0.59, default: 0, negativeMorph: 30, positiveMorph: 23 },
        shoulder: { min: -1, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 135 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 41 },
        lower: { min: -0.05, max: 1, default: 0, negativeMorph: 68, positiveMorph: 69 },
    };

    static kay = {
        id: ClassType.kay,
        height: { min: 0.97, max: 1.03, default: 1 },
        fat: { min: -1, max: 0.32, default: 0, negativeMorph: 37, positiveMorph: 36 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 31 },
        waist2: { min: -0.5, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 0.22, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.26, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 0.6, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 41 },
        constantMorph: 101,
    };

    static vella = {
        id: ClassType.vella,
        height: { min: 0.97, max: 1.03, default: 1 },
        bust: { min: 0.7, max: 1.31, default: 1 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -1, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
        constantMorph: 102,
    };

    static hurk = {
        id: ClassType.hurk,
        height: { min: 0.97, max: 1.03, default: 1 },
        fat: { min: -1, max: 1, default: 0, negativeMorph: 51, positiveMorph: 47 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 42, positiveMorph: 43 },
        waist2: { min: -0.5, max: 0, default: 0, negativeMorph: 140 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 48, positiveMorph: 49 },
        leg: { min: -1, max: 1, default: 0, negativeMorph: 45, positiveMorph: 46 },
        shoulder: { min: -1, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 134 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 44 },
    };

    static lynn = {
        id: ClassType.lynn,
        height: { min: 0.86, max: 0.92, default: 0.89 },
        bust: { min: 0.45, max: 1, default: 0.55 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
        constantMorph: 103,
    };

    static arisha = {
        id: ClassType.arisha,
        height: { min: 0.97, max: 1.03, default: 1 },
        bust: { min: 1, max: 1.33, default: 1.33 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
        constantMorph: 104,
    };

    static hagie = {
        id: ClassType.hagie,
        height: { min: 0.92, max: 0.98, default: 0.95 },
        fat: { min: -0.3, max: 0.35, default: 0, negativeMorph: 65, positiveMorph: 54 },
        waist: { min: -0.3, max: 0.6, default: 0, negativeMorph: 64, positiveMorph: 63 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 141 },
        arm: { min: -0.5, max: 0.9, default: 0, negativeMorph: 53, positiveMorph: 52 },
        leg: { min: -0.3, max: 0.3, default: 0, negativeMorph: 56, positiveMorph: 55 },
        shoulder: { min: -0.5, max: 0.5, default: 0, negativeMorph: 61, positiveMorph: 62 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 133 },
        muscle: { min: 0, max: 0.4, default: 0, negativeMorph: 60, positiveMorph: 59 },
        constantMorph: 105,
    };

    static delia = {
        id: ClassType.delia,
        height: { min: 0.89, max: 0.95, default: 0.92 },
        bust: { min: 0.45, max: 1.31, default: 1.2 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 72, positiveMorph: 73 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 137 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 74, positiveMorph: 75 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 71 },
        constantMorph: 106,
    };

    static miri = {
        id: ClassType.miri,
        height: { min: 0.88, max: 0.94, default: 0.91 },
        bust: { min: 0.45, max: 1.31, default: 1 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
        constantMorph: 107,
    };

    static grimden = {
        id: ClassType.grimden,
        height: { min: 0.97, max: 1.03, default: 1 },
        fat: { min: -0.5, max: 0.3, default: 0, negativeMorph: 76, positiveMorph: 78 },
        waist: { min: -1, max: 0.8, default: 0, negativeMorph: 79, positiveMorph: 80 },
        waist2: { min: -0.5, max: 0, default: 0, negativeMorph: 138 },
        arm: { min: -1, max: 0.8, default: 0, negativeMorph: 81, positiveMorph: 82 },
        leg: { min: -1, max: 1, default: 0, negativeMorph: 83, positiveMorph: 84 },
        shoulder: { min: -1, max: 1, default: 0, negativeMorph: 85, positiveMorph: 86 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 130 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 87 },
        constantMorph: 108,
    };

    static miul = {
        id: ClassType.miul,
        height: { min: 0.97, max: 1.03, default: 1 },
        bust: { min: 1, max: 1.33, default: 1.33 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 88 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
        constantMorph: 109,
    };

    static bel = {
        id: ClassType.bel,
        height: { min: 0.89, max: 0.96, default: 0.89 },
        bust: { min: 0.45, max: 1, default: 0.9 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 90, positiveMorph: 89 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 91, positiveMorph: 92 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 139 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 93, positiveMorph: 94 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 95, positiveMorph: 96 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 97, positiveMorph: 98 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 131 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 99 },
        constantMorph: 110,
    };

    static lethor = {
        id: ClassType.lethor,
        height: { min: 0.97, max: 1.03, default: 1 },
        bust: { min: 1, max: 1.31, default: 1.31 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
        constantMorph: 111,
    };

    static kael = {
        id: ClassType.kael,
        height: { min: 1.04, max: 1.1, default: 1.07 },
        fat: { min: -0.75, max: 0.45, default: 0, negativeMorph: 113, positiveMorph: 114 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 115, positiveMorph: 116 },
        waist2: { min: -0.85, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 117, positiveMorph: 118 },
        leg: { min: -0.7, max: 0.7, default: 0, negativeMorph: 119, positiveMorph: 120 },
        shoulder: { min: -1, max: 1, default: 0, negativeMorph: 121, positiveMorph: 122 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 132 },
        muscle: { min: 0, max: 0.9, default: 0, positiveMorph: 123 },
        constantMorph: 112,
    };

    static tessa = {
        id: ClassType.tessa,
        height: { min: 0.94, max: 1, default: 0.97 },
        bust: { min: 0.6, max: 1.31, default: 1.31 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
        constantMorph: 124,
    };

    static danah = {
        id: ClassType.danah,
        height: { min: 0.94, max: 1, default: 0.97 },
        bust: { min: 0.6, max: 1.31, default: 1.31 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
        constantMorph: 104,
    };

    static letty = {
        id: ClassType.letty,
        height: { min: 0.86, max: 1.03, default: 0.86 },
        bust: { min: 0.45, max: 1.31, default: 1.31 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
        constantMorph: 128,
    };

    static latiya = {
        id: ClassType.latiya,
        height: { min: 0.94, max: 1, default: 0.97 },
        bust: { min: 1, max: 1.31, default: 1.31 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
        constantMorph: 142,
    };

    static czern = {
        id: ClassType.czern,
        height: { min: 0.92, max: 0.98, default: 0.95 },
        bust: { min: 1, max: 1.31, default: 1.31 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 15 },
        constantMorph: 143,
    };

    static achel = {
        id: ClassType.achel,
        height: { min: 1.04, max: 1.1, default: 1.07 },
        fat: { min: -0.75, max: 0.45, default: 0, negativeMorph: 145, positiveMorph: 146 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 147, positiveMorph: 148 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 157 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 149, positiveMorph: 150 },
        leg: { min: -0.7, max: 0.7, default: 0, negativeMorph: 151, positiveMorph: 152 },
        shoulder: { min: -1, max: 1, default: 0, negativeMorph: 153, positiveMorph: 154 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 156 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 155 },
        constantMorph: 144,
    };

    static sou = {
        id: ClassType.sou,
        height: { min: 1, max: 1.09, default: 1.04 },
        fat: { min: -0.6, max: 0.3, default: 0, negativeMorph: 158, positiveMorph: 159 },
        waist: { min: -1, max: 0.75, default: 0, negativeMorph: 160, positiveMorph: 161 },
        waist2: { min: -0.85, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 162, positiveMorph: 163 },
        leg: { min: -0.7, max: 0.7, default: 0, negativeMorph: 164, positiveMorph: 165 },
        shoulder: { min: -1, max: 1, default: 0, negativeMorph: 166, positiveMorph: 167 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 168 },
        muscle: { min: 0, max: 0.9, default: 0, positiveMorph: 169 },
        constantMorph: 170,
    };

    static sanyaa = {
        id: ClassType.sanyaa,
        height: { min: 0.86, max: 0.95, default: 0.91 },
        bust: { min: 0.45, max: 1.31, default: 1.16 },
        fat: { min: -0.13, max: 0.37, default: 0, negativeMorph: 16, positiveMorph: 171 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 172 },
        leg: { min: -1, max: 0.58, default: 0, negativeMorph: 22, positiveMorph: 173 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 174 },
        shoulder2: { min: -0.5, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 0.67, default: 0, positiveMorph: 175 },
        constantMorph: 176,
    };

    static neamhain = {
        id: ClassType.neamhain,
        height: { min: 0.97, max: 1.03, default: 1 },
        bust: { min: 1, max: 1.31, default: 1.31 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 178, positiveMorph: 179 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 180, positiveMorph: 181 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 182 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 186, positiveMorph: 187 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 185, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 184 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 183 },
        constantMorph: 177,
    };

    static calia = {
        id: ClassType.calia,
        height: { min: 0.92, max: 0.98, default: 0.95 },
        bust: { min: 0.5, max: 1.31, default: 1.31 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 16, positiveMorph: 17 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 18, positiveMorph: 19 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 136 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 20, positiveMorph: 40 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 22, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 0.85, default: 0, negativeMorph: 24, positiveMorph: 25 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 191 },
        muscle: { min: 0, max: 0.85, default: 0, positiveMorph: 15 },
        constantMorph: 188,
    };

    static lumielle = {
        id: ClassType.lumielle,
        height: { min: 0.86, max: 0.95, default: 0.92 },
        bust: { min: 0.45, max: 1.31, default: 1.31 },
        fat: { min: -1, max: 0.49, default: 0, negativeMorph: 178, positiveMorph: 179 },
        waist: { min: -1, max: 1, default: 0, negativeMorph: 180, positiveMorph: 181 },
        waist2: { min: -1, max: 0, default: 0, negativeMorph: 182 },
        arm: { min: -1, max: 1, default: 0, negativeMorph: 186, positiveMorph: 187 },
        leg: { min: -1, max: 0.18, default: 0, negativeMorph: 185, positiveMorph: 23 },
        shoulder: { min: -0.43, max: 1, default: 0, negativeMorph: 24, positiveMorph: 184 },
        shoulder2: { min: -1, max: 0, default: 0, negativeMorph: 129 },
        muscle: { min: 0, max: 1, default: 0, positiveMorph: 183 },
        constantMorph: 177,
    };

    static sliders(classId) {
        return slidersOf(classId).map(([name]) => name);
    }

    static hasBust(classId) {
        return "bust" in classOf(classId);
    }

    static limits(classId) {
        return Object.fromEntries(partsOf(classId).map(([name, { min, max }]) => [name, { min, max }]));
    }

    static defaults(classId) {
        return Object.fromEntries(partsOf(classId).map(([name, part]) => [name, part.default]));
    }

    static toMorphs(classId, bodyShape) {
        const magnitudeByMorph = new Map([[NULL_MORPH, 0]]);
        for (const [name, { negativeMorph, positiveMorph }] of slidersOf(classId).filter(([name]) => name in bodyShape)) {
            const value = bodyShape[name];
            if (negativeMorph !== undefined) magnitudeByMorph.set(negativeMorph, value < 0 ? -value : 0);
            if (positiveMorph !== undefined) magnitudeByMorph.set(positiveMorph, value > 0 ? value : 0);
        }
        const { constantMorph } = classOf(classId);
        if (constantMorph !== undefined) magnitudeByMorph.set(constantMorph, CONSTANT_MORPH_MAGNITUDE);
        return [...magnitudeByMorph].sort(([a], [b]) => a - b).map(([morphIdU32, magnitude]) => ({ morphIdU32, magnitudeF32: Math.fround(magnitude) }));
    }

    /** the core form of the morph list (core appearance / item bodyShape): [{ morph, magnitude }], magnitude = the slider decimal */
    static toCoreMorphs(classId, bodyShape) {
        return BodyShape.toMorphs(classId, bodyShape).map(({ morphIdU32, magnitudeF32 }) => ({ morph: morphIdU32, magnitude: Math.round(magnitudeF32 * SLIDER_STEPS_PER_UNIT) / SLIDER_STEPS_PER_UNIT }));
    }

    static fromMorphs(classId, wireMorphs) {
        const magnitudeByMorph = new Map(wireMorphs.map(({ morphIdU32, magnitudeF32 }) => [morphIdU32, Math.round(magnitudeF32 * SLIDER_STEPS_PER_UNIT) / SLIDER_STEPS_PER_UNIT]));
        return Object.fromEntries(slidersOf(classId)
            .filter(([, { negativeMorph, positiveMorph }]) => magnitudeByMorph.has(negativeMorph) || magnitudeByMorph.has(positiveMorph))
            .map(([name, { negativeMorph, positiveMorph }]) => [name, noNegativeZero((magnitudeByMorph.get(positiveMorph) ?? 0) - (magnitudeByMorph.get(negativeMorph) ?? 0))]));
    }
}

const CLASS_BY_ID = new Map(Object.values(BodyShape).map(bodyClass => [bodyClass.id, bodyClass]));
function classOf(classId) {
    return CLASS_BY_ID.get(classId);
}
