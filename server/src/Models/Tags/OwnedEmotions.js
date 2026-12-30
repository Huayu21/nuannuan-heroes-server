import { ClassType } from "../Char/ClassType.js";
import { Tag } from "./Tag.js";
/** @import { EmotionTable } from "../../Repos/Db3/Tables/EmotionTable.js" */

// (the emotions the char owns: those whose item class it holds in ItemTab, in the order it got the items; none limited,
// no new one)
export class OwnedEmotions extends Tag {
    static GUID = "BA567F4AE63D33A69A2B87E1D40F2083";
    static PRESENT = 1;
    static LIMITED = 0;
    static NO_EXPIRY = 0xFFFFFFFFFFFFFFFFn;
    static NO_NEW_EMOTION = -1;

    /**
     * @param {number} tag the packet's wire code
     * @param {number} classId
     * @param {string[]} emotionActItemClasses chars_has_emotion_acts.item_class_key
     * @param {string[]} furnitureItemClasses the item classes held in ItemTab.charTab105, in the order the char got them
     * @param {EmotionTable[]} emotions
     * @param {string | null} learnedItemClass the item class whose emotion was just learned, null = none
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, classId, emotionActItemClasses, furnitureItemClasses, emotions, learnedItemClass) {
        const heldOrder = new Map([...furnitureItemClasses, ...emotionActItemClasses].map((itemClass, index) => [itemClass, index]));
        const classKey = (Object.entries(ClassType).find(([, id]) => id === classId)?.[0] ?? "").toLowerCase();
        const owned = emotions
            .filter(row => (row.required_class_key === "" || row.required_class_key.toLowerCase() === classKey) && heldOrder.has(row.required_item_class_key))
            .toSorted((a, b) => heldOrder.get(a.required_item_class_key) - heldOrder.get(b.required_item_class_key));
        const emotionIds = [...new Set(owned.map(row => row.emotion_id))];
        const learned = learnedItemClass === null ? undefined : owned.find(row => row.required_item_class_key === learnedItemClass);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(emotionIds.length + 1),
            ...emotionIds.flatMap(emotionId => [this._u32(emotionId), this._u8(this.PRESENT), this._u8(this.LIMITED), this._u64(this.NO_EXPIRY)]),
            this._i32(learned === undefined ? this.NO_NEW_EMOTION : learned.emotion_id),
        ]));
    }
}
