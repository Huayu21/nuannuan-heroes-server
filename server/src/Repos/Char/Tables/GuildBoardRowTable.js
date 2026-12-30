// one guild as the guild board lists it: the guild, its master and its member count
export class GuildBoardRowTable {
    /** @type {bigint} */ id;
    /** @type {string} */ guild_name;
    /** @type {string} */ notice;
    /** @type {string} */ introduction;
    /** @type {bigint} */ master_char_id;
    /** @type {string} */ master_char_name;
    /** @type {number} */ member_count;
}
