import { Tag } from "./Tag.js";

export class NoticeBoardEntry extends Tag {
    static GUID = "B785E9A6A17737C3A35641BA1050E11B";
    static PRESENT = 1;
    static EXPIRE_WARNING_KEY = "expireWarning";
    static EXPIRE_WARNING_COMMAND = "cmd:open_expiring_item_dialog";
    static EXPIRE_WARNING_TEXT = "GameUI_Heroes_NoticeBoard_ExpireWarning_Hour";
    static EXPIRE_WARNING_HOURS = "24";
    static ROUTED_TAG = 0;
    static GUILD_KEY = "guild";
    static NO_DIALOG = null;
    static GUILD_DIALOG = "InGameGuildDialog";
    static UNKNOWN_3 = null;
    static UNKNOWN_4 = 4;
    static UNKNOWN_5 = 0;
    static JOIN_REQUESTED_KEY = "GameUI_Heroes_Guild_Sucess_JoinReq";
    static JOIN_ACCEPTED_KEY = "GameUI_Heroes_IngameGuildDialog_V2_Join_Accepted";
    static NO_ARGS = 1;
    static PLAYGUIDE_KEY = "playguide";
    static PLAYGUIDE_DIALOG = "PlayGuideDialog_V2";
    static PLAYGUIDE_REWARD_KEY = "GameUI_Heroes_Mission_Guide_Notice_Board_Reward";
    static PLAYGUIDE_REWARD_ARGS = Object.freeze(["1"]);
    static CRAFT_LEARN_PLAYGUIDE_REWARD_ARGS = Object.freeze(["2"]);
    static ITEM_TUNING_PLAYGUIDE_REWARD_ARGS = Object.freeze(["4"]);
    static HOMECAFE_KEY = "homecafe";
    static HOMECAFE_VIP_DIALOG = "show_param:CafeBonusDialog.2";
    static HOMECAFE_VIP_FIRST_KEY = "GameUI_Heroes_DailyItemProcess_homecafe_bonus_v2_First";
    static HOMECAFE_VVIP_DIALOG = "show_param:CafeBonusDialog.3";
    static HOMECAFE_VVIP_FIRST_KEY = "GameUI_Heroes_DailyItemProcess_account_homecafe_bonus_v2_First";

    /** the guild join requested notice @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialJoinRequested(tag) {
        return this._frame(tag, this._guildBody(this.NO_DIALOG, this.JOIN_REQUESTED_KEY));
    }

    /** the guild join accepted notice, routed by its GUID @returns {Buffer} the frame bytes */
    static serialJoinAccepted() {
        return this._frame(this.ROUTED_TAG, Buffer.concat([Buffer.from(this.GUID, "hex"), this._guildBody(this.GUILD_DIALOG, this.JOIN_ACCEPTED_KEY)]));
    }

    /** the HOME VIP service's first-activation notice @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialHomeCafeVipFirst(tag) {
        return this._frame(tag, this._entryBody(this.HOMECAFE_KEY, this.HOMECAFE_VIP_DIALOG, this.HOMECAFE_VIP_FIRST_KEY));
    }

    /** the HOME VVIP service's first-activation notice @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialHomeCafeVvipFirst(tag) {
        return this._frame(tag, this._entryBody(this.HOMECAFE_KEY, this.HOMECAFE_VVIP_DIALOG, this.HOMECAFE_VVIP_FIRST_KEY));
    }

    /** the mission guide's reward notice @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialPlayGuideReward(tag) {
        return this._playGuideRewardFrame(tag, this.PLAYGUIDE_REWARD_ARGS);
    }

    /** the mission guide's reward notice at a crafting teacher's first learn @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialCraftLearnPlayGuideReward(tag) {
        return this._playGuideRewardFrame(tag, this.CRAFT_LEARN_PLAYGUIDE_REWARD_ARGS);
    }

    /** the mission guide's reward notice after an item tuning @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialItemTuningPlayGuideReward(tag) {
        return this._playGuideRewardFrame(tag, this.ITEM_TUNING_PLAYGUIDE_REWARD_ARGS);
    }

    static _playGuideRewardFrame(tag, rewardArgs) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT), this._str(this.PLAYGUIDE_KEY), this._str(this.PLAYGUIDE_DIALOG), this._str(this.UNKNOWN_3), this._u32(this.UNKNOWN_4), this._u8(this.UNKNOWN_5),
            this._u8(this.PRESENT), this._str(this.PLAYGUIDE_REWARD_KEY), this._cp(rewardArgs.length + 1), ...rewardArgs.map(arg => this._str(arg)),
        ]));
    }

    /** [01][str "guild"][str dialog][str unknown3][u32 unknown4][u8 unknown5][01][str messageKey][cp no args] */
    static _guildBody(dialog, messageKey) {
        return Buffer.concat([
            this._u8(this.PRESENT), this._str(this.GUILD_KEY), this._str(dialog), this._str(this.UNKNOWN_3), this._u32(this.UNKNOWN_4), this._u8(this.UNKNOWN_5),
            this._u8(this.PRESENT), this._str(messageKey), this._cp(this.NO_ARGS),
        ]);
    }

    /** [01][str key][str dialog][str unknown3][u32 unknown4][u8 unknown5][01][str messageKey][cp no args] */
    static _entryBody(key, dialog, messageKey) {
        return Buffer.concat([
            this._u8(this.PRESENT), this._str(key), this._str(dialog), this._str(this.UNKNOWN_3), this._u32(this.UNKNOWN_4), this._u8(this.UNKNOWN_5),
            this._u8(this.PRESENT), this._str(messageKey), this._cp(this.NO_ARGS),
        ]);
    }

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this.serialExpireWarningHours(tag, this.EXPIRE_WARNING_HOURS);
    }

    /** the expiring item warning with its hours left @param {number} tag the packet's wire code @param {string} hours @returns {Buffer} the frame bytes */
    static serialExpireWarningHours(tag, hours) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(this.EXPIRE_WARNING_KEY),
            this._str(this.EXPIRE_WARNING_COMMAND),
            this._u32(0),
            this._u8(4),
            this._u16(1),
            this._str(this.EXPIRE_WARNING_TEXT),
            this._u8(2),
            this._str(hours),
        ]));
    }
}
