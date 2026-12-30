export class BlackWhiteColours {
    static CHANNELS = 6;
    static EVEN_CHANNEL_COLOUR = 0x191919;
    static ODD_CHANNEL_COLOUR = 0xE6E6E6;

    /** @returns {number[]} every colour channel of an item, by its index */
    static colours() {
        return Array.from({ length: BlackWhiteColours.CHANNELS }, (_, channel) => BlackWhiteColours.colourOf(channel));
    }

    // channel i: grey RGB 25 when i % 2 = 0, grey RGB 230 when i % 2 = 1
    /** @param {number} channel @returns {number} */
    static colourOf(channel) {
        return channel % 2 === 0 ? BlackWhiteColours.EVEN_CHANNEL_COLOUR : BlackWhiteColours.ODD_CHANNEL_COLOUR;
    }
}
