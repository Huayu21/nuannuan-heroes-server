import { PartyChat } from "../Tags/PartyChat.js";
import { EquipmentSetQuickSlotRequest } from "../Tags/Requests/EquipmentSetQuickSlotRequest.js";
import { PartyAcceptRequest } from "../Tags/Requests/PartyAcceptRequest.js";
import { PartyCoreBoostUseRequest } from "../Tags/Requests/PartyCoreBoostUseRequest.js";
import { PartyCreatePartyRequest } from "../Tags/Requests/PartyCreatePartyRequest.js";
import { PartyInfoRequest } from "../Tags/Requests/PartyInfoRequest.js";
import { PartyExpeditionChoiceRequest } from "../Tags/Requests/PartyExpeditionChoiceRequest.js";
import { PartyInviteRequest } from "../Tags/Requests/PartyInviteRequest.js";
import { PartyJoinShipRequest } from "../Tags/Requests/PartyJoinShipRequest.js";
import { PartyLeaveRequest } from "../Tags/Requests/PartyLeaveRequest.js";
import { PartyLeaveWithHostRequest } from "../Tags/Requests/PartyLeaveWithHostRequest.js";
import { PartyBlessStonePlaceRequest } from "../Tags/Requests/PartyBlessStonePlaceRequest.js";
import { PartyOpenShipRequest } from "../Tags/Requests/PartyOpenShipRequest.js";
import { PartyPromoteRequest } from "../Tags/Requests/PartyPromoteRequest.js";
import { PartyQuestLoadedRequest } from "../Tags/Requests/PartyQuestLoadedRequest.js";
import { PartyReadyRequest } from "../Tags/Requests/PartyReadyRequest.js";
import { PartyRejectRequest } from "../Tags/Requests/PartyRejectRequest.js";
import { PartyRetryVoteRequest } from "../Tags/Requests/PartyRetryVoteRequest.js";
import { PartyReloadArrivalRequest } from "../Tags/Requests/PartyReloadArrivalRequest.js";
import { PartyReloadInventoryRequest } from "../Tags/Requests/PartyReloadInventoryRequest.js";
import { PartyReloadQuestRecordsRequest } from "../Tags/Requests/PartyReloadQuestRecordsRequest.js";
import { PartyReloadRecordRequest } from "../Tags/Requests/PartyReloadRecordRequest.js";
import { PartyShipListRequest } from "../Tags/Requests/PartyShipListRequest.js";
import { PartyStartGameRequest } from "../Tags/Requests/PartyStartGameRequest.js";
import { PartyUseReviveItemRequest } from "../Tags/Requests/PartyUseReviveItemRequest.js";
import { RegisterServerMessage } from "../Tags/Requests/RegisterServerMessage.js";
import { WorldWire } from "../Wires/WorldWire.js";

// c2s party requests on the world leg (payload after the 16-byte token, starting with [01]). Tokens = register-banner row
// GUIDs.
export class PartyRequests {
    static BLESS_STONE_PLACED = 1;

    static TOKEN = Object.freeze({
        CREATE_PARTY: PartyCreatePartyRequest.GUID,
        OPEN_SHIP: PartyOpenShipRequest.GUID,
        REGISTER_SERVER: RegisterServerMessage.GUID, // (= the solo fight load)
        INVITE: PartyInviteRequest.GUID,
        ACCEPT: PartyAcceptRequest.GUID,
        REJECT: PartyRejectRequest.GUID,
        JOIN_SHIP: PartyJoinShipRequest.GUID,
        READY: PartyReadyRequest.GUID,
        LEAVE: PartyLeaveRequest.GUID, // (= the solo abandon)
        // a member's answer to the leader's abandon: leave the battle with the leader or not
        LEAVE_WITH_HOST: PartyLeaveWithHostRequest.GUID,
        START_GAME: PartyStartGameRequest.GUID,
        QUEST_LOADED: PartyQuestLoadedRequest.GUID,
        PARTY_CHAT: PartyChat.GUID,
        USE_REVIVE_ITEM: PartyUseReviveItemRequest.GUID, // (= the solo goddess prompt)
        CORE_BOOST_USE: PartyCoreBoostUseRequest.GUID,
        // the solo expedition choice; the party leader's [01][01] is the back to dock (the same
        // 18 bytes as solo)
        EXPEDITION_CHOICE: PartyExpeditionChoiceRequest.GUID,
        // the sailing map's ship query of one quest
        SHIP_LIST: PartyShipListRequest.GUID,
        // a quick slot set while the char is in a party battle (= the town's set quick slot)
        BATTLE_SET_QUICK_SLOT: EquipmentSetQuickSlotRequest.GUID,
        // the client's reload (= the quest flow's records / settlement ack / village arrival)
        RELOAD_INVENTORY: PartyReloadInventoryRequest.GUID,
        RELOAD_RECORD: PartyReloadRecordRequest.GUID,
        RELOAD_QUEST_RECORDS: PartyReloadQuestRecordsRequest.GUID,
        RELOAD_ARRIVAL: PartyReloadArrivalRequest.GUID,
        // a ship member's vote in the leader's retry dialog
        RETRY_VOTE: PartyRetryVoteRequest.GUID,
        // a ship member places a bless stone on the ship
        BLESS_STONE_PLACE: PartyBlessStonePlaceRequest.GUID,
        // a member advertises its party on the board
        PROMOTE: PartyPromoteRequest.GUID,
        // the board's detail of one ship
        PARTY_INFO: PartyInfoRequest.GUID,
    });

    static isReloadToken(token) {
        const T = PartyRequests.TOKEN;
        return [T.RELOAD_INVENTORY, T.RELOAD_RECORD, T.RELOAD_QUEST_RECORDS, T.RELOAD_ARRIVAL].includes(token);
    }

    /** @param {Buffer} body @returns {bigint} */
    static reloadRecordTicks2(body) {
        if (body.length !== 33) throw new Error(`reload record: ${body.length} bytes`);
        return body.readBigUInt64BE(17);
    }

    static EXPEDITION_CHOICE = Object.freeze({ RETRY: 0, BACK: 1 });

    static LEAVE_WITH_HOST = Object.freeze({ NO: 0, YES: 1 });

    static RETRY_VOTE_MODE = Object.freeze({ DIALOG_OPENED: 0, ACCEPTED: 1 });

    /** the leader's [01][u8 choice] at the end of a battle @param {Buffer} body @returns {boolean} */
    static isBackToDock(body) {
        return body.length === 18 && body[16] === 0x01 && body[17] === PartyRequests.EXPEDITION_CHOICE.BACK;
    }

    /** the leader's [01][u8 choice] at the end of a battle @param {Buffer} body @returns {boolean} */
    static isRetry(body) {
        return body.length === 18 && body[16] === 0x01 && body[17] === PartyRequests.EXPEDITION_CHOICE.RETRY;
    }

    /** the leader's [01][u8 choice] at the end of a battle, retry or back to dock @param {Buffer} body @returns {boolean} */
    static isPartyExpeditionChoice(body) {
        return body.length === 18 && body[16] === 0x01 && Object.values(PartyRequests.EXPEDITION_CHOICE).includes(body[17]);
    }

    /**
     * a member's retry vote: [01][u8 mode][01][str questId][cp count + 1][u64 x count]; mode 0 (dialog opened) carries "", mode 1
     * (accepted) the quest
     * @param {Buffer} body
     * @returns {{ mode: number, questId: string }}
     */
    static retryVote2(body) {
        if (!WorldWire.readPresence(body, 16) || !WorldWire.readPresence(body, 18)) throw new Error(`retry vote: absent part in ${body.length} bytes`);
        const questId = WorldWire.readStr(body, 19);
        const ids = WorldWire.readCp(body, questId.end);
        const end = ids.end + Math.max(ids.value - 1, 0) * 8;
        if (end !== body.length) throw new Error(`retry vote: ${body.length - end} trailing bytes`);
        return { mode: body[17], questId: questId.text };
    }

    static isPartyToken(token) {
        return Object.values(PartyRequests.TOKEN).includes(token);
    }

    /** [token][01][str itemClass] @param {Buffer} body @returns {string} the item class */
    static reviveItem2(body) {
        const { text, end } = WorldWire.readStr(body, 17);
        if (end !== body.length) throw new Error(`revive item: ${body.length - end} trailing bytes`);
        return text;
    }

    /** the name typed into an invite @param {Buffer} body @returns {string} */
    static invite2(body) {
        const name = WorldWire.readStr(body, 17);
        if (name.end !== body.length) throw new Error(`invite: ${body.length - name.end} trailing bytes`);
        return name.text;
    }

    /** the party an invite is answered for @param {Buffer} body @returns {bigint} */
    static partyId2(body) {
        if (body.length !== 25) throw new Error(`invite answer: ${body.length} bytes`);
        return body.readBigUInt64BE(17);
    }

    /**
     * a line of party chat ([str sender][str family][u64 family id][str text][u8][str][u32]); family name and id
     * are not read, they come from the sender's user
     * @param {Buffer} body
     * @returns {{ senderName: string, text: string, tailFlag: number, tailText: string | null, tailValue: number }}
     */
    static partyChat2(body) {
        const senderName = WorldWire.readStr(body, 17);
        const familyName = WorldWire.readStr(body, senderName.end);
        const text = WorldWire.readStr(body, familyName.end + 8);
        const tailText = WorldWire.readStr(body, text.end + 1);
        const end = tailText.end + 4;
        if (end !== body.length) throw new Error(`party chat: ${body.length - end} trailing bytes`);
        return { senderName: senderName.text, text: text.text, tailFlag: body[text.end], tailText: tailText.text, tailValue: body.readUInt32BE(tailText.end) };
    }

    /**
     * a new party
     * @param {Buffer} body
     * @returns {{ title: string, capacity: number, info: { option00: number, flag2: number, flag3: number, iFlag1: number, words: number[] } }}
     */
    static createParty2(body) {
        const title = WorldWire.readStr(body, 22);
        const words = [0, 1, 2, 3, 4, 5, 6, 7].map(index => body.readUInt32BE(title.end + index * 4));
        const end = title.end + 34;
        if (end !== body.length) throw new Error(`create party: ${body.length - end} trailing bytes`);
        return { title: title.text, capacity: body.readUInt32BE(18), info: { option00: body[17], flag2: body[title.end + 32], flag3: body[title.end + 33], iFlag1: 0, words } };
    }

    /** a member's ready flag @param {Buffer} body @returns {number} */
    static ready2(body) {
        if (body.length !== 18) throw new Error(`ready: ${body.length} bytes`);
        return body[17];
    }

    /** a member's answer to leave with the leader: 1 yes, 0 no @param {Buffer} body @returns {number} */
    static leaveWithHost2(body) {
        if (body.length !== 18) throw new Error(`leave with host: ${body.length} bytes`);
        return body[17];
    }

    /**
     * a ship member's bless stone placement: [token][01][u32 unknownBlessToken][u8 unknownIsPlaced][u32 unknown3]
     * @param {Buffer} body @returns {{ unknownBlessToken: number, unknownIsPlaced: number, unknown3: number }}
     */
    static blessStonePlace2(body) {
        if (body.length !== 26) throw new Error(`bless stone place: ${body.length} bytes`);
        return { unknownBlessToken: body.readUInt32BE(17), unknownIsPlaced: body[21], unknown3: body.readUInt32BE(22) };
    }

    /** a member's core boost use flag @param {Buffer} body @returns {number} */
    static coreBoostUse2(body) {
        if (body.length !== 18) throw new Error(`core boost use: ${body.length} bytes`);
        return body[17];
    }

    /** the promote ask carries nothing but its presence @param {Buffer} body */
    static promote2(body) {
        if (body.length !== 17 || !WorldWire.readPresence(body, 16)) throw new Error(`promote: ${body.length} bytes`);
    }

    /** the party whose detail the board asks @param {Buffer} body @returns {bigint} */
    static partyInfo2(body) {
        if (body.length !== 25 || !WorldWire.readPresence(body, 16)) throw new Error(`party info: ${body.length} bytes`);
        return body.readBigUInt64BE(17);
    }

    /** the leader boards: the relay host id of its game, null without a game @param {Buffer} body @returns {number | null} */
    static registerServer2(body) {
        if (!WorldWire.readPresence(body, 17)) {
            if (body.length !== 18) throw new Error(`register server: ${body.length - 18} trailing bytes`);
            return null;
        }
        let at = 18;
        for (let text = 0; text < 4; text += 1) at = WorldWire.readStr(body, at).end;
        const dsIp = WorldWire.readStr(body, at + 4);
        const end = dsIp.end + 4;
        if (end !== body.length) throw new Error(`register server: ${body.length - end} trailing bytes`);
        return body.readUInt32BE(at);
    }

    /** the quest the sailing map asks the ships of (db3 QuestCommonInfo.QuestIndex) @param {Buffer} body @returns {number} */
    static shipList2(body) {
        if (body.length !== 33) throw new Error(`ship list: ${body.length} bytes`);
        return body.readUInt32BE(17);
    }

    // the optional quest selection of a boarding: [p][str quest][L u64]
    static _afterSelection2(body, at) {
        if (!WorldWire.readPresence(body, at)) return at + 1;
        const quest = WorldWire.readStr(body, at + 1);
        const ids = WorldWire.readCp(body, quest.end);
        return ids.end + Math.max(ids.value - 1, 0) * 8;
    }

    /**
     * a ship opened; ship = the values a party keeps of the ship options (client ShipOptionInfo), null without options
     * @param {Buffer} body
     * @returns {{ questKey: string, title: string, capacity: number, shipFlag: number, ship: object | null }}
     */
    static openShip2(body) {
        const questKey = WorldWire.readStr(body, 17);
        const title = WorldWire.readStr(body, questKey.end);
        const optionAt = title.end + 4;
        if (!WorldWire.readPresence(body, optionAt)) {
            const end = PartyRequests._afterSelection2(body, optionAt + 1) + 1;
            if (end !== body.length) throw new Error(`open ship: ${body.length - end} trailing bytes`);
            return { questKey: questKey.text, title: title.text, capacity: 0, shipFlag: 0, ship: null };
        }
        const at = optionAt + 1;
        const bosses = WorldWire.readCp(body, at + 38);
        const bossesAt = bosses.end;
        const selectedBossQuestIds = Array.from({ length: Math.max(bosses.value - 1, 0) }, (_, index) => body.readUInt32BE(bossesAt + index * 4));
        const after = bossesAt + selectedBossQuestIds.length * 4;
        const end = PartyRequests._afterSelection2(body, after + 44) + 1;
        if (end !== body.length) throw new Error(`open ship: ${body.length - end} trailing bytes`);
        return {
            questKey: questKey.text, title: title.text, capacity: body.readUInt32BE(at), shipFlag: body[at + 33],
            ship: {
                minLevel: body.readUInt32BE(at + 12), maxLevel: body.readUInt32BE(at + 16), isPartyOnly: body.readUInt32BE(at + 20), difficulty: body.readUInt32BE(at + 28),
                isPracticeMode: body[after], practiceHp: body.readUInt32BE(after + 1), practicePhase: body.readUInt32BE(after + 5), userDsMode: body[after + 9],
                swearMemberLimit: body.readInt32BE(at + 4), untilForceStart: body.readInt32BE(at + 8), selectedBossQuestIds,
            },
        };
    }

    /** the ship to board: its party id, or from an invite the party id cut to an int32 @param {Buffer} body @returns {bigint} */
    static joinShip2(body) {
        const end = PartyRequests._afterSelection2(body, 28) + 1;
        if (end !== body.length) throw new Error(`join ship: ${body.length - end} trailing bytes`);
        return body.readBigUInt64BE(17);
    }
}
