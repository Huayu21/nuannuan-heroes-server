import { StorylineRules } from "./StorylineRules.js";
import { StorylineTables } from "./StorylineTables.js";
/** @import { StoryGoalTable } from "../../Repos/Db3/Tables/StoryGoalTable.js" */
/** @import { StorylineRow, StorylineFacts } from "./StorylineRules.js" */

/*
 * The town signboards (s2c TownSignboards) of a char: every building of the skeleton in its order; in each, the NPC boards the
 * char's progress shows, the boards with a sign first (in the order they were last sent, a newly signed one after them), then the
 * others in the skeleton's order; on each board one sign per storyline row whose phase talks to that NPC, in list order.
 */
export class TownSignboardRules {
    static NO_REVEAL_FLAG = 0;
    static REVEAL_FLAG = 1;
    static WEEKLY_RAID_STORYLINE = "Tip_WeeklyRaid";
    static WEEKLY_RAID_FIRST_PHASE = "A";
    // the storylines whose signs stay hidden while Tip_WeeklyRaid is at its first phase
    static WEEKLY_RAID_GATED = Object.freeze(new Set(["Tip_WeeklyRaid_02", "Tip_WeeklyRaid_03", "Tip_WeeklyRaid_04", "Tip_Shadow_Castle"]));

    // the boards whose presence follows the char's progress: npc -> whether the board shows. phaseOf(storyline) = the listed row's
    // phase (undefined = no row, null = finished), isCleared(quest) = the char cleared the quest
    static PRESENCE = Object.freeze({
        ETHNILL: ({ phaseOf }) => phaseOf("Tip_Brawl_dead") === "B",
        TI_TEMPLE: ({ phaseOf }) => phaseOf("S0NT_99_Ti_Temple") === "A",
        NEVEREZ: ({ phaseOf }) => phaseOf("S1NT_99_GoodbyeNeverez") === undefined && !["C", "D", "E"].includes(phaseOf("CCA_new")),
        DWYN_ROCHEST: ({ isCleared }) => isCleared("quest_dragon_bugeikloth"),
        SEREUHA: ({ isCleared }) => isCleared("quest_dragon_bugeikloth"),
        SEREUHA_TEMPLE: ({ isCleared }) => isCleared("quest_dragon_bugeikloth"),
        SOLEHR: ({ isCleared }) => isCleared("quest_s2_ep2_altheron_new"),
        MORVANINN: ({ isCleared }) => isCleared("quest_s2_ep4_elahan_new"),
        RAZIIKUM_S3: ({ isCleared }) => isCleared("quest_s2_ep4_elahan_new"),
        EIRE: ({ isCleared }) => !isCleared("quest_s2_ep4_elahan_new"),
        ELAHAN: ({ isCleared }) => !isCleared("quest_s2_ep4_elahan_new"),
        RAZIIKUM: ({ isCleared }) => !isCleared("quest_s2_ep4_elahan_new"),
        MEER_HUMAN: ({ isCleared }) => isCleared("quest_s3_ep0_meer"),
        CAITHLEANN: ({ isCleared }) => isCleared("quest_s3_ep5_03"),
        GERTRUD: ({ isCleared }) => isCleared("quest_s3_ep5_03"),
        JORNIN: ({ isCleared }) => isCleared("quest_s3_ep5_03"),
        MACHINA: ({ isCleared }) => isCleared("quest_s3_ep5_03"),
        ROMU: ({ isCleared }) => isCleared("quest_s3_ep5_03"),
        BERBHE_BLACKSMITH: ({ isCleared }) => !isCleared("quest_s3_ep5_03"),
        BERBHE_INN: ({ isCleared }) => !isCleared("quest_s3_ep5_03"),
        BERBHE_STORE: ({ isCleared }) => !isCleared("quest_s3_ep5_03"),
        REMU: ({ isCleared }) => isCleared("quest_s3_ep6_furymace_free_battle"),
        BRYN_BERBE: ({ isCleared }) => isCleared("quest_s3_ep7_arcbard_free_battle"),
        CEARA_BERBE: ({ isCleared }) => isCleared("quest_s3_ep7_arcbard_free_battle"),
        ENOK: ({ isCleared }) => isCleared("quest_s3_ep7_arcbard_free_battle"),
        MEER_BERBE: ({ isCleared }) => isCleared("quest_s3_ep7_arcbard_free_battle"),
        RONAUN_BERBE: ({ isCleared }) => isCleared("quest_s3_ep7_arcbard_free_battle"),
        RUDEREK_BERBE: ({ isCleared }) => isCleared("quest_s3_ep7_arcbard_free_battle"),
        GRAYMAN: ({ isCleared }) => !isCleared("quest_gnoll_chieftain"),
        GERENS1: () => true,
        MARREC: () => true,
        RUDEREK_ROCHEST: () => true,
        AIDAN: ({ phaseOf }) => phaseOf("GuidePlay_1_SkillTrain") === undefined,
        BERBHE_TEMPLE: ({ isCleared }) => !isCleared("quest_s3_ep5_03"),
        RESHAU: ({ isCleared }) => isCleared("quest_bear_return"),
        RESHAU_STORE: ({ isCleared }) => isCleared("quest_heropath_S2"),
        SEREUHA_ROBE: ({ phaseOf }) => TownSignboardRules._isOnHeroPath(phaseOf),
        IDAHL: ({ phaseOf }) => TownSignboardRules._isOnHeroPath(phaseOf),
        SEREUHA_MORVAN: ({ phaseOf }) => TownSignboardRules._isOnHeroPath(phaseOf),
        RUDEREK: ({ phaseOf }) => phaseOf("S3E06_Goodbye_Berbhe") === "E",
    });
    static HERO_PATH_STORYLINE = "HeroPath_V1";
    static PLACEMENT_ASSUMPTION = "town signboards: a board of a quest cluster shows on one quest of the cluster, an open board on its nearest predicate, "
        + "SEREUHA_ROBE / IDAHL / SEREUHA_MORVAN show while the char is on the hero path (SEREUHA_MORVAN in morvan.chief only), "
        + "a board the skeleton lacks stands last in its building, "
        + "a newly signed board goes after the boards signed before it";

    /**
     * the signs of the char's storyline rows: per row at a phase whose Conditions hold (and not gated), one sign per talk_to NPC of
     * the phase (flag 1 when a Reveal group lists it; in a list of several NPCs only a name without _ counts), then the script
     * hooks of the phase (flag 0)
     * @param {StorylineRow[]} rows in list order @param {StoryGoalTable[]} storyGoals @param {StorylineFacts} facts
     * @returns {{ storylineKey: string, npc: string, building: string | null, revealFlag: number }[]} building null = every building of the NPC
     */
    static signsOf(rows, storyGoals, facts) {
        const phaseByKey = new Map(rows.map(row => [row.storyline_key, row.phase]));
        const isWeeklyRaidAtStart = phaseByKey.get(TownSignboardRules.WEEKLY_RAID_STORYLINE) === TownSignboardRules.WEEKLY_RAID_FIRST_PHASE;
        const signs = [];
        for (const row of rows.filter(candidate => candidate.phase !== null)) {
            if (isWeeklyRaidAtStart && TownSignboardRules.WEEKLY_RAID_GATED.has(row.storyline_key)) continue;
            const goals = StorylineRules.goalsOf(storyGoals, row.storyline_key);
            const groups = StorylineRules.groupsOf(goals, row.phase);
            if (groups.length > 0 && !StorylineRules.phaseHolds(goals, row.phase, facts).holds) continue;
            const flagByNpc = new Map();
            for (const group of groups) {
                for (const action of group.actions.filter(candidate => candidate.command === StorylineRules.ACTION.TALK_TO)) {
                    const tokens = StorylineRules.tokensOf(action.arg);
                    for (const npc of tokens) {
                        const counts = group.result === StorylineRules.RESULT.REVEAL && (tokens.length === 1 || !npc.includes(StorylineRules.NPC_TOKEN_JOINER));
                        const flag = counts ? TownSignboardRules.REVEAL_FLAG : TownSignboardRules.NO_REVEAL_FLAG;
                        flagByNpc.set(npc, flagByNpc.has(npc) ? Math.max(flagByNpc.get(npc), flag) : flag);
                    }
                }
            }
            for (const [npc, revealFlag] of flagByNpc) signs.push({ storylineKey: row.storyline_key, npc, building: null, revealFlag });
            for (const [storylineKey, phase, building, npc] of StorylineTables.SIGN_HOOKS) {
                if (storylineKey === row.storyline_key && phase === row.phase) signs.push({ storylineKey, npc, building, revealFlag: TownSignboardRules.NO_REVEAL_FLAG });
            }
        }
        return signs;
    }

    /**
     * the signboards of every building: [building, [[npc, featureCondition, [[storyline, revealFlag], ...]], ...]] (TownSignboards)
     * @param {StorylineRow[]} rows in list order @param {StoryGoalTable[]} storyGoals @param {StorylineFacts} facts
     * @param {Map<string, string[]>} signedOrderByBuilding the signed boards of each building as last sent
     * @returns {{ locations: [string, [string, string, [string, number][]][]][], signedOrderByBuilding: Map<string, string[]> }}
     */
    static boardsOf(rows, storyGoals, facts, signedOrderByBuilding) {
        const phaseByKey = new Map(rows.map(row => [row.storyline_key, row.phase]));
        const context = { phaseOf: key => phaseByKey.get(key), isCleared: questKey => facts.clearedQuestKeys.has(questKey) };
        const signs = TownSignboardRules.signsOf(rows, storyGoals, facts);
        const nextSignedOrder = new Map();
        const locations = StorylineTables.BOARD_SKELETON.map(([building, skeletonBoards]) => {
            const boards = skeletonBoards
                .filter(([npc]) => !Object.hasOwn(TownSignboardRules.PRESENCE, npc) || TownSignboardRules.PRESENCE[npc](context))
                .map(([npc, featureCondition]) => {
                    const placed = signs.filter(sign => sign.npc === npc && (sign.building === null ? TownSignboardRules._standsIn(npc, building) : sign.building === building));
                    const storylines = [];
                    for (const sign of placed) if (!storylines.some(([key]) => key === sign.storylineKey)) storylines.push([sign.storylineKey, sign.revealFlag]);
                    return [npc, featureCondition, storylines];
                });
            const signed = boards.filter(([, , storylines]) => storylines.length > 0);
            const lastOrder = signedOrderByBuilding.has(building) ? signedOrderByBuilding.get(building) : [];
            const kept = lastOrder.filter(npc => signed.some(([signedNpc]) => signedNpc === npc));
            const order = [...kept, ...signed.map(([npc]) => npc).filter(npc => !kept.includes(npc))];
            if (order.length > 0) nextSignedOrder.set(building, order);
            const signedBoards = order.map(npc => signed.find(([signedNpc]) => signedNpc === npc));
            return [building, [...signedBoards, ...boards.filter(([, , storylines]) => storylines.length === 0)]];
        });
        return { locations, signedOrderByBuilding: nextSignedOrder };
    }

    // the char has an open hero path storyline row
    static _isOnHeroPath(phaseOf) {
        const phase = phaseOf(TownSignboardRules.HERO_PATH_STORYLINE);
        return phase !== undefined && phase !== null;
    }

    static _standsIn(npc, building) {
        return StorylineTables.NPC_BUILDINGS.has(npc) && StorylineTables.NPC_BUILDINGS.get(npc).includes(building);
    }
}
