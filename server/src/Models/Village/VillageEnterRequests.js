import { VillageEnterEventNotifyIdsRequest } from "../Tags/Requests/VillageEnterEventNotifyIdsRequest.js";
import { VillageEnterFarmingDungeonTooltipsRequest } from "../Tags/Requests/VillageEnterFarmingDungeonTooltipsRequest.js";
import { VillageEnterHeroLeapCheckRequest } from "../Tags/Requests/VillageEnterHeroLeapCheckRequest.js";
import { VillageEnterHotSpringPowdersRequest } from "../Tags/Requests/VillageEnterHotSpringPowdersRequest.js";
import { VillageEnterProductListRequest } from "../Tags/Requests/VillageEnterProductListRequest.js";

// World c2s [token][01] requests the client sends after the village endpoint (first village load of a world load), each
// answered by its own frame;
// the farming-dungeon tooltips ask (always sent with the village enter) gets nothing of its own.
export class VillageEnterRequests {
    static TOKEN = Object.freeze({
        HOT_SPRING_POWDERS: VillageEnterHotSpringPowdersRequest.GUID,
        PRODUCT_LIST: VillageEnterProductListRequest.GUID,
        EVENT_NOTIFY_IDS: VillageEnterEventNotifyIdsRequest.GUID,
        FARMING_DUNGEON_TOOLTIPS: VillageEnterFarmingDungeonTooltipsRequest.GUID,
        HERO_LEAP_CHECK: VillageEnterHeroLeapCheckRequest.GUID,
    });

    static LENGTH = 17;
}
