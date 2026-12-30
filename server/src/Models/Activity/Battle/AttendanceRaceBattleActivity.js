import { BattleActivity } from "./BattleActivity.js";

// the attendance race event: it runs while one of its periods runs; a period's db3_id = its AttendanceRaceVersionInfo version
export class AttendanceRaceBattleActivity extends BattleActivity {
    static KEY = "attendance_race";
}
