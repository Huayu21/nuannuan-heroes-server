import { Tag } from "./Tag.js";
/** @import { CfgBattlesTable } from "../../Repos/Battle/Tables/CfgBattlesTable.js" */
/** @import { QuestInfoTable } from "../../Repos/Db3/Tables/QuestInfoTable.js" */

// (the start of a fight: the quest's layout and mode switches)
// entry sector = sectors[0].sector_no
// mode flags = 0x4 difficulty 999 | 0x8 QuestSet 5000 | 0x10 QuestSet 9000 | 0x20 practice | 0x200 QuestSet 5010
//   | 0x400 solo difficulty 5 | 0x800 QuestSet 5020 | 0x1000 QuestSet 5020 with "_record" in the quest key
//   | 0x8000 a Hero's Path season battle (alone)
export class GameStart extends Tag {
    static GUID = "DDA94155AF9A3EEF8B8CAAEAC280D6D3";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static GAME_MODE_A = 0;
    static GAME_MODE_B = 0;
    static NO_CURRENT_SECTOR = 0xFFFFFFFF;
    static TOTAL_TREASURE_BOX = 0;
    static KEEPS_STATE = 0;
    static MODE_FLAGS = 0;
    static PRACTICE_MODE_FLAGS = 0x20;
    static SOLO_DIFFICULTY_MODE_FLAGS = 0x400;
    static SOLO_DIFFICULTY = 5;
    static EQUAL_MODE_FLAGS = 4;
    static EQUAL_DIFFICULTY = 999;
    static STRUGGLE_TOWER_MODE_FLAGS = 0x8;
    static STRUGGLE_TOWER_QUEST_SET = 5000;
    static SUICIDE_SQUAD_MODE_FLAGS = 0x10;
    static SUICIDE_SQUAD_QUEST_SET = 9000;
    static MIRAGE_TOWER_MODE_FLAGS = 0x200;
    static MIRAGE_TOWER_QUEST_SET = 5010;
    static TRAINING_GROUND_MODE_FLAGS = 0x800;
    static TRAINING_GROUND_QUEST_SET = 5020;
    static RECORD_TRAINING_GROUND_MODE_FLAGS = 0x1000;
    static RECORD_TRAINING_GROUND_KEY_MARK = "_record";
    static PRACTICE_HP_PERCENT = 100;
    static PRACTICE_PHASE_INDEX = 0;
    static NO_QUEST_START_HOUR = -1;
    static QUEST_HOURS_PER_SECTOR_MOVE = 0;
    static DIFFICULTY = 2;
    static DECREASE_TIME = 1;
    static NO_UID = -1;
    static NO_KEY = 0xFFFFFFFF;
    static IN_PARTY = 1;
    static SOLO = 0;
    static QUEST_RANDOM_SCALE = 170;
    static GUILD_QUEST_MOD = 60;
    static SHIP_GUILD_QUEST_MOD = 63;
    static NO_COMPANION_QUEST_MOD = -1;
    static COMPANION_FAVORABILITY_LEVEL = 0;
    static QUICK_QUEST_MODE = 0;
    static CHAINING_QUEST_MODE = 0;
    static UNKNOWN_55 = 1;
    static FLOW_RESTART_PLAYER_COUNT = 1;
    static FLOW_RESTART_QUEST_RANDOM_SCALE = 0;
    static FLOW_RESTART_GUILD_QUEST_MOD = 90;
    static HERO_PATH_MODE_FLAGS = 0x8000;
    static HERO_PATH_PRACTICE_HP_PERCENT = 0;
    static HERO_PATH_PRACTICE_PHASE_INDEX = 0;
    static HERO_PATH_SEASON_HEADERS = Object.freeze(new Map([
        ["quest_heropath_S1", Object.freeze({ questRandomScale: 214, guildQuestMod: 61 })],
        ["quest_heropath_S2", Object.freeze({ questRandomScale: 231, guildQuestMod: 56 })],
        ["quest_heropath_S3", Object.freeze({ questRandomScale: 133, guildQuestMod: 61 })],
    ]));

    static _sector(sector) {
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(sector.sector_no),
            this._str(sector.map_name),
            this._cp(sector.entity_scripts.length + 1),
            ...sector.entity_scripts.map(script => this._str(script)),
            this._cp(sector.exits.length + 1),
            ...sector.exits.flatMap(exit => [
                this._u8(this.PRESENT),
                this._u32(exit.from_sector_no),
                this._str(exit.trigger_name),
                this._u32(exit.to_sector_no),
                this._str(exit.landmark_name),
            ]),
            this._cp(sector.targets.length + 1),
            ...sector.targets.flatMap(target => [this._str(target.target_name), this._u32(target.target_value)]),
            this._cp(this.EMPTY_LIST),
            this._cp(this.EMPTY_LIST),
            this._u8(this.KEEPS_STATE),
            this._str(sector.landmark_name),
        ]);
    }

    /**
     * @param {QuestInfoTable} questInfo
     * @returns {number} the mode flags the quest's kind sets
     */
    static _questKindModeFlags(questInfo) {
        switch (questInfo.quest_set) {
            case this.STRUGGLE_TOWER_QUEST_SET: return this.STRUGGLE_TOWER_MODE_FLAGS;
            case this.SUICIDE_SQUAD_QUEST_SET: return this.SUICIDE_SQUAD_MODE_FLAGS;
            case this.MIRAGE_TOWER_QUEST_SET: return this.MIRAGE_TOWER_MODE_FLAGS;
            case this.TRAINING_GROUND_QUEST_SET:
                return this.TRAINING_GROUND_MODE_FLAGS
                    | (questInfo.quest_key.includes(this.RECORD_TRAINING_GROUND_KEY_MARK) ? this.RECORD_TRAINING_GROUND_MODE_FLAGS : this.MODE_FLAGS);
            default: return this.MODE_FLAGS;
        }
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {CfgBattlesTable} battle
     * @param {QuestInfoTable} questInfo of the battle's quest
     * @param {number} startedPlayerCount the members who start
     * @param {number} rebalanceLevel the highest level among them
     * @param {boolean} isParty
     * @param {{ difficulty: number, isPracticeMode: boolean, practiceHpPercent?: number, practicePhaseIndex?: number }} mode
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, battle, questInfo, startedPlayerCount, rebalanceLevel, isParty, mode) {
        return this._serialOf(tag, battle, questInfo, startedPlayerCount, rebalanceLevel, isParty, mode.difficulty, this._departureHeader(questInfo, isParty, mode, this.GUILD_QUEST_MOD));
    }

    /**
     * a party ship's start: the one guild quest mod of every ship
     * @param {number} tag the packet's wire code
     * @param {CfgBattlesTable} battle
     * @param {QuestInfoTable} questInfo of the battle's quest
     * @param {number} startedPlayerCount the members who start
     * @param {number} rebalanceLevel the highest level among them
     * @param {boolean} isParty
     * @param {{ difficulty: number, isPracticeMode: boolean, practiceHpPercent?: number, practicePhaseIndex?: number }} mode
     * @returns {Buffer} the frame bytes
     */
    static serialShip(tag, battle, questInfo, startedPlayerCount, rebalanceLevel, isParty, mode) {
        return this._serialOf(tag, battle, questInfo, startedPlayerCount, rebalanceLevel, isParty, mode.difficulty, this._departureHeader(questInfo, isParty, mode, this.SHIP_GUILD_QUEST_MOD));
    }

    /**
     * a Hero's Path season battle's start: the season quest's own header, the quest's level as the rebalance level
     * @param {number} tag the packet's wire code
     * @param {CfgBattlesTable} battle
     * @param {QuestInfoTable} questInfo of the season quest
     * @param {number} startedPlayerCount the members who start
     * @param {boolean} isParty
     * @param {number} difficulty
     * @returns {Buffer} the frame bytes
     */
    static serialHeroPath(tag, battle, questInfo, startedPlayerCount, isParty, difficulty) {
        const seasonHeader = this.HERO_PATH_SEASON_HEADERS.get(questInfo.quest_key);
        if (seasonHeader === undefined) throw new RangeError(`${this.name}: ${questInfo.quest_key} is no Hero's Path season quest`);
        return this._serialOf(tag, battle, questInfo, startedPlayerCount, questInfo.quest_level, isParty, difficulty, {
            modeFlags: this.HERO_PATH_MODE_FLAGS,
            practiceHpPercent: this.HERO_PATH_PRACTICE_HP_PERCENT,
            practicePhaseIndex: this.HERO_PATH_PRACTICE_PHASE_INDEX,
            questRandomScale: seasonHeader.questRandomScale,
            guildQuestMod: seasonHeader.guildQuestMod,
        });
    }

    /**
     * the next flow of a battle whose flow ended without a settlement, for the one member who stays in it: its fight in the quest's entry
     * sector, the member's slot and boarding key in place of the none of a departure
     * @param {number} tag the packet's wire code
     * @param {CfgBattlesTable} battle
     * @param {QuestInfoTable} questInfo of the battle's quest
     * @param {number} level the member's level
     * @param {{ difficulty: number, isPracticeMode: boolean, practiceHpPercent: number, practicePhaseIndex: number }} mode
     * @param {{ slot: number, key: number }} boarding the member's
     * @returns {Buffer} the frame bytes
     */
    static serialFlowRestart(tag, battle, questInfo, level, mode, { slot, key }) {
        const { modeFlags, practiceHpPercent, practicePhaseIndex } = this._departureHeader(questInfo, true, mode, this.FLOW_RESTART_GUILD_QUEST_MOD);
        const sectors = Object.hasOwn(battle, "sectorsJson") ? JSON.parse(battle.sectorsJson) : battle.sectors;
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(questInfo.quest_level),
            this._u32(questInfo.time_limit_seconds),
            this._u32(this.GAME_MODE_A),
            this._u32(this.GAME_MODE_B),
            this._u8(this.PRESENT),
            this._u32(sectors[0].sector_no),
            this._u32(sectors[0].sector_no),
            this._cp(sectors.length + 1),
            ...sectors.map(sector => this._sector(sector)),
            this._u32(this.TOTAL_TREASURE_BOX),
            this._cp(this.EMPTY_LIST),
            this._cp(this.EMPTY_LIST),
            this._u32(modeFlags),
            this._u32(practiceHpPercent),
            this._u32(practicePhaseIndex),
            this._i32(this.NO_QUEST_START_HOUR),
            this._u32(this.QUEST_HOURS_PER_SECTOR_MOVE),
            this._u32(mode.difficulty),
            this._u8(this.DECREASE_TIME),
            this._u32(this.FLOW_RESTART_PLAYER_COUNT),
            this._u32(level),
            this._i32(slot),
            this._u32(key),
            this._u8(this.SOLO),
            this._u8(this.FLOW_RESTART_QUEST_RANDOM_SCALE),
            this._u32(this.FLOW_RESTART_GUILD_QUEST_MOD),
            this._i32(this.NO_COMPANION_QUEST_MOD),
            this._u32(this.COMPANION_FAVORABILITY_LEVEL),
            this._u8(this.QUICK_QUEST_MODE),
            this._u8(this.CHAINING_QUEST_MODE),
            this._u32(this.UNKNOWN_55),
        ]));
    }

    static _departureHeader(questInfo, isParty, mode, guildQuestMod) {
        const { difficulty, isPracticeMode, practiceHpPercent = this.PRACTICE_HP_PERCENT, practicePhaseIndex = this.PRACTICE_PHASE_INDEX } = mode;
        return {
            modeFlags: (difficulty === this.EQUAL_DIFFICULTY ? this.EQUAL_MODE_FLAGS : this.MODE_FLAGS)
                | (isPracticeMode ? this.PRACTICE_MODE_FLAGS : this.MODE_FLAGS)
                | (!isParty && difficulty === this.SOLO_DIFFICULTY ? this.SOLO_DIFFICULTY_MODE_FLAGS : this.MODE_FLAGS)
                | this._questKindModeFlags(questInfo),
            practiceHpPercent,
            practicePhaseIndex,
            questRandomScale: this.QUEST_RANDOM_SCALE,
            guildQuestMod,
        };
    }

    static _serialOf(tag, battle, questInfo, startedPlayerCount, rebalanceLevel, isParty, difficulty, header) {
        const { modeFlags, practiceHpPercent, practicePhaseIndex, questRandomScale, guildQuestMod } = header;
        const sectors = Object.hasOwn(battle, "sectorsJson") ? JSON.parse(battle.sectorsJson) : battle.sectors;
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(questInfo.quest_level),
            this._u32(questInfo.time_limit_seconds),
            this._u32(this.GAME_MODE_A),
            this._u32(this.GAME_MODE_B),
            this._u8(this.PRESENT),
            this._u32(this.NO_CURRENT_SECTOR),
            this._u32(sectors[0].sector_no),
            this._cp(sectors.length + 1),
            ...sectors.map(sector => this._sector(sector)),
            this._u32(this.TOTAL_TREASURE_BOX),
            this._cp(this.EMPTY_LIST),
            this._cp(this.EMPTY_LIST),
            this._u32(modeFlags),
            this._u32(practiceHpPercent),
            this._u32(practicePhaseIndex),
            this._i32(this.NO_QUEST_START_HOUR),
            this._u32(this.QUEST_HOURS_PER_SECTOR_MOVE),
            this._u32(difficulty),
            this._u8(this.DECREASE_TIME),
            this._u32(startedPlayerCount),
            this._u32(rebalanceLevel),
            this._i32(this.NO_UID),
            this._u32(this.NO_KEY),
            this._u8(isParty ? this.IN_PARTY : this.SOLO),
            this._u8(questRandomScale),
            this._u32(guildQuestMod),
            this._i32(this.NO_COMPANION_QUEST_MOD),
            this._u32(this.COMPANION_FAVORABILITY_LEVEL),
            this._u8(this.QUICK_QUEST_MODE),
            this._u8(this.CHAINING_QUEST_MODE),
            this._u32(this.UNKNOWN_55),
        ]));
    }
}
