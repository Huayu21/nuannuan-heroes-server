// one boot-language Emotion row per emotion and class; required_class_key '' = every class
export class EmotionSequenceTable {
    /** @type {number} */ emotion_id;
    /** @type {string} */ emotion_sequence;
    /** @type {string} */ required_class_key;
    /** @type {string} */ required_item_class_key;
    /** @type {string} */ chat_command;
}
