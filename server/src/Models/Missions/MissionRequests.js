import { WorldWire } from "../Wires/WorldWire.js";
import { NpcLookRequest } from "../Tags/Requests/NpcLookRequest.js";
import { QuestProgressNotifyRequest } from "../Tags/Requests/QuestProgressNotifyRequest.js";
import { MissionGuideRewardClaimRequest } from "../Tags/Requests/MissionGuideRewardClaimRequest.js";
import { GrowthMissionRewardClaimRequest } from "../Tags/Requests/GrowthMissionRewardClaimRequest.js";
import { TodayMissionRewardClaimRequest } from "../Tags/Requests/TodayMissionRewardClaimRequest.js";

// World c2s requests of the quests and missions (payload after the 16-byte token, starting with [01])
export class MissionRequests {
    static TOKEN = Object.freeze({
        NPC_LOOK: NpcLookRequest.GUID,
        QUEST_PROGRESS_NOTIFY: QuestProgressNotifyRequest.GUID,
        MISSION_GUIDE_REWARD_CLAIM: MissionGuideRewardClaimRequest.GUID,
        GROWTH_MISSION_REWARD_CLAIM: GrowthMissionRewardClaimRequest.GUID,
        TODAY_MISSION_REWARD_CLAIM: TodayMissionRewardClaimRequest.GUID,
    });

    static NPC_LOOK_BYTES = 21;
    static QUEST_PROGRESS_NOTIFY_BYTES = 21;
    static MISSION_GUIDE_REWARD_CLAIM_BYTES = 25;
    static GROWTH_MISSION_REWARD_CLAIM_BYTES = 25;
    static TODAY_MISSION_REWARD_CLAIM_BYTES = 21;

    /** [token][01][u32 npcTargetId] @param {Buffer} body @returns {{ npcTargetId: number }} */
    static npcLook2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("npc look: no request");
        if (body.length !== MissionRequests.NPC_LOOK_BYTES) throw new Error(`npc look: ${body.length} bytes`);
        return { npcTargetId: body.readUInt32BE(17) };
    }

    /** [token][01][u32 code] @param {Buffer} body @returns {{ code: number }} */
    static questProgressNotify2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("quest progress notify: no request");
        if (body.length !== MissionRequests.QUEST_PROGRESS_NOTIFY_BYTES) throw new Error(`quest progress notify: ${body.length} bytes`);
        return { code: body.readUInt32BE(17) };
    }

    /**
     * [token][01][u32 chapter][u32 stage]: the chapter is the mission guide group, the stage its mission
     * @param {Buffer} body @returns {{ groupId: number, missionId: number }}
     */
    static missionGuideRewardClaim2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("mission guide reward claim: no request");
        if (body.length !== MissionRequests.MISSION_GUIDE_REWARD_CLAIM_BYTES) throw new Error(`mission guide reward claim: ${body.length} bytes`);
        return { groupId: body.readUInt32BE(17), missionId: body.readUInt32BE(21) };
    }

    /**
     * [token][01][u32 missionType][u32 growthMissionIndex]: GrowthMissionInfo.MissionType and Index
     * @param {Buffer} body @returns {{ missionType: number, missionNo: number }}
     */
    static growthMissionRewardClaim2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("growth mission reward claim: no request");
        if (body.length !== MissionRequests.GROWTH_MISSION_REWARD_CLAIM_BYTES) throw new Error(`growth mission reward claim: ${body.length} bytes`);
        return { missionType: body.readUInt32BE(17), missionNo: body.readUInt32BE(21) };
    }

    /** [token][01][u32 todayMissionId]: TodayMissionInfo.ID @param {Buffer} body @returns {{ todayMissionId: number }} */
    static todayMissionRewardClaim2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("today mission reward claim: no request");
        if (body.length !== MissionRequests.TODAY_MISSION_REWARD_CLAIM_BYTES) throw new Error(`today mission reward claim: ${body.length} bytes`);
        return { todayMissionId: body.readUInt32BE(17) };
    }
}
