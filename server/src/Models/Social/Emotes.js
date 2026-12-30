// the emote text and voice of an Emotion row
export class Emotes {
    static VOICE_MARK = ".Voice.";

    /** @param {string} sequence Emotion.EmotionSequence @returns {boolean} */
    static isVoice(sequence) {
        return sequence.includes(Emotes.VOICE_MARK);
    }

    /** @param {number} emotionId @returns {string} */
    static textKeyOf(emotionId) {
        return `HEROES_EMOTION_${emotionId}_NO_TARGET`;
    }

    /**
     * @param {{ emotionId: number, sequence: string }} emotion @param {string} actorName @param {Map<string, string>} textByToken
     * @returns {string | null} the emote text, null = none
     */
    static textOf({ emotionId, sequence }, actorName, textByToken) {
        if (Emotes.isVoice(sequence)) return `#heroes_emotion_${emotionId}_no_target ${actorName} HEROES_VOICE_EMOTION_SPEECH_${emotionId}`;
        return textByToken.has(Emotes.textKeyOf(emotionId)) ? `${Emotes.textKeyOf(emotionId)} ${actorName}` : null;
    }
}
