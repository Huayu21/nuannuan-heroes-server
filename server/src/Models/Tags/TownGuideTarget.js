import { Tag } from "./Tag.js";

// (the town navigator's target: the first story guide of two classes, none for the rest)
export class TownGuideTarget extends Tag {
    static GUID = "422EC51A4E3030B7B7BC647FE3FC521B";
    static PRESENT = 1;
    static FIRST_STORY_CLASS_IDS = Object.freeze([26, 27]);
    static LANDMARK = "landmark_adv_guild";
    static GUIDE_TEXT_KEY = "GameUI_Heroes_Storyline_Character_First_Story_Guide";

    /** @param {number} tag the packet's wire code @param {number} classId @returns {Buffer} the frame bytes */
    static serial(tag, classId) {
        const hasGuide = this.FIRST_STORY_CLASS_IDS.includes(classId);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(hasGuide ? this.LANDMARK : ""),
            this._str(hasGuide ? this.GUIDE_TEXT_KEY : ""),
        ]));
    }
}
