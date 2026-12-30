import { BattleActivity } from "./BattleActivity.js";

// the feeding event: it runs while one of its periods runs; a period's db3_id = its FeedingEventInfo event
export class FeedingBattleActivity extends BattleActivity {
    static KEY = "feeding";
}
