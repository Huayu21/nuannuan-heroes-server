import { StoryRequestsPathPick } from "../Tags/Requests/StoryRequestsPathPick.js";
import { StoryTownGuideQueryRequest } from "../Tags/Requests/StoryTownGuideQueryRequest.js";
import { HeroPathQuestStartRequest } from "../Tags/Requests/HeroPathQuestStartRequest.js";
import { HeroPathClaimRequest } from "../Tags/Requests/HeroPathClaimRequest.js";

// World c2s requests of the story line (payload after the 16-byte token, starting with [01])
export class StoryRequests {
    static TOKEN = Object.freeze({
        PATH_PICK: StoryRequestsPathPick.GUID,
        TOWN_GUIDE_QUERY: StoryTownGuideQueryRequest.GUID,
        HERO_PATH_QUEST_START: HeroPathQuestStartRequest.GUID,
        HERO_PATH_CLAIM: HeroPathClaimRequest.GUID,
    });

    /** [token][01][u32 path][i32 weapon] @param {Buffer} body @returns {{ path: number, weapon: number }} */
    static pathPick2(body) {
        if (body.length !== 25) throw new Error(`path pick: ${body.length} bytes`);
        return { path: body.readUInt32BE(17), weapon: body.readInt32BE(21) };
    }

}
