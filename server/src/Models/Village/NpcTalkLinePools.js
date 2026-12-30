// The talk lines a default NPC talk draws from, per NPC (the NPC id of the talk) and talk entry (greeting / regreeting / smalltalk):
// one line at random, equal weight, repeats allowed. The drawn line and its prefix (the lines before it) replace the step's lines up to
// and including its first talk line (NpcScripts); the menu after it and the dialog id / count stay the step's own. An NPC or entry not
// listed keeps its step's own line.
//
// absenceTitleIds: [] = never away; [ids] = away while the char holds (acquired) any of them; null = the gate is not known and the NPC is
// always away. An away NPC answers the absent pool with prefixAbsent (the telepathy lines are there only), any other the present pool
// with prefixPresent; an entry that knows only one of the two pools answers that one.

/** the value with every nested object and array frozen @template T @param {T} value @returns {T} */
const deepFrozen = value => {
    if (value !== null && typeof value === "object") {
        for (const nested of Object.values(value)) deepFrozen(nested);
        Object.freeze(value);
    }
    return value;
};

export class NpcTalkLinePools {
    static TITLE = Object.freeze({
        EPISODE_EIGHT: 410410,
        S3_EP0_NOT_GOOD: 420372,
        S3_EP4_LOST: 420588,
        S3_EP10_STORY2: 421337,
        S4_EP0_COMPLETE: 421662,
    });

    static NPCS = deepFrozen({
        AHIR: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_AHIR_XML_TALK_AHIR_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "AHIR", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_AHIR_XML_TALK_AHIR_9"],
                    absent: null,
                    prefixPresent: [["change_npc", "AHIR", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_AHIR_XML_TALK_AHIR_7"],
                    absent: null,
                    prefixPresent: [["change_npc", "AHIR", ""]],
                    prefixAbsent: null,
                },
            },
        },
        AIDAN: {
            absenceTitleIds: [NpcTalkLinePools.TITLE.S3_EP0_NOT_GOOD, NpcTalkLinePools.TITLE.S4_EP0_COMPLETE],
            entries: {
                greeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_1",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_5",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_6",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_68"],
                    prefixPresent: [["change_npc", "AIDAN", ""]],
                    prefixAbsent: [["change_npc", "AIDAN", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_TELEPATHY_2", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_TELEPATHY_3", ""]],
                },
                regreeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_7",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_24",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_25",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_68"],
                    prefixPresent: [["change_npc", "AIDAN", ""]],
                    prefixAbsent: [["change_npc", "AIDAN", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_TELEPATHY_2", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_TELEPATHY_3", ""]],
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_9",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_10",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_11",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_12",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_13",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_14",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_15",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_17",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_18",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_19",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_20",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_28",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_29",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_30",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_31",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_33",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_35",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_47",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_55",
                        "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_59",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_68"],
                    prefixPresent: [["change_npc", "AIDAN", ""]],
                    prefixAbsent: [["change_npc", "AIDAN", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_TELEPATHY_2", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_TELEPATHY_3", ""]],
                },
            },
        },
        AILIE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_9", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_24"],
                    absent: null,
                    prefixPresent: [["change_npc", "AILIE", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_10", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_35"],
                    absent: null,
                    prefixPresent: [["change_npc", "AILIE", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_13", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_17"],
                    absent: null,
                    prefixPresent: [["change_npc", "AILIE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        ALELE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ALELE_XML_TALK_ALELE_1", "HEROES_STORYLINE_DEFAULT_ALELE_XML_TALK_ALELE_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "ALELE", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ALELE_XML_TALK_ALELE_9"],
                    absent: null,
                    prefixPresent: [["change_npc", "ALELE", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_ALELE_XML_TALK_ALELE_6"],
                    absent: null,
                    prefixPresent: [["change_npc", "ALELE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        ANNEST: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ANNEST_XML_TALK_ANNEST_6", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_TALK_ANNEST_9"],
                    absent: null,
                    prefixPresent: [["change_npc", "ANNEST", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ANNEST_XML_TALK_ANNEST_10", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_TALK_ANNEST_11"],
                    absent: null,
                    prefixPresent: [["change_npc", "ANNEST", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_ANNEST_XML_TALK_ANNEST_34"],
                    absent: null,
                    prefixPresent: [["change_npc", "ANNEST", ""]],
                    prefixAbsent: null,
                },
            },
        },
        ARTHYEN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ARTHYEN_TALK_ARTHYEN_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "ARTHYEN", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ARTHYEN_XML_TALK_ARTHYEN_1", "HEROES_STORYLINE_DEFAULT_ARTHYEN_XML_TALK_ARTHYEN_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "ARTHYEN", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_ARTHYEN_XML_TALK_ARTHYEN_54"],
                    absent: null,
                    prefixPresent: [["change_npc", "ARTHYEN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BARAX: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BARAX_XML_TALK_BARAX_24"],
                    absent: null,
                    prefixPresent: [["change_npc", "BARAX", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BARAX_XML_TALK_BARAX_3"],
                    absent: null,
                    prefixPresent: [["change_npc", "BARAX", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_BARAX_XML_TALK_BARAX_76"],
                    absent: null,
                    prefixPresent: [["change_npc", "BARAX", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BEAUTYCAT: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_TALK_BEAUTYCAT_7"],
                    absent: null,
                    prefixPresent: [["change_npc", "BEAUTYCAT", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BEAUTYCAT_MORVAN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BEAUTYCAT_MORVAN_XML_TALK_BEAUTYCAT_MORVAN_3"],
                    absent: null,
                    prefixPresent: [["change_npc", "BEAUTYCAT_MORVAN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BEAUTYCAT_ROCHEST: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_TALK_BEAUTYCAT_ROCHEST_3"],
                    absent: null,
                    prefixPresent: [["change_npc", "BEAUTYCAT_ROCHEST", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BEGGAR: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BEGGAR_XML_TALK_BEGGAR_14"],
                    absent: null,
                    prefixPresent: [["change_npc", "BEGGAR", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BEGGAR_XML_TALK_BEGGAR_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "BEGGAR", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_TALK_BEGGAR_5",
                        "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_TALK_BEGGAR_6",
                        "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_TALK_BEGGAR_7",
                        "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_TALK_BEGGAR_8",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "BEGGAR", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BERBE_BELL: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_TALK_BERBE_BELL_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "BERBE_BELL", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_TALK_BERBE_BELL_3"],
                    absent: null,
                    prefixPresent: [["change_npc", "BERBE_BELL", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_TALK_BERBE_BELL_6"],
                    absent: null,
                    prefixPresent: [["change_npc", "BERBE_BELL", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BERBHE_SQUAD: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_TALK_BERBHE_SQUAD_5"],
                    absent: null,
                    prefixPresent: [["change_npc", "BERBHE_SQUAD", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_TALK_BERBHE_SQUAD_8"],
                    absent: null,
                    prefixPresent: [["change_npc", "BERBHE_SQUAD", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BITHEK: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BITHEK_XML_TALK_BITHEK_1", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_TALK_BITHEK_13"],
                    absent: null,
                    prefixPresent: [["change_npc", "BITHEK", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BITHEK_XML_TALK_BITHEK_5"],
                    absent: null,
                    prefixPresent: [["change_npc", "BITHEK", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_BITHEK_XML_TALK_BITHEK_19",
                        "HEROES_STORYLINE_DEFAULT_BITHEK_XML_TALK_BITHEK_20",
                        "HEROES_STORYLINE_DEFAULT_BITHEK_XML_TALK_BITHEK_21",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "BITHEK", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BLAWIN: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_BLAWIN_XML_TALK_BLAWIN_57"],
                    prefixPresent: [["change_npc", "BLAWIN", ""]],
                    prefixAbsent: [["change_npc", "BLAWIN", ""]],
                },
                smalltalk: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_BLAWIN_XML_TALK_BLAWIN_57"],
                    prefixPresent: [["change_npc", "BLAWIN", ""]],
                    prefixAbsent: [["change_npc", "BLAWIN", ""]],
                },
            },
        },
        BRYN: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_51"],
                    prefixPresent: [["change_npc", "BRYN", ""]],
                    prefixAbsent: [["change_npc", "BRYN", ""]],
                },
                regreeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_51"],
                    prefixPresent: [["change_npc", "BRYN", ""]],
                    prefixAbsent: [["change_npc", "BRYN", ""]],
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_23", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_67"],
                    absent: null,
                    prefixPresent: [["change_npc", "BRYN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BRYN_BERBE: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_TALK_BRYN_BERBE_8"],
                    prefixPresent: [["change_npc", "BRYN_BERBE", ""]],
                    prefixAbsent: [["change_npc", "BRYN_BERBE", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_TALK_BRYN_BERBE_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_TALK_BRYN_BERBE_TELEPATHY_2", ""]],
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_TALK_BRYN_BERBE_5", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_TALK_BRYN_BERBE_7"],
                    absent: null,
                    prefixPresent: [["change_npc", "BRYN_BERBE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        CAITHLEANN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_TALK_CAITHLEANN_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "CAITHLEANN", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_TALK_CAITHLEANN_3"],
                    absent: null,
                    prefixPresent: [["change_npc", "CAITHLEANN", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_TALK_CAITHLEANN_23"],
                    absent: null,
                    prefixPresent: [["change_npc", "CAITHLEANN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        CARRIAGE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_TALK_CARRIAGE_1", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_TALK_CARRIAGE_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "CARRIAGE", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_TALK_CARRIAGE_9", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_TALK_CARRIAGE_16"],
                    absent: null,
                    prefixPresent: [["change_npc", "CARRIAGE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        CARRIAGE_ROCHEST: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_TALK_CARRIAGE_ROCHEST_1", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_TALK_CARRIAGE_ROCHEST_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "CARRIAGE_ROCHEST", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_TALK_CARRIAGE_ROCHEST_8", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_TALK_CARRIAGE_ROCHEST_13"],
                    absent: null,
                    prefixPresent: [["change_npc", "CARRIAGE_ROCHEST", ""]],
                    prefixAbsent: null,
                },
            },
        },
        CARYL: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_1", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "CARYL", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_3",
                        "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_4",
                        "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_28",
                        "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_51",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "CARYL", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_6"],
                    absent: null,
                    prefixPresent: [["change_npc", "CARYL", ""]],
                    prefixAbsent: null,
                },
            },
        },
        STRANGECAT: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_7",
                        "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_8",
                        "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_9",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "STRANGECAT", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_10",
                        "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_11",
                        "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_12",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "STRANGECAT", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_5", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_21"],
                    absent: null,
                    prefixPresent: [["change_npc", "STRANGECAT", ""]],
                    prefixAbsent: null,
                },
            },
        },
        WEIRDCAT: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_3"],
                    absent: null,
                    prefixPresent: [["change_npc", "WEIRDCAT", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_18"],
                    absent: null,
                    prefixPresent: [["change_npc", "WEIRDCAT", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_20",
                        "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_23",
                        "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_24",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "WEIRDCAT", ""]],
                    prefixAbsent: null,
                },
            },
        },
        SUSPICIOUSCAT: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_1", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_3"],
                    absent: null,
                    prefixPresent: [["change_npc", "SUSPICIOUSCAT", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_19"],
                    absent: null,
                    prefixPresent: [["change_npc", "SUSPICIOUSCAT", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_22", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_23"],
                    absent: null,
                    prefixPresent: [["change_npc", "SUSPICIOUSCAT", ""]],
                    prefixAbsent: null,
                },
            },
        },
        CEARA: {
            absenceTitleIds: [NpcTalkLinePools.TITLE.S3_EP4_LOST],
            entries: {
                greeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_1",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_4",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_5",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_7",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_8",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_9",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_14",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_15",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_16",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_17",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_18",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_27",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_45"],
                    prefixPresent: [["change_npc", "CEARA", ""]],
                    prefixAbsent: [["change_npc", "CEARA", ""]],
                },
                regreeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_10",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_11",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_12",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_13",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_19",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_45"],
                    prefixPresent: [["change_npc", "CEARA", ""]],
                    prefixAbsent: [["change_npc", "CEARA", ""]],
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_24",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_38",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_46",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_47",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_48",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_50",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_51",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_52",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_53",
                        "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_54",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "CEARA", ""]],
                    prefixAbsent: null,
                },
            },
        },
        CEARA_BERBE: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_TALK_CEARA_BERBE_10"],
                    prefixPresent: [["change_npc", "CEARA_BERBE", ""]],
                    prefixAbsent: [["change_npc", "CEARA_BERBE", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_TALK_CEARA_BERBE_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_TALK_CEARA_BERBE_TELEPATHY_2", ""]],
                },
                smalltalk: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_TALK_CEARA_BERBE_9"],
                    prefixPresent: [["change_npc", "CEARA_BERBE", ""]],
                    prefixAbsent: [["change_npc", "CEARA_BERBE", ""]],
                },
            },
        },
        CLODAGH: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_CLODAGH_XML_TALK_CLODAGH_8"],
                    absent: null,
                    prefixPresent: [["change_npc", "CLODAGH", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_CLODAGH_XML_TALK_CLODAGH_9", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_TALK_CLODAGH_10"],
                    absent: null,
                    prefixPresent: [["change_npc", "CLODAGH", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_CLODAGH_XML_TALK_CLODAGH_64"],
                    absent: null,
                    prefixPresent: [["change_npc", "CLODAGH", ""]],
                    prefixAbsent: null,
                },
            },
        },
        DIANANN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_DIANANN_XML_TALK_DIANANN_18", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_TALK_DIANANN_19"],
                    absent: null,
                    prefixPresent: [["change_npc", "DIANANN", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_DIANANN_XML_TALK_DIANANN_17", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_TALK_DIANANN_20"],
                    absent: null,
                    prefixPresent: [["change_npc", "DIANANN", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_DIANANN_XML_TALK_DIANANN_30"],
                    absent: null,
                    prefixPresent: [["change_npc", "DIANANN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        DOLORES: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_DOLORES_TALK_DOLORES_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "DOLORES", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_DOLORES_XML_TALK_DOLORES_7"],
                    absent: null,
                    prefixPresent: [["change_npc", "DOLORES", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_DOLORES_XML_TALK_DOLORES_4"],
                    absent: null,
                    prefixPresent: [["change_npc", "DOLORES", ""]],
                    prefixAbsent: null,
                },
            },
        },
        DWYN: {
            absenceTitleIds: [NpcTalkLinePools.TITLE.EPISODE_EIGHT],
            entries: {
                greeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_2",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_3",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_7",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_34"],
                    prefixPresent: [["change_npc", "DWYN", ""]],
                    prefixAbsent: [["change_npc", "DWYN", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_TELEPATHY_2", ""]],
                },
                regreeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_19",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_20",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_21",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_38"],
                    prefixPresent: [["change_npc", "DWYN", ""]],
                    prefixAbsent: [["change_npc", "DWYN", ""]],
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_8",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_9",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_10",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_11",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_12",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_13",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_14",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_15",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_16",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_17",
                        "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_18",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_39"],
                    prefixPresent: [["change_npc", "DWYN", ""]],
                    prefixAbsent: [["change_npc", "DWYN", ""]],
                },
            },
        },
        DWYN_ROCHEST: {
            absenceTitleIds: [NpcTalkLinePools.TITLE.EPISODE_EIGHT],
            entries: {
                greeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_1",
                        "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_2",
                        "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_3",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_8"],
                    prefixPresent: [["change_npc", "DWYN_ROCHEST", ""]],
                    prefixAbsent: [["change_npc", "DWYN_ROCHEST", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_TELEPATHY_2", ""]],
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_4"],
                    absent: ["HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_13"],
                    prefixPresent: [["change_npc", "DWYN_ROCHEST", ""]],
                    prefixAbsent: [["change_npc", "DWYN_ROCHEST", ""]],
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_17",
                        "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_18",
                        "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_19",
                        "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_20",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_14"],
                    prefixPresent: [["change_npc", "DWYN_ROCHEST", ""]],
                    prefixAbsent: [["change_npc", "DWYN_ROCHEST", ""]],
                },
            },
        },
        ENOK: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_ENOK_XML_TALK_ENOK_10"],
                    prefixPresent: [["change_npc", "ENOK", ""]],
                    prefixAbsent: [["change_npc", "ENOK", ""]],
                },
                regreeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_ENOK_XML_TALK_ENOK_10"],
                    prefixPresent: [["change_npc", "ENOK", ""]],
                    prefixAbsent: [["change_npc", "ENOK", ""]],
                },
                smalltalk: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_ENOK_XML_TALK_ENOK_10"],
                    prefixPresent: [["change_npc", "ENOK", ""]],
                    prefixAbsent: [["change_npc", "ENOK", ""]],
                },
            },
        },
        ERNMASS: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ERNMASS_XML_TALK_ERNMASS_10"],
                    absent: null,
                    prefixPresent: [["change_npc", "ERNMASS", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ERNMASS_XML_TALK_ERNMASS_15"],
                    absent: null,
                    prefixPresent: [["change_npc", "ERNMASS", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_ERNMASS_XML_TALK_ERNMASS_21"],
                    absent: null,
                    prefixPresent: [["change_npc", "ERNMASS", ""]],
                    prefixAbsent: null,
                },
            },
        },
        ESYLLT: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ESYLLT_XML_TALK_ESYLLT_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "ESYLLT", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_ESYLLT_XML_TALK_ESYLLT_4",
                        "HEROES_STORYLINE_DEFAULT_ESYLLT_XML_TALK_ESYLLT_14",
                        "HEROES_STORYLINE_DEFAULT_ESYLLT_XML_TALK_ESYLLT_18",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "ESYLLT", ""]],
                    prefixAbsent: null,
                },
            },
        },
        ETHNILL: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_25"],
                    absent: null,
                    prefixPresent: [["change_npc", "ETHNILL", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_40"],
                    absent: null,
                    prefixPresent: [["change_npc", "ETHNILL", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_31", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_32"],
                    absent: null,
                    prefixPresent: [["change_npc", "ETHNILL", ""]],
                    prefixAbsent: null,
                },
            },
        },
        FAILINIS: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_FAILINIS_XML_TALK_FAILINIS_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "FAILINIS", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_FAILINIS_XML_TALK_FAILINIS_7", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_TALK_FAILINIS_8"],
                    absent: null,
                    prefixPresent: [["change_npc", "FAILINIS", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_FAILINIS_XML_TALK_FAILINIS_4", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_TALK_FAILINIS_11"],
                    absent: null,
                    prefixPresent: [["change_npc", "FAILINIS", ""]],
                    prefixAbsent: null,
                },
            },
        },
        FENELLA: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_FENELLA_XML_TALK_FENELLA_12"],
                    absent: null,
                    prefixPresent: [["change_npc", "FENELLA", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_FENELLA_XML_TALK_FENELLA_4"],
                    absent: null,
                    prefixPresent: [["change_npc", "FENELLA", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_FENELLA_XML_TALK_FENELLA_8",
                        "HEROES_STORYLINE_DEFAULT_FENELLA_XML_TALK_FENELLA_9",
                        "HEROES_STORYLINE_DEFAULT_FENELLA_XML_TALK_FENELLA_10",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "FENELLA", ""]],
                    prefixAbsent: null,
                },
            },
        },
        FERGHUS: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_4",
                        "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_8",
                        "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_14",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "FERGHUS", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_15", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_16"],
                    absent: null,
                    prefixPresent: [["change_npc", "FERGHUS", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_17",
                        "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_18",
                        "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_19",
                        "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_20",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "FERGHUS", ""]],
                    prefixAbsent: null,
                },
            },
        },
        FERRY_COLHEN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_1", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "FERRY_COLHEN", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_12", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_13"],
                    absent: null,
                    prefixPresent: [["change_npc", "FERRY_COLHEN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        FERRY_MORVAN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_1", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "FERRY_MORVAN", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "FERRY_MORVAN", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_9", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_12"],
                    absent: null,
                    prefixPresent: [["change_npc", "FERRY_MORVAN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        FISHCAT: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_FISHCAT_TALK_FISHCAT_1", "HEROES_STORYLINE_DEFAULT_FISHCAT_XML_TALK_FISHCAT_33"],
                    absent: null,
                    prefixPresent: [["change_npc", "FISHCAT", ""]],
                    prefixAbsent: null,
                },
            },
        },
        Flashback_altar: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_TALK_FLASHBACK_ALTAR_1", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_TALK_FLASHBACK_ALTAR_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "Flashback_altar", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_TALK_FLASHBACK_ALTAR_3"],
                    absent: null,
                    prefixPresent: [["change_npc", "Flashback_altar", ""]],
                    prefixAbsent: null,
                },
            },
        },
        FOUNTAIN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_TALK_FOUNTAIN_5"],
                    absent: null,
                    prefixPresent: [["change_npc", "FOUNTAIN", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_TALK_FOUNTAIN_4",
                        "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_TALK_FOUNTAIN_7",
                        "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_TALK_FOUNTAIN_8",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "FOUNTAIN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        GERENS1: {
            absenceTitleIds: [NpcTalkLinePools.TITLE.S3_EP4_LOST],
            entries: {
                greeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_1",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_4",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_5",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_6",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_7",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_8",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_22",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_54",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_55",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_53"],
                    prefixPresent: [["change_npc", "GERENS1", ""]],
                    prefixAbsent: [["change_npc", "GERENS1", ""]],
                },
                regreeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_1",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_4",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_5",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_6",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_7",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_8",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_22",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_54",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_55",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_53"],
                    prefixPresent: [["change_npc", "GERENS1", ""]],
                    prefixAbsent: [["change_npc", "GERENS1", ""]],
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_9",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_10",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_11",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_12",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_13",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_14",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_15",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_16",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_17",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_18",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_19",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_25",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_27",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_30",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_34",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_40",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_42",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_43",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_44",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_45",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_52",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_56",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_57",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_58",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_59",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_60",
                        "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_61",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_53"],
                    prefixPresent: [["change_npc", "GERENS1", ""]],
                    prefixAbsent: [["change_npc", "GERENS1", ""]],
                },
            },
        },
        GERTRUD: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_GERTRUD_XML_TALK_GERTRUD_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "GERTRUD", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_GERTRUD_XML_TALK_GERTRUD_3"],
                    absent: null,
                    prefixPresent: [["change_npc", "GERTRUD", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_GERTRUD_XML_TALK_GERTRUD_10"],
                    absent: null,
                    prefixPresent: [["change_npc", "GERTRUD", ""]],
                    prefixAbsent: null,
                },
            },
        },
        GILLESPIE: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_GILLESPIE_XML_TALK_GILLESPIE_7"],
                    prefixPresent: [["change_npc", "GILLESPIE", ""]],
                    prefixAbsent: [["change_npc", "GILLESPIE", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_GILLESPIE_XML_TALK_GILLESPIE_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_GILLESPIE_XML_TALK_GILLESPIE_TELEPATHY_2", ""]],
                },
                smalltalk: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_GILLESPIE_XML_TALK_GILLESPIE_7"],
                    prefixPresent: [["change_npc", "GILLESPIE", ""]],
                    prefixAbsent: [["change_npc", "GILLESPIE", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_GILLESPIE_XML_TALK_GILLESPIE_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_GILLESPIE_XML_TALK_GILLESPIE_TELEPATHY_2", ""]],
                },
            },
        },
        GUILD_SHOP: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_GUILD_SHOP_XML_TALK_GUILD_SHOP_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "GUILD_SHOP", ""]],
                    prefixAbsent: null,
                },
            },
        },
        JARLATH: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_15", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_43"],
                    absent: null,
                    prefixPresent: [["change_npc", "JARLATH", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_27",
                        "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_28",
                        "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_29",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "JARLATH", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_60"],
                    absent: null,
                    prefixPresent: [["change_npc", "JARLATH", ""]],
                    prefixAbsent: null,
                },
            },
        },
        JOE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_JOE_XML_TALK_JOE_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "JOE", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_JOE_XML_TALK_JOE_5",
                        "HEROES_STORYLINE_DEFAULT_JOE_XML_TALK_JOE_11",
                        "HEROES_STORYLINE_DEFAULT_JOE_XML_TALK_JOE_13",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "JOE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        JORNIN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "JORNIN", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "JORNIN", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_10"],
                    absent: null,
                    prefixPresent: [["change_npc", "JORNIN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        KIRSTIE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_TALK_KIRSTIE_8"],
                    absent: null,
                    prefixPresent: [["change_npc", "KIRSTIE", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_TALK_KIRSTIE_12"],
                    absent: null,
                    prefixPresent: [["change_npc", "KIRSTIE", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_TALK_KIRSTIE_49"],
                    absent: null,
                    prefixPresent: [["change_npc", "KIRSTIE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        KIRUNGA: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_5"],
                    absent: null,
                    prefixPresent: [["change_npc", "KIRUNGA", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_7", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_8"],
                    absent: null,
                    prefixPresent: [["change_npc", "KIRUNGA", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_17",
                        "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_43",
                        "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_44",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "KIRUNGA", ""]],
                    prefixAbsent: null,
                },
            },
        },
        LAURA: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_LAURA_XML_TALK_LAURA_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "LAURA", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_LAURA_XML_TALK_LAURA_5", "HEROES_STORYLINE_DEFAULT_LAURA_XML_TALK_LAURA_6"],
                    absent: null,
                    prefixPresent: [["change_npc", "LAURA", ""]],
                    prefixAbsent: null,
                },
            },
        },
        MACHINA: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_MACHINA_XML_TALK_MACHINA_18"],
                    prefixPresent: [["change_npc", "MACHINA", ""]],
                    prefixAbsent: [["change_npc", "MACHINA", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_TALK_MACHINA_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_TALK_MACHINA_TELEPATHY_2", ""]],
                },
                smalltalk: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_MACHINA_XML_TALK_MACHINA_18"],
                    prefixPresent: [["change_npc", "MACHINA", ""]],
                    prefixAbsent: [["change_npc", "MACHINA", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_TALK_MACHINA_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_TALK_MACHINA_TELEPATHY_2", ""]],
                },
            },
        },
        MARREC: {
            absenceTitleIds: [NpcTalkLinePools.TITLE.S3_EP0_NOT_GOOD],
            entries: {
                greeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_1",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_5",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_6",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_31",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_32",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_52"],
                    prefixPresent: [["change_npc", "MARREC", ""]],
                    prefixAbsent: [["change_npc", "MARREC", ""]],
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_4"],
                    absent: null,
                    prefixPresent: [["change_npc", "MARREC", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_8",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_9",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_10",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_11",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_12",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_13",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_14",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_15",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_18",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_19",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_20",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_22",
                        "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_23",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "MARREC", ""]],
                    prefixAbsent: null,
                },
            },
        },
        MEER_BERBE: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_TALK_MEER_BERBE_7"],
                    prefixPresent: [["change_npc", "MEER_BERBE", ""]],
                    prefixAbsent: [["change_npc", "MEER_BERBE", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_TALK_MEER_BERBE_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_TALK_MEER_BERBE_TELEPATHY_2", ""]],
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_TALK_MEER_BERBE_3"],
                    absent: null,
                    prefixPresent: [["change_npc", "MEER_BERBE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        MEER_HUMAN: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_MEER_HUMAN_XML_TALK_MEER_HUMAN_9"],
                    prefixPresent: [["change_npc", "MEER_HUMAN", ""]],
                    prefixAbsent: [["change_npc", "MEER_HUMAN", ""]],
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_MEER_HUMAN_XML_TALK_MEER_HUMAN_3", "HEROES_STORYLINE_DEFAULT_MEER_HUMAN_XML_TALK_MEER_HUMAN_7"],
                    absent: null,
                    prefixPresent: [["change_npc", "MEER_HUMAN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        MERCENARY_PUPPY: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_MERCENARY_PUPPY_XML_TALK_MERCENARY_PUPPY_1",
                        "HEROES_STORYLINE_DEFAULT_MERCENARY_PUPPY_XML_TALK_MERCENARY_PUPPY_3",
                        "HEROES_STORYLINE_DEFAULT_MERCENARY_PUPPY_XML_TALK_MERCENARY_PUPPY_5",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "MERCENARY_PUPPY", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_MERCENARY_PUPPY_XML_TALK_MERCENARY_PUPPY_2", "HEROES_STORYLINE_DEFAULT_MERCENARY_PUPPY_XML_TALK_MERCENARY_PUPPY_4"],
                    absent: null,
                    prefixPresent: [["change_npc", "MERCENARY_PUPPY", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
            },
        },
        MEVE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "MEVE", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_12", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_13"],
                    absent: null,
                    prefixPresent: [["change_npc", "MEVE", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_4", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_9"],
                    absent: null,
                    prefixPresent: [["change_npc", "MEVE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        MILLED: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_MILLED_XML_TALK_MILLED_15"],
                    absent: null,
                    prefixPresent: [["change_npc", "MILLED", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_MILLED_XML_TALK_MILLED_15"],
                    absent: null,
                    prefixPresent: [["change_npc", "MILLED", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_MILLED_XML_TALK_MILLED_15"],
                    absent: null,
                    prefixPresent: [["change_npc", "MILLED", ""]],
                    prefixAbsent: null,
                },
            },
        },
        MOIRA: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_MOIRA_XML_TALK_MOIRA_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "MOIRA", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_MOIRA_XML_TALK_MOIRA_12"],
                    absent: null,
                    prefixPresent: [["change_npc", "MOIRA", ""]],
                    prefixAbsent: null,
                },
            },
        },
        MORVANINN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_MORVANINN_XML_TALK_MORVANINN_1", "HEROES_STORYLINE_DEFAULT_MORVANINN_XML_TALK_MORVANINN_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "MORVANINN", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_MORVANINN_XML_TALK_MORVANINN_7"],
                    absent: null,
                    prefixPresent: [["change_npc", "MORVANINN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        MUSICIAN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_TALK_MUSICIAN_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "MUSICIAN", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_TALK_MUSICIAN_8",
                        "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_TALK_MUSICIAN_9",
                        "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_TALK_MUSICIAN_10",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "MUSICIAN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        NEVEREZ: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_TALK_NEVEREZ_20"],
                    prefixPresent: [["change_npc", "NEVEREZ", ""]],
                    prefixAbsent: [["change_npc", "NEVEREZ", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_TALK_NEVEREZ_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_TALK_NEVEREZ_TELEPATHY_2", ""]],
                },
                smalltalk: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_TALK_NEVEREZ_20"],
                    prefixPresent: [["change_npc", "NEVEREZ", ""]],
                    prefixAbsent: [["change_npc", "NEVEREZ", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_TALK_NEVEREZ_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_TALK_NEVEREZ_TELEPATHY_2", ""]],
                },
            },
        },
        NIEVE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_NIEVE_TALK_NIEVE_5"],
                    absent: null,
                    prefixPresent: [["change_npc", "NIEVE", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_NIEVE_TALK_NIEVE_2",
                        "HEROES_STORYLINE_DEFAULT_NIEVE_TALK_NIEVE_5",
                        "HEROES_STORYLINE_DEFAULT_NIEVE_TALK_NIEVE_6",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "NIEVE", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_NIEVE_XML_TALK_NIEVE_55", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_TALK_NIEVE_56"],
                    absent: null,
                    prefixPresent: [["change_npc", "NIEVE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        PARROT: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_1", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "PARROT", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_6"],
                    absent: null,
                    prefixPresent: [["change_npc", "PARROT", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_9",
                        "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_10",
                        "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_19",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "PARROT", ""]],
                    prefixAbsent: null,
                },
            },
        },
        PRODUCT_ARMOR: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_TALK_PRODUCT_ARMOR_7"],
                    absent: null,
                    prefixPresent: [["change_npc", "PRODUCT_ARMOR", ""]],
                    prefixAbsent: null,
                },
            },
        },
        PRODUCT_METAL_WEAPON: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_TALK_PRODUCT_METAL_WEAPON_7"],
                    absent: null,
                    prefixPresent: [["change_npc", "PRODUCT_METAL_WEAPON", ""]],
                    prefixAbsent: null,
                },
            },
        },
        PRODUCT_SEWING: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_TALK_PRODUCT_SEWING_7"],
                    absent: null,
                    prefixPresent: [["change_npc", "PRODUCT_SEWING", ""]],
                    prefixAbsent: null,
                },
            },
        },
        PRODUCT_WORKMANSHIP: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_TALK_PRODUCT_WORKMANSHIP_7"],
                    absent: null,
                    prefixPresent: [["change_npc", "PRODUCT_WORKMANSHIP", ""]],
                    prefixAbsent: null,
                },
            },
        },
        RAZIIKUM_S3: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_TALK_RAZIIKUM_S3_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "RAZIIKUM_S3", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_TALK_RAZIIKUM_S3_9"],
                    absent: null,
                    prefixPresent: [["change_npc", "RAZIIKUM_S3", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_TALK_RAZIIKUM_S3_6", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_TALK_RAZIIKUM_S3_7"],
                    absent: null,
                    prefixPresent: [["change_npc", "RAZIIKUM_S3", ""]],
                    prefixAbsent: null,
                },
            },
        },
        REMU: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_REMU_XML_TALK_REMU_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "REMU", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_REMU_XML_TALK_REMU_9", "HEROES_STORYLINE_DEFAULT_REMU_XML_TALK_REMU_10"],
                    absent: null,
                    prefixPresent: [["change_npc", "REMU", ""]],
                    prefixAbsent: null,
                },
            },
        },
        RESHAU: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_RESHAU_XML_TALK_RESHAU_3"],
                    absent: null,
                    prefixPresent: [["change_npc", "RESHAU", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_RESHAU_XML_TALK_RESHAU_4"],
                    absent: null,
                    prefixPresent: [["change_npc", "RESHAU", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_RESHAU_XML_TALK_RESHAU_19"],
                    absent: null,
                    prefixPresent: [["change_npc", "RESHAU", ""]],
                    prefixAbsent: null,
                },
            },
        },
        RIEL: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_RIEL_XML_TALK_RIEL_8"],
                    prefixPresent: [["change_npc", "RIEL", ""]],
                    prefixAbsent: [["change_npc", "RIEL", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RIEL_XML_TALK_RIEL_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RIEL_XML_TALK_RIEL_TELEPATHY_2", ""]],
                },
                smalltalk: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_RIEL_XML_TALK_RIEL_8"],
                    prefixPresent: [["change_npc", "RIEL", ""]],
                    prefixAbsent: [["change_npc", "RIEL", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RIEL_XML_TALK_RIEL_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RIEL_XML_TALK_RIEL_TELEPATHY_2", ""]],
                },
            },
        },
        ROMU: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ROMU_XML_TALK_ROMU_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "ROMU", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ROMU_XML_TALK_ROMU_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "ROMU", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_ROMU_XML_TALK_ROMU_11", "HEROES_STORYLINE_DEFAULT_ROMU_XML_TALK_ROMU_13"],
                    absent: null,
                    prefixPresent: [["change_npc", "ROMU", ""]],
                    prefixAbsent: null,
                },
            },
        },
        RONAUN_BERBE: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_7"],
                    prefixPresent: [["change_npc", "RONAUN_BERBE", ""]],
                    prefixAbsent: [["change_npc", "RONAUN_BERBE", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_TELEPATHY_2", ""]],
                },
                regreeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_7"],
                    prefixPresent: [["change_npc", "RONAUN_BERBE", ""]],
                    prefixAbsent: [["change_npc", "RONAUN_BERBE", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_TELEPATHY_2", ""]],
                },
                smalltalk: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_7"],
                    prefixPresent: [["change_npc", "RONAUN_BERBE", ""]],
                    prefixAbsent: [["change_npc", "RONAUN_BERBE", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_TELEPATHY_2", ""]],
                },
            },
        },
        RUDEREK_BERBE: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_20"],
                    prefixPresent: [["change_npc", "RUDEREK_BERBE", ""]],
                    prefixAbsent: [["change_npc", "RUDEREK_BERBE", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_TELEPATHY_4", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_TELEPATHY_3", ""]],
                },
                regreeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_20"],
                    prefixPresent: [["change_npc", "RUDEREK_BERBE", ""]],
                    prefixAbsent: [["change_npc", "RUDEREK_BERBE", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_TELEPATHY_2", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_TELEPATHY_3", ""]],
                },
                smalltalk: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_20"],
                    prefixPresent: [["change_npc", "RUDEREK_BERBE", ""]],
                    prefixAbsent: [["change_npc", "RUDEREK_BERBE", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_TELEPATHY_2", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_TELEPATHY_3", ""]],
                },
            },
        },
        RUDEREK_ROCHEST: {
            absenceTitleIds: [NpcTalkLinePools.TITLE.S3_EP0_NOT_GOOD, NpcTalkLinePools.TITLE.S3_EP10_STORY2],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_1", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_9"],
                    absent: ["HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_22"],
                    prefixPresent: [["change_npc", "RUDEREK_ROCHEST", ""]],
                    prefixAbsent: [["change_npc", "RUDEREK_ROCHEST", ""]],
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_1", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_9"],
                    absent: ["HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_22"],
                    prefixPresent: [["change_npc", "RUDEREK_ROCHEST", ""]],
                    prefixAbsent: [["change_npc", "RUDEREK_ROCHEST", ""]],
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_2",
                        "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_3",
                        "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_4",
                        "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_10",
                        "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_11",
                        "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_12",
                        "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_13",
                        "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_14",
                        "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_15",
                        "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_16",
                        "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_17",
                    ],
                    absent: ["HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_22"],
                    prefixPresent: [["change_npc", "RUDEREK_ROCHEST", ""]],
                    prefixAbsent: [["change_npc", "RUDEREK_ROCHEST", ""]],
                },
            },
        },
        SEREUHA: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_1",
                        "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_2",
                        "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_3",
                        "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_4",
                        "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_5",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "SEREUHA", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_6"],
                    absent: null,
                    prefixPresent: [["change_npc", "SEREUHA", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_12", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_13"],
                    absent: null,
                    prefixPresent: [["change_npc", "SEREUHA", ""]],
                    prefixAbsent: null,
                },
            },
        },
        SEREUHA_TEMPLE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_TALK_SEREUHA_TEMPLE_1", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_TALK_SEREUHA_TEMPLE_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "SEREUHA_TEMPLE", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_TALK_SEREUHA_TEMPLE_4"],
                    absent: null,
                    prefixPresent: [["change_npc", "SEREUHA_TEMPLE", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_TALK_SEREUHA_TEMPLE_10"],
                    absent: null,
                    prefixPresent: [["change_npc", "SEREUHA_TEMPLE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        SHALOTTE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_TALK_SHALOTTE_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "SHALOTTE", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_TALK_SHALOTTE_8", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_TALK_SHALOTTE_9"],
                    absent: null,
                    prefixPresent: [["change_npc", "SHALOTTE", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_TALK_SHALOTTE_5", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_TALK_SHALOTTE_6"],
                    absent: null,
                    prefixPresent: [["change_npc", "SHALOTTE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        Soldier_deathmatch: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_TALK_SOLDIER_DEATHMATCH_18", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_TALK_SOLDIER_DEATHMATCH_23"],
                    absent: null,
                    prefixPresent: [["change_npc", "Soldier_deathmatch", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_TALK_SOLDIER_DEATHMATCH_31", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_TALK_SOLDIER_DEATHMATCH_33"],
                    absent: null,
                    prefixPresent: [["change_npc", "Soldier_deathmatch", ""]],
                    prefixAbsent: null,
                },
            },
        },
        SOLDIER_PORT: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_SOLDIER_PORT_XML_TALK_SOLDIER_PORT_1", "HEROES_STORYLINE_DEFAULT_SOLDIER_PORT_XML_TALK_SOLDIER_PORT_6"],
                    absent: null,
                    prefixPresent: [["change_npc", "SOLDIER_PORT", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_SOLDIER_PORT_XML_TALK_SOLDIER_PORT_5",
                        "HEROES_STORYLINE_DEFAULT_SOLDIER_PORT_XML_TALK_SOLDIER_PORT_7",
                        "HEROES_STORYLINE_DEFAULT_SOLDIER_PORT_XML_TALK_SOLDIER_PORT_8",
                        "HEROES_STORYLINE_DEFAULT_SOLDIER_PORT_XML_TALK_SOLDIER_PORT_10",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "SOLDIER_PORT", ""]],
                    prefixAbsent: null,
                },
            },
        },
        SOLDIER_ROCHEST: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_TALK_SOLDIER_ROCHEST_10"],
                    absent: null,
                    prefixPresent: [["change_npc", "SOLDIER_ROCHEST", ""], ["exe_console", "force_start_touch break", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_TALK_SOLDIER_ROCHEST_11", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_TALK_SOLDIER_ROCHEST_12"],
                    absent: null,
                    prefixPresent: [["change_npc", "SOLDIER_ROCHEST", ""], ["exe_console", "force_start_touch break", ""]],
                    prefixAbsent: null,
                },
            },
        },
        SOLEHR: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_SOLEHR_XML_TALK_SOLEHR_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "SOLEHR", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_SOLEHR_XML_TALK_SOLEHR_8"],
                    absent: null,
                    prefixPresent: [["change_npc", "SOLEHR", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_TALK_SOLEHR_4",
                        "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_TALK_SOLEHR_10",
                        "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_TALK_SOLEHR_12",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "SOLEHR", ""]],
                    prefixAbsent: null,
                },
            },
        },
        STAMPSHOP: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "STAMPSHOP", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_7", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_9"],
                    absent: null,
                    prefixPresent: [["change_npc", "STAMPSHOP", ""]],
                    prefixAbsent: null,
                },
            },
        },
        TELEPORT_BERBE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_TELEPORT_BERBE_XML_TALK_TELEPORT_BERBE_1"],
                    absent: null,
                    prefixPresent: [["change_npc", "TELEPORT_BERBE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        TI: {
            absenceTitleIds: null,
            entries: {
                regreeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_TI_XML_TALK_TI_41"],
                    prefixPresent: [["change_npc", "TI", ""]],
                    prefixAbsent: [["change_npc", "TI", ""]],
                },
                smalltalk: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_TI_XML_TALK_TI_45"],
                    prefixPresent: [["change_npc", "TI", ""]],
                    prefixAbsent: [["change_npc", "TI", ""]],
                },
            },
        },
        TI_TEMPLE: {
            absenceTitleIds: null,
            entries: {
                greeting: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_TI_TEMPLE_XML_TALK_TI_TEMPLE_7"],
                    prefixPresent: [["change_npc", "TI_TEMPLE", ""]],
                    prefixAbsent: [["change_npc", "TI_TEMPLE", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_TI_TEMPLE_XML_TALK_TI_TEMPLE_TELEPATHY_1", ""], ["telepathy", "HEROES_STORYLINE_DEFAULT_TI_TEMPLE_XML_TALK_TI_TEMPLE_TELEPATHY_2", ""]],
                },
                smalltalk: {
                    present: null,
                    absent: ["HEROES_STORYLINE_DEFAULT_TI_TEMPLE_XML_TALK_TI_TEMPLE_8"],
                    prefixPresent: [["change_npc", "TI_TEMPLE", ""]],
                    prefixAbsent: [["change_npc", "TI_TEMPLE", ""]],
                },
            },
        },
        TRISTAN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_TRISTAN_XML_TALK_TRISTAN_1", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_TALK_TRISTAN_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "TRISTAN", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_TRISTAN_XML_TALK_TRISTAN_14"],
                    absent: null,
                    prefixPresent: [["change_npc", "TRISTAN", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_TALK_TRISTAN_4",
                        "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_TALK_TRISTAN_6",
                        "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_TALK_TRISTAN_15",
                        "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_TALK_TRISTAN_21",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "TRISTAN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        TUREN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_TUREN_XML_TALK_TUREN_1", "HEROES_STORYLINE_DEFAULT_TUREN_XML_TALK_TUREN_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "TUREN", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_TUREN_XML_TALK_TUREN_8"],
                    absent: null,
                    prefixPresent: [["change_npc", "TUREN", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_TUREN_XML_TALK_TUREN_4", "HEROES_STORYLINE_DEFAULT_TUREN_XML_TALK_TUREN_5"],
                    absent: null,
                    prefixPresent: [["change_npc", "TUREN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        WATCHTOWER: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_TALK_WATCHTOWER_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "WATCHTOWER", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                regreeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_TALK_WATCHTOWER_8", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_TALK_WATCHTOWER_9"],
                    absent: null,
                    prefixPresent: [["change_npc", "WATCHTOWER", ""], ["exe_console", "force_start_touch freeze", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: ["HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_TALK_WATCHTOWER_5", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_TALK_WATCHTOWER_6"],
                    absent: null,
                    prefixPresent: [["change_npc", "WATCHTOWER", ""]],
                    prefixAbsent: null,
                },
            },
        },
        TRADE_ROCHEST: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_TRADE_ROCHEST_XML_TALK_TRADE_ROCHEST_1", "HEROES_STORYLINE_DEFAULT_TRADE_ROCHEST_XML_TALK_TRADE_ROCHEST_3"],
                    absent: null,
                    prefixPresent: [["change_npc", "TRADE_ROCHEST", ""], ["open", "trade", ""]],
                    prefixAbsent: null,
                },
            },
        },
        TRADE_MORVAN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_TRADE_MORVAN_XML_TALK_TRADE_MORVAN_1", "HEROES_STORYLINE_DEFAULT_TRADE_MORVAN_XML_TALK_TRADE_MORVAN_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "TRADE_MORVAN", ""], ["open", "trade", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BERBHE_BLACKSMITH: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BERBHE_BLACKSMITH_XML_TALK_BERBHE_BLACKSMITH_1", "HEROES_STORYLINE_DEFAULT_BERBHE_BLACKSMITH_XML_TALK_BERBHE_BLACKSMITH_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "BERBHE_BLACKSMITH", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BERBHE_INN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BERBHE_INN_XML_TALK_BERBHE_INN_1", "HEROES_STORYLINE_DEFAULT_BERBHE_INN_XML_TALK_BERBHE_INN_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "BERBHE_INN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BERBHE_STORE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BERBHE_STORE_XML_TALK_BERBHE_STORE_1", "HEROES_STORYLINE_DEFAULT_BERBHE_STORE_XML_TALK_BERBHE_STORE_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "BERBHE_STORE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        BERBHE_TEMPLE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_BERBHE_TEMPLE_XML_TALK_BERBHE_TEMPLE_1", "HEROES_STORYLINE_DEFAULT_BERBHE_TEMPLE_XML_TALK_BERBHE_TEMPLE_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "BERBHE_TEMPLE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        EIRE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_1", "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "EIRE", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_3",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_4",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_5",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_6",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_7",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_8",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_9",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_10",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_11",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_12",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_13",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_14",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_15",
                        "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_16",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "EIRE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        ELAHAN: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_1", "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "ELAHAN", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_3",
                        "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_4",
                        "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_5",
                        "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_6",
                        "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_7",
                        "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_8",
                        "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_9",
                        "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_10",
                        "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_11",
                        "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_12",
                        "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_13",
                        "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_14",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "ELAHAN", ""]],
                    prefixAbsent: null,
                },
            },
        },
        EMMA: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_1", "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "EMMA", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_3",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_4",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_5",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_6",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_7",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_8",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_9",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_10",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_11",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_12",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_13",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_14",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_15",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_16",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_17",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_18",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_19",
                        "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_20",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "EMMA", ""]],
                    prefixAbsent: null,
                },
            },
        },
        RAZIIKUM: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_1", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "RAZIIKUM", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_3",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_4",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_5",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_6",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_7",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_8",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_9",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_10",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_11",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_12",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_13",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_14",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_15",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_16",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_17",
                        "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_18",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "RAZIIKUM", ""]],
                    prefixAbsent: null,
                },
            },
        },
        RESHAU_STORE: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_TALK_RESHAU_STORE_1", "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_TALK_RESHAU_STORE_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "RESHAU_STORE", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_TALK_RESHAU_STORE_3",
                        "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_TALK_RESHAU_STORE_4",
                        "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_TALK_RESHAU_STORE_5",
                        "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_TALK_RESHAU_STORE_6",
                        "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_TALK_RESHAU_STORE_7",
                        "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_TALK_RESHAU_STORE_8",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "RESHAU_STORE", ""]],
                    prefixAbsent: null,
                },
            },
        },
        TRADER: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_TRADER_XML_TALK_TRADER_1", "HEROES_STORYLINE_DEFAULT_TRADER_XML_TALK_TRADER_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "TRADER", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_TRADER_XML_TALK_TRADER_3",
                        "HEROES_STORYLINE_DEFAULT_TRADER_XML_TALK_TRADER_4",
                        "HEROES_STORYLINE_DEFAULT_TRADER_XML_TALK_TRADER_5",
                        "HEROES_STORYLINE_DEFAULT_TRADER_XML_TALK_TRADER_6",
                        "HEROES_STORYLINE_DEFAULT_TRADER_XML_TALK_TRADER_7",
                        "HEROES_STORYLINE_DEFAULT_TRADER_XML_TALK_TRADER_8",
                        "HEROES_STORYLINE_DEFAULT_TRADER_XML_TALK_TRADER_9",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "TRADER", ""]],
                    prefixAbsent: null,
                },
            },
        },
        WINDS: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_WINDS_XML_TALK_WINDS_1", "HEROES_STORYLINE_DEFAULT_WINDS_XML_TALK_WINDS_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "WINDS", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_WINDS_XML_TALK_WINDS_3",
                        "HEROES_STORYLINE_DEFAULT_WINDS_XML_TALK_WINDS_4",
                        "HEROES_STORYLINE_DEFAULT_WINDS_XML_TALK_WINDS_5",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "WINDS", ""]],
                    prefixAbsent: null,
                },
            },
        },
        MORVAN_SOLDIER: {
            absenceTitleIds: [],
            entries: {
                greeting: {
                    present: ["HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_TALK_MORVAN_SOLDIER_1", "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_TALK_MORVAN_SOLDIER_2"],
                    absent: null,
                    prefixPresent: [["change_npc", "MORVAN_SOLDIER", ""]],
                    prefixAbsent: null,
                },
                smalltalk: {
                    present: [
                        "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_TALK_MORVAN_SOLDIER_3",
                        "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_TALK_MORVAN_SOLDIER_4",
                        "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_TALK_MORVAN_SOLDIER_5",
                        "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_TALK_MORVAN_SOLDIER_6",
                        "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_TALK_MORVAN_SOLDIER_7",
                        "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_TALK_MORVAN_SOLDIER_8",
                        "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_TALK_MORVAN_SOLDIER_9",
                    ],
                    absent: null,
                    prefixPresent: [["change_npc", "MORVAN_SOLDIER", ""]],
                    prefixAbsent: null,
                },
            },
        },
    });
}
