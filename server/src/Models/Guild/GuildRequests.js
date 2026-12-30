import { GuildChat } from "../Tags/GuildChat.js";
import { GuildBoardRequest } from "../Tags/Requests/GuildBoardRequest.js";
import { GuildApplyRequest } from "../Tags/Requests/GuildApplyRequest.js";
import { GuildDisbandRequest } from "../Tags/Requests/GuildDisbandRequest.js";
import { GuildProfileRequest } from "../Tags/Requests/GuildProfileRequest.js";
import { GuildConnectRequest } from "../Tags/Requests/GuildConnectRequest.js";
import { GuildDialogListRequest } from "../Tags/Requests/GuildDialogListRequest.js";
import { GuildFarmHarvestRequest } from "../Tags/Requests/GuildFarmHarvestRequest.js";
import { GuildFarmWaterRequest } from "../Tags/Requests/GuildFarmWaterRequest.js";
import { GuildHouseDispenseRequest } from "../Tags/Requests/GuildHouseDispenseRequest.js";
import { GuildHouseObjectRequest } from "../Tags/Requests/GuildHouseObjectRequest.js";
import { GuildSupperBuffRequest } from "../Tags/Requests/GuildSupperBuffRequest.js";
import { GuildSupperUseRequest } from "../Tags/Requests/GuildSupperUseRequest.js";
import { GuildHouseEnterRequest } from "../Tags/Requests/GuildHouseEnterRequest.js";
import { GuildHouseLeaveRequest } from "../Tags/Requests/GuildHouseLeaveRequest.js";
import { GuildRankingViewRequest } from "../Tags/Requests/GuildRankingViewRequest.js";
import { GuildDialogPresenceRequest } from "../Tags/Requests/GuildDialogPresenceRequest.js";
import { GuildNameCheckRequest } from "../Tags/Requests/GuildNameCheckRequest.js";
import { GuildCreateRequest } from "../Tags/Requests/GuildCreateRequest.js";
import { GuildMissionPanelRequest } from "../Tags/Requests/GuildMissionPanelRequest.js";
import { GuildGpShopBuyRequest } from "../Tags/Requests/GuildGpShopBuyRequest.js";
import { GuildNoticeWriteRequest } from "../Tags/Requests/GuildNoticeWriteRequest.js";
import { GuildIntroductionWriteRequest } from "../Tags/Requests/GuildIntroductionWriteRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// c2s guild requests (payload after the 16-byte token, starting with [01])
export class GuildRequests {
    // the note stored when the apply ask carries none
    static NO_MESSAGE = "";
    static TOKEN = Object.freeze({
        DIALOG_LIST: GuildDialogListRequest.GUID,
        CHAT: GuildChat.GUID,
        BOARD: GuildBoardRequest.GUID,
        PROFILE: GuildProfileRequest.GUID,
        APPLY: GuildApplyRequest.GUID,
        DISBAND: GuildDisbandRequest.GUID,
        CONNECT: GuildConnectRequest.GUID,
        RANKING_VIEW: GuildRankingViewRequest.GUID,
        HOUSE_ENTER: GuildHouseEnterRequest.GUID,
        HOUSE_LEAVE: GuildHouseLeaveRequest.GUID,
        FARM_HARVEST: GuildFarmHarvestRequest.GUID,
        FARM_WATER: GuildFarmWaterRequest.GUID,
        HOUSE_DISPENSE: GuildHouseDispenseRequest.GUID,
        HOUSE_OBJECT: GuildHouseObjectRequest.GUID,
        SUPPER_USE: GuildSupperUseRequest.GUID,
        SUPPER_BUFF: GuildSupperBuffRequest.GUID,
        DIALOG_PRESENCE: GuildDialogPresenceRequest.GUID,
        NAME_CHECK: GuildNameCheckRequest.GUID,
        CREATE: GuildCreateRequest.GUID,
        MISSION_PANEL: GuildMissionPanelRequest.GUID,
        GP_SHOP_BUY: GuildGpShopBuyRequest.GUID,
        NOTICE_WRITE: GuildNoticeWriteRequest.GUID,
        INTRODUCTION_WRITE: GuildIntroductionWriteRequest.GUID,
    });

    static HOUSE_MOVE_LENGTH = 73;

    /** [token][01] @param {Buffer} body */
    static dialogList2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 17) throw new Error(`guild dialog list: ${body.length - 17} trailing bytes`);
    }

    /**
     * [token][01][str senderName][str senderNameAgain][u64 unknownSenderId][str text][u32 tail]
     * @param {Buffer} body
     * @returns {{ text: string | null, tail: number }}
     */
    static chat2(body) {
        WorldWire.readPresence(body, 16);
        const { end: afterName } = WorldWire.readStr(body, 17);
        const { end: afterNameAgain } = WorldWire.readStr(body, afterName);
        const { text, end } = WorldWire.readStr(body, afterNameAgain + 8);
        if (end + 4 !== body.length) throw new Error(`guild chat: ${body.length - end - 4} trailing bytes`);
        return { text, tail: body.readUInt32BE(end) };
    }

    /** [token][01][u32 unknown1][str unknown2][list u32 unknown3] @param {Buffer} body */
    static board2(body) {
        WorldWire.readPresence(body, 16);
        const { end } = WorldWire.readStr(body, 21);
        const { value: listCp, end: listAt } = WorldWire.readCp(body, end);
        if (listAt + (listCp - 1) * 4 !== body.length) throw new Error(`guild board: ${body.length - listAt - (listCp - 1) * 4} trailing bytes`);
    }

    /** [token][01][u64 guildId] @param {Buffer} body @returns {bigint} the guild asked */
    static profile2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 25) throw new Error(`guild profile: ${body.length - 25} trailing bytes`);
        return body.readBigUInt64BE(17);
    }

    /** [token][01][u64 guildId][str message][u8 unknown1] @param {Buffer} body @returns {{ guildId: bigint, message: string }} the guild applied to and the applicant's note */
    static apply2(body) {
        WorldWire.readPresence(body, 16);
        const { text: message, end } = WorldWire.readStr(body, 25);
        if (end + 1 !== body.length) throw new Error(`guild apply: ${body.length - end - 1} trailing bytes`);
        return { guildId: body.readBigUInt64BE(17), message: message ?? GuildRequests.NO_MESSAGE };
    }

    /** [token][01] @param {Buffer} body */
    static disband2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 17) throw new Error(`guild disband: ${body.length - 17} trailing bytes`);
    }

    /** [token][01][u64 guildId] @param {Buffer} body @returns {bigint} the guild asked */
    static connect2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 25) throw new Error(`guild connect: ${body.length - 25} trailing bytes`);
        return body.readBigUInt64BE(17);
    }

    /** [token][01][u32 board] @param {Buffer} body @returns {number} the board asked */
    static rankingView2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 21) throw new Error(`guild ranking view: ${body.length - 21} trailing bytes`);
        return body.readUInt32BE(17);
    }

    /** [token][01][u64 unknownId][48 bytes unknownBlock], the house enter and leave alike @param {Buffer} body */
    static houseMove2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== GuildRequests.HOUSE_MOVE_LENGTH) throw new Error(`guild house move: ${body.length} bytes`);
    }

    /** [token][01][u64 itemId] @param {Buffer} body @returns {bigint} the supper item */
    static supperUse2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 25) throw new Error(`guild supper use: ${body.length - 25} trailing bytes`);
        return body.readBigUInt64BE(17);
    }

    /** [token][01][str buffKey] @param {Buffer} body @returns {string | null} the buff asked */
    static supperBuff2(body) {
        WorldWire.readPresence(body, 16);
        const { text, end } = WorldWire.readStr(body, 17);
        if (end !== body.length) throw new Error(`guild supper buff: ${body.length - end} trailing bytes`);
        return text;
    }

    /** [token][01][u8 unknown1] @param {Buffer} body */
    static houseObject2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 18) throw new Error(`guild house object: ${body.length - 18} trailing bytes`);
    }

    /** [token][01][u32 slot] @param {Buffer} body @returns {number} the house object slot */
    static houseDispense2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 21) throw new Error(`guild house dispense: ${body.length - 21} trailing bytes`);
        return body.readUInt32BE(17);
    }

    /** [token][01][u32 plotId] @param {Buffer} body @returns {number} the plot */
    static farmHarvest2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 21) throw new Error(`guild farm harvest: ${body.length - 21} trailing bytes`);
        return body.readUInt32BE(17);
    }

    /** [token][01][u32 plotId][str consumedItemClass] @param {Buffer} body @returns {{ plotId: number, itemClass: string | null }} */
    static farmWater2(body) {
        WorldWire.readPresence(body, 16);
        const plotId = body.readUInt32BE(17);
        const { text: itemClass, end } = WorldWire.readStr(body, 21);
        if (end !== body.length) throw new Error(`guild farm water: ${body.length - end} trailing bytes`);
        return { plotId, itemClass };
    }

    /** [token][01] @param {Buffer} body */
    static dialogPresence2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 17) throw new Error(`guild dialog presence: ${body.length - 17} trailing bytes`);
    }

    /** [token][01][str guildName], the name check and the create alike @param {Buffer} body @returns {string | null} the guild name asked */
    static guildName2(body) {
        WorldWire.readPresence(body, 16);
        const { text, end } = WorldWire.readStr(body, 17);
        if (end !== body.length) throw new Error(`guild name: ${body.length - end} trailing bytes`);
        return text;
    }

    /** [token][01][u8 unknownPanelArgument] @param {Buffer} body */
    static missionPanel2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 18) throw new Error(`guild mission panel: ${body.length - 18} trailing bytes`);
    }

    /** [token][01][u32 unknown1][u32 unknown2][u32 unknown3] @param {Buffer} body */
    static gpShopBuy2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 29) throw new Error(`guild GP shop buy: ${body.length - 29} trailing bytes`);
    }

    /** [token][01][str text], the notice and the introduction write alike @param {Buffer} body @returns {string} the text written */
    static guildText2(body) {
        WorldWire.readPresence(body, 16);
        const { text, end } = WorldWire.readStr(body, 17);
        if (end !== body.length) throw new Error(`guild text: ${body.length - end} trailing bytes`);
        if (text === null) throw new Error("guild text: null string");
        return text;
    }
}
