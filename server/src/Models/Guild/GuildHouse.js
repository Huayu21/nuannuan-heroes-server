/*
 * The guild house: one village channel per guild. Its endpoint id is the guild id in the 0x08-prefixed id space; the guild
 * state carries the same id before the house is entered. The whole house map is one area: everyone in the house sees everyone.
 */
export class GuildHouse {
    static ENDPOINT_ID_BASE = 0x08D0000000000000n;
    static NO_PARTITION = 0;
    static NO_CELL = 0;
    static NO_POSE = null;
    static AREA = "guild_house";

    /** @param {bigint} guildId @returns {bigint} */
    static endpointIdOf(guildId) {
        // endpoint id = base + guild id
        return GuildHouse.ENDPOINT_ID_BASE + BigInt(guildId);
    }

    /** @param {string} endpointText a channel as decimal text @returns {bigint | null} null = not a guild house endpoint id */
    static guildIdOfEndpointText(endpointText) {
        if (!/^\d+$/.test(endpointText)) return null;
        const endpointId = BigInt(endpointText);
        if (endpointId < GuildHouse.ENDPOINT_ID_BASE || endpointId.toString() !== endpointText) return null;
        // guild id = endpoint id - base
        return endpointId - GuildHouse.ENDPOINT_ID_BASE;
    }
}
