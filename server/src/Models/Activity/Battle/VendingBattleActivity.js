import { BattleActivity } from "./BattleActivity.js";

// the vending machine event: it runs while one of its periods runs; a period's db3_id = its vending machine event
export class VendingBattleActivity extends BattleActivity {
    static KEY = "vending";
}
