import { Tag } from "./Tag.js";

// (a system message: a text key with its arguments)
export class SystemMessage extends Tag {
    static GUID = "4C60CF9566F4388F8DD21ADD28C347FB";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static CHAT_KIND = 0;
    static TELEPATHY_NOTICE_KIND = 1;
    static ANNOUNCE_KIND = 2;
    static DIALOG_KIND = 4;
    static FORCE_DIALOG_KIND = 5;
    static NOTICE_KIND = 9;
    static HAS_MESSAGE = 1;
    static RECEIVE_ITEM = "GameUI_Heroes_Mail_Receive_Item";
    static FATIGUE_REWARD = "GameUI_Heroes_GiveDaily_TotalFatiguePoint";
    static SHOP_SELL = "GameUI_Heroes_Chat_Shop_Sell";
    static RANDOM_ITEM_USE = "GameUI_Heroes_RandomItem_UseItem";
    static RANDOM_ITEM_GET = "GameUI_Heroes_RandomItem_GetItem";
    static FATIGUE_ENOUGH = "GameUI_Heroes_Fatigue_Enough";
    static FATIGUE_FREE = "GameUI_Heroes_Fatigue_Free";
    static CORE_BOOST_USE_NOTICE = "GameUI_Heroes_CoreBoost_Use_Notice";
    static CORE_BOOST_USE_NOTICE_ARGS = ["1", "10"];
    static TODAY_MISSION = "heroesUI_TodayMission_SystemMsg_194_1";
    static TODAY_MISSION_ARGS = ["1", "2", "event_golden_coupon_2607_kokr[EXPIRE:2030/01/01/00/0/0]", "2", "0", "198", "2", "200"];
    static FATIGUE_SPENT = "GameUI_Heroes_DestoryDaily_TotalFatiguePoint";
    static FATIGUE_SPENT_ARGS = ["10", "290"];
    static SKILL_ENHANCE = "GameUI_Heroes_SkillEnhance_{0}";
    static SKILL_ENHANCE_NEED_CHARGE_ARGS = ["NeedToChargePoint"];
    static RENAME_REFUSED = "GameUI_Heroes_EquipItemSetting_ModifyTabNameFail_NotAllowed_Character";
    static WEAPON_EFFECT_SET = "GameUI_Heroes_SelectWeaponEffect_Success";
    static PUT_FUND_SUCCESS = "GameUI_Heroes_WalletOperation_Result_PutFundSuccess";
    static TAKE_OUT_FUND_SUCCESS = "GameUI_Heroes_WalletOperation_Result_TakeOutFundSuccess";
    static RECEIVE_GOLD = "GameUI_Heroes_Mail_Receive_Gold";
    static GAMECOIN_CHARGE_SUCCESS = "GameUI_Heroes_GameCoin_MailReceive_Charge_Success";
    static GUILD_CAN_NOT_BUY_GP = "GameUI_Heroes_Guild_Fail_Can_Not_Buy_GP";
    static CRAFT_TOAST_KIND = 20;
    static CRAFT_COMPLETE = "GameUI_Heroes_Chat_Craft_Complete";
    static ADVANCED_FEATHER_NOT_DEAD = "GameUI_Heroes_AdvancedFeather_Fail_NotDead";
    static NO_ARGS = Object.freeze([]);
    static HERO_PATH_COMPLETE_GET_ITEM = "GameUI_Heroes_HeroPath_Complete_GetItem_SystemMessage";
    static INTERACTION_START_SUCCESS = "GameUI_Heroes_Interaction_Start_Success";
    static INTERACTION_REWARD_SUCCESS = "GameUI_Heroes_Interaction_Reward_Success";
    static DAILY_ITEM_GIVE = "GameUI_Heroes_DailyItemProcess_GiveItemMessage";
    static HOME_VVIP_REVIVE_GIVE_ARGS = Object.freeze(["cash_revive_solo_homevip_kr", "1", "3"]);

    /** @param {number} tag the packet's wire code @param {string} key @param {string[]} args @param {number} displayKind @returns {Buffer} the frame bytes */
    static serial(tag, key, args, displayKind) {
        return this._frame(tag, this._message(key, args, displayKind));
    }

    /** the same message on the route lane: wire code 0, the route first @param {string} key @param {string[]} args @param {number} displayKind @returns {Buffer} the frame bytes */
    static serialRouted(key, args, displayKind) {
        return this._frame(this.ROUTE_TAG, Buffer.concat([this.ROUTE, this._message(key, args, displayKind)]));
    }

    static _message(key, args, displayKind) {
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(displayKind),
            this._u8(this.HAS_MESSAGE),
            this._str(key),
            this._cp(args.length + 1),
            ...args.map(arg => this._str(arg)),
        ]);
    }
}
