import { GuildHouse } from "../Models/Guild/GuildHouse.js";

export class SubjectKeys {
    /** @param {string | number | bigint} channel @returns {string} */
    static channel(channel) {
        const guildId = GuildHouse.guildIdOfEndpointText(String(channel));
        return guildId === null ? `channel:${channel}` : SubjectKeys.guildHouse(guildId);
    }

    /** @param {bigint} guildId @returns {string} */
    static guildHouse(guildId) {
        return `${guildId}@guildhouse`;
    }

    /** @param {string | bigint} partyId @returns {string} */
    static party(partyId) {
        return `party:${partyId}`;
    }

    /** @param {string} charId @returns {string} the party the char is a member of */
    static charParty(charId) {
        return `char:${charId}:party`;
    }

    /** @param {string} charId @returns {string} the party the char's expedition runs under */
    static charExpeditionParty(charId) {
        return `char:${charId}:expeditionParty`;
    }

    /** @param {bigint} guildId @returns {string} */
    static guildOnline(guildId) {
        return `guild:${guildId}:online`;
    }

    /** @param {string} subjectKey @returns {string} */
    static members(subjectKey) {
        return `${subjectKey}:members`;
    }
}
