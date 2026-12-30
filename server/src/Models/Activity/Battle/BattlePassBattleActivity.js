import { BattleActivity } from "./BattleActivity.js";

// the battle pass event: it runs while one of its periods runs; a period's db3_id = its BattlePassV2MainInfo pass
export class BattlePassBattleActivity extends BattleActivity {
    static KEY = "battle_pass";
}
