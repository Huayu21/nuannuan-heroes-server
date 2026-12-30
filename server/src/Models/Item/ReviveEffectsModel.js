export class ReviveEffectsModel {
    static PHOENIX_FEATHER = "phoenix_feather_base";
    static PARTY_FEATHER = "party_resurrection_feather";
    static PARTY_GODDESS_PREFIX = "cash_revive_party";
    static REVIVE_HP_PERCENT = Object.freeze([1, 100]);
    static UNKNOWN_POST_REVIVE_RESET = Object.freeze([3, 0]);
    static UNKNOWN_EXTREME_MODE = Object.freeze([9, 0]);
    static ADD_STATUS_EFFECT_LEVEL = Object.freeze([7, 1]);
    static PERSONAL_INVINCIBLE = "revive_invincible_personal";
    static NORMAL_INVINCIBLE = "revive_invincible_normal";
    static GUILD_ADVANCED_FEATHER = "guild_advanced_feather";
    static GUILD_HIGHEST_FEATHER = "guild_highest_feather";
    static ROWS = Object.freeze({
        phoenix: [[2, 50, null], [8, 1, "revive_invincible_normal"]],
        partyFeather: [[1, 50, null], [7, 1, "revive_invincible_normal"]],
        goddess: [
            [...ReviveEffectsModel.REVIVE_HP_PERCENT, null],
            [...ReviveEffectsModel.UNKNOWN_POST_REVIVE_RESET, null],
            [...ReviveEffectsModel.UNKNOWN_EXTREME_MODE, null],
            [...ReviveEffectsModel.ADD_STATUS_EFFECT_LEVEL, ReviveEffectsModel.PERSONAL_INVINCIBLE],
        ],
        partyGoddess: [[1, 100, null], [3, 0, null], [9, 0, null], [7, 1, "revive_invincible_party"]],
        guildAdvancedFeather: [
            [...ReviveEffectsModel.REVIVE_HP_PERCENT, null],
            [...ReviveEffectsModel.UNKNOWN_POST_REVIVE_RESET, null],
            [...ReviveEffectsModel.UNKNOWN_EXTREME_MODE, null],
            [...ReviveEffectsModel.ADD_STATUS_EFFECT_LEVEL, ReviveEffectsModel.NORMAL_INVINCIBLE],
        ],
        guildHighestFeather: [
            [...ReviveEffectsModel.REVIVE_HP_PERCENT, null],
            [...ReviveEffectsModel.ADD_STATUS_EFFECT_LEVEL, ReviveEffectsModel.NORMAL_INVINCIBLE],
        ],
    });

    static isPartyFeather(itemClass) {
        return itemClass === ReviveEffectsModel.PARTY_FEATHER;
    }

    /** @param {string} itemClass @returns {boolean} a guild feather (used on a party member by name) */
    static isGuildFeather(itemClass) {
        return itemClass === ReviveEffectsModel.GUILD_ADVANCED_FEATHER || itemClass === ReviveEffectsModel.GUILD_HIGHEST_FEATHER;
    }

    /** the rows of a guild feather on the target @param {string} itemClass a guild feather @param {number} target */
    static guildFeatherRowsOf(itemClass, target) {
        const rows = itemClass === ReviveEffectsModel.GUILD_ADVANCED_FEATHER ? ReviveEffectsModel.ROWS.guildAdvancedFeather : ReviveEffectsModel.ROWS.guildHighestFeather;
        return rows.map(([effectType, value, name]) => ({ target, effectType, value, name }));
    }

    /** the rows of an item on each target @param {string} itemClass @param {number[]} targets member indexes */
    static rowsOf(itemClass, targets) {
        const rows = ReviveEffectsModel._rowsOfItem(itemClass);
        return targets.flatMap(target => rows.map(([effectType, value, name]) => ({ target, effectType, value, name })));
    }

    static _rowsOfItem(itemClass) {
        if (itemClass === ReviveEffectsModel.PHOENIX_FEATHER) return ReviveEffectsModel.ROWS.phoenix;
        if (itemClass === ReviveEffectsModel.PARTY_FEATHER) return ReviveEffectsModel.ROWS.partyFeather;
        return itemClass.startsWith(ReviveEffectsModel.PARTY_GODDESS_PREFIX) ? ReviveEffectsModel.ROWS.partyGoddess : ReviveEffectsModel.ROWS.goddess;
    }
}
