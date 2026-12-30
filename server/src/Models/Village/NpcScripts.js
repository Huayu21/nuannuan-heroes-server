import { FishcatShops } from "../Shop/FishcatShops.js";

/*
 * What every NPC answers: QueryNpcTalk (world c2s 45FDC81A) and the dialog requests after it (22D0DE95
 * ExecuteNpcServerCommand, C6FC175C SelectButton). Lookup: npcs[npcId] else default; inside an entry commands[command] else
 * commands.greeting. A script line is [command, arg1, arg2] of one 946 entry ("" = no arg). {choices: [...]} = the
 * server picks one; {price} = repair price. serverCommand = the step the next 22D0DE95 runs (serverCommands[name]);
 * buttons[index] = the step of SelectButton index (-1 = the dialog's timer ran out).
 * default.firstGreeting = the first greeting after a world load.
 * completesStoryline (on a serverCommands step) = the char's storyline that step completes.
 * learnsManufacture (on a serverCommands step or a storyline step) = the manufacture that step teaches; noticesMissionGuide = the step also sends the mission
 * guide's reward notice and the mission guide. whenManufactureHeld (on a button step) = the step taken instead when the char already
 * holds its manufactureKey.
 * storylines[storyline][phase][npcId] = the scripts of a storyline dialog (QueryNpcTalk naming the storyline) at the char's phase:
 * variants, each the steps of one dialog in order. The first step answers the open; each next one answers the ask its previous
 * step ends with: ADVANCE (has_server_command, ExecuteNpcServerCommand), BUTTON (add_button, SelectButton, pick = the button
 * index taken); finish_talk ends the dialog. firesResult = the phase Result is applied when that step is answered;
 * opensNewDialog = that step starts the next phase's script in the same answer under a new dialog id.
 * finishesTutorialGuide = the tutorial guide that step sets done; the tutorial-guide board is answered before and after it.
 * resultPhase (on a firesResult step) = the phase that step moves the storyline to, instead of the phase its Result gives (a branch of
 * the buttons picked before it).
 */
export const NPC_SCRIPTS = Object.freeze({
    npcs: {
        FISHCAT: {
            nameKey: "HEROES_NPC_FISHCAT",
            location: "t01_fishcat",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "FISHCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FISHCAT_TALK_FISHCAT_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_3_BTN", "trade_fishcat"],
                        ["add_button", "GAMEUI_HEROES_DYEDIALOG_TITLE", "fishcat_dye_shop"],
                        ["add_button", "GAMEUI_HEROES_SELECTGACHADIALOG_TITLE", "fishcat_select_gacha_shop"],
                        ["add_button", "GAMEUI_HEROES_EQUIPMENT_DIALOG_CATEGORY_NORMAL", "fishcat_equipment_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                fishcat_dye_shop: {
                    script: [
                        ["change_npc", "FISHCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FISHCAT_3_BTN_1", ""],
                        ["open_shop", FishcatShops.DYE.shopKey, ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_3_BTN", "trade_fishcat"],
                        ["add_button", "GAMEUI_HEROES_DYEDIALOG_TITLE", "fishcat_dye_shop"],
                        ["add_button", "GAMEUI_HEROES_SELECTGACHADIALOG_TITLE", "fishcat_select_gacha_shop"],
                        ["add_button", "GAMEUI_HEROES_EQUIPMENT_DIALOG_CATEGORY_NORMAL", "fishcat_equipment_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                fishcat_select_gacha_shop: {
                    script: [
                        ["change_npc", "FISHCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FISHCAT_3_BTN_1", ""],
                        ["open_shop", FishcatShops.SELECT_GACHA.shopKey, ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_3_BTN", "trade_fishcat"],
                        ["add_button", "GAMEUI_HEROES_DYEDIALOG_TITLE", "fishcat_dye_shop"],
                        ["add_button", "GAMEUI_HEROES_SELECTGACHADIALOG_TITLE", "fishcat_select_gacha_shop"],
                        ["add_button", "GAMEUI_HEROES_EQUIPMENT_DIALOG_CATEGORY_NORMAL", "fishcat_equipment_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                fishcat_equipment_shop: {
                    script: [
                        ["change_npc", "FISHCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FISHCAT_3_BTN_1", ""],
                        ["open_shop", FishcatShops.EQUIPMENT.shopKey, ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_3_BTN", "trade_fishcat"],
                        ["add_button", "GAMEUI_HEROES_DYEDIALOG_TITLE", "fishcat_dye_shop"],
                        ["add_button", "GAMEUI_HEROES_SELECTGACHADIALOG_TITLE", "fishcat_select_gacha_shop"],
                        ["add_button", "GAMEUI_HEROES_EQUIPMENT_DIALOG_CATEGORY_NORMAL", "fishcat_equipment_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_fishcat: {
                    script: [
                        ["change_npc", "FISHCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FISHCAT_3_BTN_1", ""],
                        ["open_shop", "FISHCAT_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_3_BTN", "trade_fishcat"],
                        ["add_button", "GAMEUI_HEROES_DYEDIALOG_TITLE", "fishcat_dye_shop"],
                        ["add_button", "GAMEUI_HEROES_SELECTGACHADIALOG_TITLE", "fishcat_select_gacha_shop"],
                        ["add_button", "GAMEUI_HEROES_EQUIPMENT_DIALOG_CATEGORY_NORMAL", "fishcat_equipment_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FISHCAT_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        STAMPSHOP: {
            nameKey: "HEROES_NPC_STAMPSHOP",
            location: "t01_stampshop",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "STAMPSHOP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_8_BTN", "trade_minishop_gold"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_2_BTN", "repair_stampshop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_28_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                repair_stampshop: {
                    script: [
                        ["change_npc", "STAMPSHOP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_20", ""],
                        ["open", "inventory", ""],
                        ["has_server_command", "", ""],
                    ],
                    serverCommand: "ask_repair",
                },
                smalltalk: {
                    script: [
                        ["change_npc", "STAMPSHOP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_8_BTN", "trade_minishop_gold"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_2_BTN", "repair_stampshop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_28_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_minishop_gold: {
                    script: [
                        ["change_npc", "STAMPSHOP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_5", ""],
                        ["open_shop", "MINISHOP_GOLD_Shop", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_8_BTN", "trade_minishop_gold"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_28_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                ask_repair: {
                    script: [
                        [
                            "talk_repair",
                            "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_ASK_REPAIR_1",
                            "{price}",
                        ],
                        ["set_repair_mode", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_21_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_28_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: { "0": { script: [["has_server_command", "", ""]], serverCommand: "do_repair" } },
                },
                do_repair: {
                    script: [
                        ["do_repair_successful", "", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_22", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_8_BTN", "trade_minishop_gold"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_2_BTN", "repair_stampshop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_STAMPSHOP_XML_TALK_STAMPSHOP_28_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        FERRY_rochest: {
            location: "rochest.ferry",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "FERRY_rochest", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_ROCHEST_XML_TALK_FERRY_ROCHEST_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_ROCHEST_XML_1_BTN", "geton_ferry"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_ROCHEST_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_ROCHEST_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_ROCHEST_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                geton_ferry: {
                    script: [
                        ["change_npc", "FERRY_rochest", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_ROCHEST_XML_TALK_FERRY_ROCHEST_4", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_ROCHEST_XML_7_BTN", "ferry_move"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_ROCHEST_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                ferry_move: {
                    script: [
                        ["change_npc", "FERRY_rochest", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_ROCHEST_XML_TALK_FERRY_ROCHEST_18", ""],
                        ["clear_button", "", ""],
                        ["add_timer", "HEROES_STORYLINE_DEFAULT_FERRY_ROCHEST_XML_TALK_FERRY_ROCHEST_17", "2"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_ROCHEST_XML_TALK_FERRY_ROCHEST_15_BTN", ""],
                    ],
                    buttons: { "-1": { script: [["has_server_command", "", ""]], serverCommand: "cc_enter_morvan_from_colhen" } },
                },
            },
            serverCommands: {
                cc_enter_morvan_from_colhen: {
                    script: [
                        ["exe_console", "cc_enter_morvan_from_colhen", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        SEREUHA: {
            location: "t01_inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "SEREUHA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "SEREUHA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_12", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "SEREUHA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        CARRIAGE: {
            location: "t01_carriage",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "CARRIAGE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_TALK_CARRIAGE_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_1_BTN", "geton_carriage"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                geton_carriage: {
                    script: [
                        ["change_npc", "CARRIAGE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_TALK_CARRIAGE_3", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_TALK_CARRIAGE_18", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_7_BTN", "carriage_move"],
                    ],
                },
                carriage_move: {
                    script: [
                        ["change_npc", "CARRIAGE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_TALK_CARRIAGE_14", ""],
                        ["clear_button", "", ""],
                        ["add_timer", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_TALK_CARRIAGE_10", "1"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_TALK_CARRIAGE_7_BTN", ""],
                    ],
                    buttons: { "-1": { script: [["has_server_command", "", ""]], serverCommand: "cc_enter_rochest_from_colhen" } },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "CARRIAGE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_TALK_CARRIAGE_16", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_1_BTN", "geton_carriage"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                cc_enter_rochest_from_colhen: {
                    script: [
                        ["exe_console", "cc_enter_rochest_from_colhen", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        CARRIAGE_ROCHEST: {
            location: "rochest.carriage",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "CARRIAGE_ROCHEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_TALK_CARRIAGE_ROCHEST_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_1_BTN", "geton_carriage"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                geton_carriage: {
                    script: [
                        ["change_npc", "CARRIAGE_ROCHEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_TALK_CARRIAGE_ROCHEST_3", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_TALK_CARRIAGE_ROCHEST_14", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_7_BTN", "carriage_move"],
                    ],
                },
                carriage_move: {
                    script: [
                        ["change_npc", "CARRIAGE_ROCHEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_TALK_CARRIAGE_ROCHEST_12", ""],
                        ["clear_button", "", ""],
                        ["add_timer", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_TALK_CARRIAGE_ROCHEST_7", "2"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_TALK_CARRIAGE_ROCHEST_6_BTN", ""],
                    ],
                    buttons: { "-1": { script: [["has_server_command", "", ""]], serverCommand: "cc_enter_colhen_from_rochest" } },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "CARRIAGE_ROCHEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_TALK_CARRIAGE_ROCHEST_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_1_BTN", "geton_carriage"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARRIAGE_ROCHEST_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                cc_enter_colhen_from_rochest: {
                    script: [
                        ["exe_console", "cc_enter_colhen_from_rochest", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        SEREUHA_TEMPLE: {
            location: "field1.temple",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "SEREUHA_TEMPLE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_TALK_SEREUHA_TEMPLE_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "SEREUHA_TEMPLE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_TALK_SEREUHA_TEMPLE_4", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "SEREUHA_TEMPLE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_TALK_SEREUHA_TEMPLE_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_TEMPLE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        Flashback_altar: {
            location: "field1.temple",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "Flashback_altar", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_TALK_FLASHBACK_ALTAR_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_2_BTN", "flashback"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                flashback: {
                    script: [
                        ["change_npc", "Flashback_altar", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_TALK_FLASHBACK_ALTAR_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_4_BTN", "season01"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_5_BTN", "season02"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_6_BTN", "season03"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                season01: {
                    script: [
                        ["change_npc", "Flashback_altar", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_TALK_FLASHBACK_ALTAR_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_7_BTN", "s1_01"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_8_BTN", "s1_02"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                s1_01: {
                    script: [
                        ["change_npc", "Flashback_altar", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_TALK_FLASHBACK_ALTAR_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_9_BTN", "S1_sorceress_calling"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_10_BTN", "S1_meet_shakal"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_11_BTN", "S1_dwyn_dead"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                S1_dwyn_dead: {
                    script: [
                        ["change_npc", "Flashback_altar", ""],
                        ["exe_console", "flashback_start S1_dwyn_dead", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "Flashback_altar", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_TALK_FLASHBACK_ALTAR_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_2_BTN", "flashback"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                s1_02: {
                    script: [
                        ["change_npc", "Flashback_altar", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_TALK_FLASHBACK_ALTAR_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_12_BTN", "S1_elclous_start"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_13_BTN", "S1_elclous_end"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_14_BTN", "S1_kadan_start"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_15_BTN", "S1_kadan_end"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BEAUTYCAT_ROCHEST: {
            location: "rochest.beautycat",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BEAUTYCAT_ROCHEST", ""],
                        ["change_npc", "BEAUTYCAT_ROCHEST", "SMILE"],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_TALK_BEAUTYCAT_ROCHEST_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_15_BTN", "beautyshop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_3_BTN", "dye_beautycat_rochest"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                beautyshop: {
                    script: [
                        ["change_npc", "BEAUTYCAT_ROCHEST", ""],
                        ["exe_console", "cc_enter_dressroom_messagebox", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_TALK_BEAUTYCAT_ROCHEST_28", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_15_BTN", "beautyshop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_3_BTN", "dye_beautycat_rochest"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                dye_beautycat_rochest: {
                    script: [
                        ["change_npc", "BEAUTYCAT_ROCHEST", ""],
                        ["open", "dye", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_TALK_BEAUTYCAT_ROCHEST_11", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_15_BTN", "beautyshop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_3_BTN", "dye_beautycat_rochest"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_ROCHEST_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        FERRY_MORVAN: {
            location: "morvan.ferry",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "FERRY_MORVAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_1_BTN", "geton_ferry"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                geton_ferry: {
                    script: [
                        ["change_npc", "FERRY_MORVAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_4", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_5_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_7_BTN", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_24", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_7_BTN", "ferry_move"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_4_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_25", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_7_BTN", "ferry_move_rochest"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_4_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                ferry_move: {
                    script: [
                        ["change_npc", "FERRY_MORVAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_22", ""],
                        ["clear_button", "", ""],
                        ["add_timer", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_19", "1"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_17_BTN", ""],
                    ],
                    buttons: { "-1": { script: [["has_server_command", "", ""]], serverCommand: "cc_enter_colhen_from_morvan" } },
                },
                ferry_move_rochest: {
                    script: [
                        ["change_npc", "FERRY_MORVAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_23", ""],
                        ["clear_button", "", ""],
                        ["add_timer", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_21", "3"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_17_BTN", ""],
                    ],
                    buttons: { "-1": { script: [["has_server_command", "", ""]], serverCommand: "cc_enter_rochest_from_morvan" } },
                },
                regreeting: {
                    script: [
                        ["change_npc", "FERRY_MORVAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_1_BTN", "geton_ferry"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "FERRY_MORVAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_TALK_FERRY_MORVAN_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_1_BTN", "geton_ferry"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_MORVAN_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                cc_enter_colhen_from_morvan: {
                    script: [
                        ["exe_console", "cc_enter_colhen_from_morvan", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                cc_enter_rochest_from_morvan: {
                    script: [
                        ["exe_console", "cc_enter_rochest_from_morvan", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        FERRY_COLHEN: {
            location: "t01_ferry",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "FERRY_COLHEN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_1_BTN", "geton_ferry"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                geton_ferry: {
                    script: [
                        ["change_npc", "FERRY_COLHEN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_7_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_9_BTN", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_24", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_7_BTN", "ferry_move"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_4_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_25", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_7_BTN", "ferry_move_berbe"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_4_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                ferry_move: {
                    script: [
                        ["change_npc", "FERRY_COLHEN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_21", ""],
                        ["clear_button", "", ""],
                        ["add_timer", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_17", "1"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_15_BTN", ""],
                    ],
                    buttons: { "-1": { script: [["has_server_command", "", ""]], serverCommand: "cc_enter_morvan_from_colhen" } },
                },
                ferry_move_berbe: {
                    script: [
                        ["change_npc", "FERRY_COLHEN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_23", ""],
                        ["clear_button", "", ""],
                        ["add_timer", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_22", "3"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_15_BTN", ""],
                    ],
                    buttons: { "-1": { script: [["has_server_command", "", ""]], serverCommand: "cc_enter_berbe_from_colhen" } },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "FERRY_COLHEN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_TALK_FERRY_COLHEN_13", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_1_BTN", "geton_ferry"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERRY_COLHEN_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                cc_enter_morvan_from_colhen: {
                    script: [
                        ["exe_console", "cc_enter_morvan_from_colhen", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                cc_enter_berbe_from_colhen: {
                    script: [
                        ["exe_console", "cc_enter_berbe_from_colhen", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        SAILOR: {
            location: "",
            commands: {
                story_sector: {
                    script: [
                        ["change_npc", "SAILOR", ""],
                        ["talk", "HEROES_STORYLINE_S2E00_99_MORVAN_CUTSENCE_XML_PHASE_A_1", ""],
                        ["change_npc", "BLANK", ""],
                        ["talk", "HEROES_STORYLINE_S2E00_99_MORVAN_CUTSENCE_XML_PHASE_A_2_BLANK", ""],
                        ["change_npc", "SAILOR", ""],
                        ["talk", "HEROES_STORYLINE_S2E00_99_MORVAN_CUTSENCE_XML_PHASE_A_3_SAILOR", ""],
                        ["has_server_command", "", ""],
                    ],
                    serverCommand: "leave_building",
                },
            },
            serverCommands: {
                leave_building: {
                    script: [
                        ["exe_console", "leave_building", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    completesStoryline: "S2E00_99_Morvan_CutSence",
                },
            },
        },
        SOLDIER: {
            location: "",
            commands: {
                story_sector: {
                    script: [
                        ["change_npc", "SOLDIER", ""],
                        ["talk", "HEROES_STORYLINE_S0NT_99_CUTSCENE_XML_PHASE_A_1", ""],
                        ["has_server_command", "", ""],
                    ],
                    serverCommand: "leave_building",
                },
            },
            serverCommands: {
                leave_building: {
                    script: [
                        ["exe_console", "leave_building", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    completesStoryline: "S0NT_99_CutScene",
                },
            },
        },
        TELEPORT_BERBE: {
            location: "berbe.totown",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "TELEPORT_BERBE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TELEPORT_BERBE_XML_TALK_TELEPORT_BERBE_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TELEPORT_BERBE_XML_1_BTN", "geton_carriage"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TELEPORT_BERBE_XML_2_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                geton_carriage: {
                    script: [
                        ["change_npc", "TELEPORT_BERBE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TELEPORT_BERBE_XML_TALK_TELEPORT_BERBE_13", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TELEPORT_BERBE_XML_6_BTN", "carriage_move"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TELEPORT_BERBE_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                carriage_move: {
                    script: [
                        ["change_npc", "TELEPORT_BERBE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TELEPORT_BERBE_XML_TALK_TELEPORT_BERBE_12", ""],
                        ["clear_button", "", ""],
                        ["add_timer", "HEROES_STORYLINE_DEFAULT_TELEPORT_BERBE_XML_TALK_TELEPORT_BERBE_11", "1"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TELEPORT_BERBE_XML_TALK_TELEPORT_BERBE_9_BTN", ""],
                    ],
                    buttons: { "-1": { script: [["has_server_command", "", ""]], serverCommand: "cc_enter_colhen_from_morvan" } },
                },
            },
            serverCommands: {
                cc_enter_colhen_from_morvan: {
                    script: [
                        ["exe_console", "cc_enter_colhen_from_morvan", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        MINISHOP: {
            nameKey: "HEROES_NPC_MINISHOP",
            location: "rochest.minishop",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "MINISHOP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_TALK_MINISHOP_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_5_BTN", "trade_minishop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_19_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_7_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_3_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_6_BTN_1", ""],
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "ask_repair",
                        },
                    },
                },
            },
            serverCommands: {
                ask_repair: {
                    script: [
                        ["talk_repair", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_ASK_REPAIR_2", "{price}"],
                        ["set_repair_mode", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_6_BTN_2_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: { "0": { script: [["has_server_command", "", ""]], serverCommand: "do_repair" } },
                },
                do_repair: {
                    script: [
                        ["do_repair_successful", "", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_6_BTN_2_BTN_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_5_BTN", "trade_minishop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_19_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_7_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_3_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_MINISHOP_XML_6_BTN_1", ""],
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "ask_repair",
                        },
                    },
                },
            },
        },
        TI: {
            location: "t01_inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "TI", ""],
                        ["reserve_tuto", "SailingMapDialog", ""],
                        ["reserve_tuto", "QuickQuestDialog", ""],
                        ["reserve_tuto", "EyeTargetTestPanel", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_TI_XML_TALK_TI_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_TI_XML_TALK_TI_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TI_XML_TALK_TI_40", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "TI", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TI_XML_TALK_TI_45", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "TI", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TI_XML_TALK_TI_41", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        ERNMASS: {
            location: "t01_inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "ERNMASS", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_TALK_ERNMASS_24", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_1_BTN", "MailBox"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "ERNMASS", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_TALK_ERNMASS_21", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_1_BTN", "MailBox"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                MailBox: {
                    script: [
                        ["change_npc", "ERNMASS", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_TALK_ERNMASS_23", ""],
                        ["open", "MailBox", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "ERNMASS", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_TALK_ERNMASS_15", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_1_BTN", "MailBox"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ERNMASS_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        ARIAN: {
            location: "t01_tradegold",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "ARIAN", ""],
                        ["open", "GoldTrade", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GAMECOIN_XML_TALK_ARIAN_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GAMECOIN_XML_1_BTN", "TradeGoldDialog"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GAMECOIN_XML_2_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        STRANGECAT: {
            nameKey: "HEROES_NPC_STRANGECAT",
            location: "t01_inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "STRANGECAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                goldrandomboxevent_shop: {
                    script: [
                        ["change_npc", "STRANGECAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_71", ""],
                        ["open_shop", "GOLDRANDOMBOXEVENT_Shop", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "STRANGECAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_12", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "STRANGECAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                show_restore_items: {
                    script: [
                        ["change_npc", "STRANGECAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_89", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_90_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_146_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_103_BTN", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_164", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_92_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_101_BTN", ""],
                            ],
                            buttons: {
                                "0": {
                                    script: [
                                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_93", ""],
                                        ["clear_button", "", ""],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_94_BTN", ""],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_100_BTN", ""],
                                    ],
                                    buttons: {
                                        "1": {
                                            script: [
                                                ["exe_console", "show_buyback_byap", ""],
                                                ["talk", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_97", ""],
                                                ["clear_button", "", ""],
                                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                                ["finish_talk", "", ""],
                                            ],
                                        },
                                    },
                                },
                            },
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_155", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_92_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_101_BTN", ""],
                            ],
                            buttons: {
                                "0": {
                                    script: [
                                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_156", ""],
                                        ["clear_button", "", ""],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_157_BTN", ""],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_100_BTN", ""],
                                    ],
                                    buttons: {
                                        "1": {
                                            script: [
                                                ["talk", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_161", ""],
                                                ["clear_button", "", ""],
                                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                                ["finish_talk", "", ""],
                                            ],
                                        },
                                    },
                                },
                            },
                        },
                        "2": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_CAT_XML_TALK_STRANGECAT_166", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
            },
        },
        MEVE: {
            location: "morvan.chief",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "MEVE", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_4_BTN", "gathering"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "MEVE", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_12", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_4_BTN", "gathering"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                gathering: {
                    script: [
                        ["change_npc", "MEVE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_14", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_5_BTN", "study_gathering"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_6_BTN", "delete_gathering"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                study_gathering: {
                    script: [
                        ["change_npc", "MEVE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_17", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_18_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_21_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_23_BTN", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "learn_gathering",
                            whenManufactureHeld: {
                                manufactureKey: "gathering",
                                script: [
                                    ["talk", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_19", ""],
                                    ["clear_button", "", ""],
                                    ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                    ["finish_talk", "", ""],
                                ],
                            },
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "MEVE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_4", ""],
                        ["change_npc", "ALELE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_32_ALELE", ""],
                        ["change_npc", "MEVE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_33", ""],
                        ["change_npc", "ALELE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_7_ALELE", ""],
                        ["change_npc", "MEVE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_34", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_4_BTN", "gathering"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEVE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                learn_gathering: {
                    serverCommand: "study_gathering_server_command_1",
                    script: [
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEVE_XML_TALK_MEVE_20", ""],
                        ["has_server_command", "last", ""],
                    ],
                    learnsManufacture: "gathering",
                    noticesMissionGuide: false,
                },
                study_gathering_server_command_1: {
                    script: [
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        CARYL: {
            location: "rochest.bar",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "CARYL", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_XML_1_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "CARYL", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_XML_1_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "CARYL", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_XML_1_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                social_product: {
                    script: [
                        ["change_npc", "CARYL", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_XML_2_BTN", "study_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_XML_3_BTN", "delete_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_XML_6_BTN", "trade_caryl"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_caryl: {
                    script: [
                        ["change_npc", "CARYL", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_16", ""],
                        ["open_shop", "CARYL_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                study_product: {
                    script: [
                        ["change_npc", "CARYL", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_25", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_26_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_27_BTN", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_32", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "learn_cooking",
                            whenManufactureHeld: {
                                manufactureKey: "cooking",
                                script: [
                                    ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_32", ""],
                                    ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_33", ""],
                                    ["clear_button", "", ""],
                                    ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                    ["finish_talk", "", ""],
                                ],
                            },
                        },
                    },
                },
                delete_product: {
                    script: [
                        ["change_npc", "CARYL", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_49", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_29_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_30_BTN", ""],
                    ],
                    buttons: {
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_30_BTN_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
            },
            serverCommands: {
                learn_cooking: {
                    script: [
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_34", ""],
                        ["open_shop", "CARYL_SHOP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CARYL_XML_TALK_CARYL_35", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    learnsManufacture: "cooking",
                    noticesMissionGuide: false,
                },
            },
        },
        KIRUNGA: {
            location: "rochest.bar",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "KIRUNGA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_2_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_6_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_4", ""],
                                ["open_shop", "KIRUNGA_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                regreeting: {
                    script: [
                        ["change_npc", "KIRUNGA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_2_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_6_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_4", ""],
                                ["open_shop", "KIRUNGA_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "KIRUNGA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_17", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_2_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_6_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_4", ""],
                                ["open_shop", "KIRUNGA_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                social_product: {
                    script: [
                        ["change_npc", "KIRUNGA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_8_BTN", "study_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_9_BTN", "study_dc"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_11_BTN", "study_spirit"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_12_BTN", "trade_kirunga"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_kirunga: {
                    script: [
                        ["change_npc", "KIRUNGA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_30", ""],
                        ["open_shop", "KIRUNGA_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                study_product: {
                    script: [
                        ["change_npc", "KIRUNGA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_18", ""],
                        ["talk", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_12_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_13_BTN", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_12_BTN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "learn_metal_weapon",
                            whenManufactureHeld: {
                                manufactureKey: "metal_weapon",
                                script: [
                                    ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_12_BTN_1", ""],
                                    ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_58", ""],
                                    ["clear_button", "", ""],
                                    ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                    ["finish_talk", "", ""],
                                ],
                            },
                        },
                    },
                },
                study_dc: {
                    script: [
                        ["change_npc", "KIRUNGA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_61", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_2_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_6_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRUNGA_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_4", ""],
                                ["open_shop", "KIRUNGA_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                study_spirit: {
                    script: [
                        ["change_npc", "KIRUNGA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_50", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_51", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                learn_metal_weapon: {
                    script: [
                        ["has_server_command", "", ""],
                    ],
                    learnsManufacture: "metal_weapon",
                    noticesMissionGuide: true,
                    serverCommand: "learn_decomposition",
                },
                learn_decomposition: {
                    script: [
                        ["has_server_command", "", ""],
                    ],
                    learnsManufacture: "decomposition",
                    noticesMissionGuide: false,
                    serverCommand: "learn_spirit_stone",
                },
                learn_spirit_stone: {
                    script: [
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_45", ""],
                        ["open_shop", "KIRUNGA_SHOP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRUNGA_XML_TALK_KIRUNGA_46", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    learnsManufacture: "spirit_stone",
                    noticesMissionGuide: false,
                },
            },
        },
        JARLATH: {
            location: "rochest.magic",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "JARLATH", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_15", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_1_BTN", "trade_jarlath"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_3_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_7_BTN", "product_jarlath"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_TALK_JARLATH_16_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "JARLATH", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_27", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_1_BTN", "trade_jarlath"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_3_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_7_BTN", "product_jarlath"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_TALK_JARLATH_16_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "JARLATH", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_60", ""],
                        ["talk", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_1_BTN", "trade_jarlath"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_3_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_7_BTN", "product_jarlath"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_TALK_JARLATH_16_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                social_product: {
                    script: [
                        ["change_npc", "JARLATH", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_42", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_5_BTN", "study_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_6_BTN", "study_dc"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_9_BTN", "study_spirit"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_10_BTN", "trade_jarlath"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_TALK_JARLATH_16_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_jarlath: {
                    script: [
                        ["change_npc", "JARLATH", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_16", ""],
                        ["open_shop", "JARLATH_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                study_product: {
                    script: [
                        ["change_npc", "JARLATH", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_20", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_21_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_22_BTN", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_21_BTN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "learn_workmanship",
                            whenManufactureHeld: {
                                manufactureKey: "workmanship",
                                script: [
                                    ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_21_BTN_1", ""],
                                    ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_61", ""],
                                    ["clear_button", "", ""],
                                    ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                    ["finish_talk", "", ""],
                                ],
                            },
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_22_BTN_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                product_jarlath: {
                    script: [
                        ["change_npc", "JARLATH", ""],
                        ["open_craft", "JARLATH_CRAFT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_40", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                study_spirit: {
                    script: [
                        ["change_npc", "JARLATH", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_76", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_91", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                learn_workmanship: {
                    script: [
                        ["has_server_command", "", ""],
                    ],
                    learnsManufacture: "workmanship",
                    noticesMissionGuide: true,
                    serverCommand: "learn_decomposition",
                },
                learn_decomposition: {
                    script: [
                        ["has_server_command", "", ""],
                    ],
                    learnsManufacture: "decomposition",
                    noticesMissionGuide: false,
                    serverCommand: "learn_spirit_stone",
                },
                learn_spirit_stone: {
                    script: [
                        ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_70", ""],
                        ["open_shop", "JARLATH_SHOP", ""],
                        ["talk", "", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JARLATH_XML_TALK_JARLATH_71", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    learnsManufacture: "spirit_stone",
                    noticesMissionGuide: false,
                },
            },
        },
        GUILD_PET_PRESCHOOL: {
            location: "",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "GUILD_PET_PRESCHOOL", ""],
                        ["has_server_command", "", ""],
                    ],
                    serverCommand: "preschool_greeting",
                },
                give_GUILD_PET_PRESCHOOL: {
                    script: [
                        ["change_npc", "GUILD_PET_PRESCHOOL", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GUILD_PET_PRESCHOOL_XML_TALK_GUILD_PET_PRESCHOOL_4", ""],
                        ["exe_console", "show_guild_pet_list", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_PET_PRESCHOOL_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_PET_PRESCHOOL_XML_2_BTN", "give_GUILD_PET_PRESCHOOL"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_PET_PRESCHOOL_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                preschool_greeting: {
                    script: [
                        ["talk", "HEROES_STORYLINE_DEFAULT_GUILD_PET_PRESCHOOL_XML_TALK_GUILD_PET_PRESCHOOL_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_PET_PRESCHOOL_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_PET_PRESCHOOL_XML_2_BTN", "give_GUILD_PET_PRESCHOOL"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_PET_PRESCHOOL_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        GUILD_DUNGEON: {
            location: "",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "GUILD_DUNGEON", ""],
                        ["has_server_command", "", ""],
                    ],
                    serverCommand: "guild_dungeon_greeting",
                },
                quest_guild_dungeon: {
                    script: [
                        ["change_npc", "GUILD_DUNGEON", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_TALK_GUILD_DUNGEON_5", ""],
                        ["exe_console", "select_only_guild_quest_set", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_2_BTN", "quest_guild_dungeon"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_3_BTN", "trade_guild_dungeon"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_4_BTN", "Trade_repair_guild_dungeon"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_guild_dungeon: {
                    script: [
                        ["change_npc", "GUILD_DUNGEON", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_TALK_GUILD_DUNGEON_6", ""],
                        ["open_shop", "GUILD_DUNGEON_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_2_BTN", "quest_guild_dungeon"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_3_BTN", "trade_guild_dungeon"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_4_BTN", "Trade_repair_guild_dungeon"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                Trade_repair_guild_dungeon: {
                    script: [
                        ["change_npc", "GUILD_DUNGEON", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_TALK_GUILD_DUNGEON_7", ""],
                        ["open", "inventory", ""],
                        ["has_server_command", "", ""],
                    ],
                    serverCommand: "ask_repair",
                },
            },
            serverCommands: {
                guild_dungeon_greeting: {
                    script: [
                        ["talk", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_TALK_GUILD_DUNGEON_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_2_BTN", "quest_guild_dungeon"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_3_BTN", "trade_guild_dungeon"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_4_BTN", "Trade_repair_guild_dungeon"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                ask_repair: {
                    script: [
                        ["talk_repair", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_TALK_GUILD_DUNGEON_ASK_REPAIR_1", "{price}"],
                        ["set_repair_mode", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_TALK_GUILD_DUNGEON_8_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_TALK_GUILD_DUNGEON_10_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: { "0": { script: [["has_server_command", "", ""]], serverCommand: "do_repair" } },
                },
                do_repair: {
                    script: [
                        ["do_repair_successful", "", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_TALK_GUILD_DUNGEON_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_2_BTN", "quest_guild_dungeon"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_3_BTN", "trade_guild_dungeon"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_4_BTN", "Trade_repair_guild_dungeon"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_DUNGEON_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        GUILD_SHOP: {
            location: "",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "GUILD_SHOP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GUILD_SHOP_XML_TALK_GUILD_SHOP_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_SHOP_XML_1_BTN", "trade_guild_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GUILD_SHOP_XML_2_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_guild_shop: {
                    script: [
                        ["change_npc", "GUILD_SHOP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GUILD_SHOP_XML_TALK_GUILD_SHOP_4", ""],
                        ["open_shop", "GUILD_SHOP_Shop", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        TRADE: {
            nameKey: "HEROES_NPC_TRADE",
            location: "t01_trade",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "TRADE", ""],
                        ["open", "trade", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TRADE_XML_TALK_TRADE_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADE_XML_3_BTN", "TradePurchaseDialog"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADE_XML_2_BTN", "Trade_repair"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADE_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        TRADE_ROCHEST: {
            nameKey: "HEROES_NPC_TRADE_ROCHEST",
            location: "rochest.trade",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "TRADE_ROCHEST", ""],
                        ["open", "trade", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TRADE_ROCHEST_XML_TALK_TRADE_ROCHEST_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADE_ROCHEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADE_ROCHEST_XML_3_BTN", "TradePurchaseDialog"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADE_ROCHEST_XML_2_BTN", "Trade_repair"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADE_ROCHEST_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        TRADE_MORVAN: {
            nameKey: "HEROES_NPC_TRADE_MORVAN",
            location: "morvan.trade",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "TRADE_MORVAN", ""],
                        ["open", "trade", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TRADE_MORVAN_XML_TALK_TRADE_MORVAN_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADE_MORVAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADE_MORVAN_XML_2_BTN", "TradePurchaseDialog"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADE_MORVAN_XML_4_BTN", "Trade_repair"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADE_MORVAN_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BERBHE_BLACKSMITH: {
            nameKey: "HEROES_NPC_BERBHE_BLACKSMITH",
            location: "berbe.bs",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BERBHE_BLACKSMITH", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BERBHE_BLACKSMITH_XML_TALK_BERBHE_BLACKSMITH_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_BLACKSMITH_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_BLACKSMITH_XML_2_BTN", "Trade_repair"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BERBHE_INN: {
            nameKey: "HEROES_NPC_BERBHE_INN",
            location: "berbe.inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BERBHE_INN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BERBHE_INN_XML_TALK_BERBHE_INN_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_INN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_INN_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BERBHE_STORE: {
            nameKey: "HEROES_NPC_BERBHE_STORE",
            location: "berbe.store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BERBHE_STORE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BERBHE_STORE_XML_TALK_BERBHE_STORE_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_STORE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_STORE_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BERBHE_TEMPLE: {
            nameKey: "HEROES_NPC_BERBHE_TEMPLE",
            location: "berbe.temple",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BERBHE_TEMPLE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BERBHE_TEMPLE_XML_TALK_BERBHE_TEMPLE_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_TEMPLE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_TEMPLE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        EIRE: {
            nameKey: "HEROES_NPC_EIRE",
            location: "morvan.inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "EIRE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_EIRE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_EIRE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_EIRE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "EIRE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_EIRE_XML_TALK_EIRE_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_EIRE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_EIRE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_EIRE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        ELAHAN: {
            nameKey: "HEROES_NPC_ELAHAN",
            location: "morvan.magic",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "ELAHAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "ELAHAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_TALK_ELAHAN_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ELAHAN_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        EMMA: {
            nameKey: "HEROES_NPC_EMMA",
            location: "morvan.store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "EMMA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_EMMA_XML_4_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_EMMA_XML_5_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_EMMA_XML_6_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "EMMA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_EMMA_XML_TALK_EMMA_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_EMMA_XML_4_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_EMMA_XML_5_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_EMMA_XML_6_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        RAZIIKUM: {
            nameKey: "HEROES_NPC_RAZIIKUM",
            location: "morvan.police",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "RAZIIKUM", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "RAZIIKUM", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_TALK_RAZIIKUM_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        RESHAU_STORE: {
            nameKey: "HEROES_NPC_RESHAU_STORE",
            location: "berbe.store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "RESHAU_STORE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_TALK_RESHAU_STORE_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "RESHAU_STORE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_TALK_RESHAU_STORE_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_STORE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        TRADER: {
            nameKey: "HEROES_NPC_TRADER",
            location: "t01_inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "TRADER", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TRADER_XML_TALK_TRADER_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADER_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADER_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADER_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "TRADER", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TRADER_XML_TALK_TRADER_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADER_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADER_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRADER_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        WINDS: {
            nameKey: "HEROES_NPC_WINDS",
            location: "t01_inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "WINDS", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_WINDS_XML_TALK_WINDS_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WINDS_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WINDS_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WINDS_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "WINDS", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_WINDS_XML_TALK_WINDS_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WINDS_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WINDS_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WINDS_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        MORVAN_SOLDIER: {
            nameKey: "HEROES_NPC_MORVAN_SOLDIER",
            location: "morvan.soldier",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "MORVAN_SOLDIER", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_TALK_MORVAN_SOLDIER_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "MORVAN_SOLDIER", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_TALK_MORVAN_SOLDIER_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MORVAN_SOLDIER_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        TI_TEMPLE: {
            nameKey: "HEROES_NPC_TI_TEMPLE",
            location: "field1.temple",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "TI_TEMPLE", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_TI_TEMPLE_XML_TALK_TI_TEMPLE_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_TI_TEMPLE_XML_TALK_TI_TEMPLE_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TI_TEMPLE_XML_TALK_TI_TEMPLE_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_TEMPLE_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_TEMPLE_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_TEMPLE_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "TI_TEMPLE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TI_TEMPLE_XML_TALK_TI_TEMPLE_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_TEMPLE_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_TEMPLE_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_TEMPLE_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        ALELE: {
            nameKey: "HEROES_NPC_ALELE",
            location: "morvan.chief",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "ALELE", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ALELE_XML_TALK_ALELE_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "ALELE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ALELE_XML_TALK_ALELE_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "ALELE", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ALELE_XML_TALK_ALELE_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        GERENS1: {
            nameKey: "HEROES_NPC_GERENS1",
            location: "t01_adv_guild",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "GERENS1", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_53", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "GERENS1", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_TALK_GERENS1_53", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        PRODUCT_METAL_WEAPON: {
            nameKey: "HEROES_NPC_PRODUCT_METAL_WEAPON",
            location: "metalweapon",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "PRODUCT_METAL_WEAPON", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_TALK_PRODUCT_METAL_WEAPON_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_5_BTN", "metal_weapon_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_1_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                metal_weapon_craft: {
                    script: [
                        ["change_npc", "PRODUCT_METAL_WEAPON", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_TALK_PRODUCT_METAL_WEAPON_8", ""],
                        ["exe_console", "open_manufacture_dialog metal_weapon", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_5_BTN", "metal_weapon_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_1_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                dc_craft: {
                    script: [
                        ["change_npc", "PRODUCT_METAL_WEAPON", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_TALK_PRODUCT_METAL_WEAPON_5", ""],
                        ["exe_console", "decompose_item", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_5_BTN", "metal_weapon_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_1_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                dc_avatar_craft: {
                    script: [
                        ["change_npc", "PRODUCT_METAL_WEAPON", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_TALK_PRODUCT_METAL_WEAPON_16", ""],
                        ["exe_console", "decompose_avatar", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_5_BTN", "metal_weapon_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_1_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                spirit_craft: {
                    script: [
                        ["change_npc", "PRODUCT_METAL_WEAPON", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_TALK_PRODUCT_METAL_WEAPON_6", ""],
                        ["exe_console", "open_manufacture_dialog spirit_stone", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_5_BTN", "metal_weapon_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_1_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_METALWEAPON_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        MARREC: {
            nameKey: "HEROES_NPC_MARREC",
            location: "t01_adv_guild",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "MARREC", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_52", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_28", ""],
                                ["open_shop", "MARREC_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                regreeting: {
                    script: [
                        ["change_npc", "MARREC", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_4", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_28", ""],
                                ["open_shop", "MARREC_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "MARREC", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_11", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_MARREC_XML_TALK_MARREC_28", ""],
                                ["open_shop", "MARREC_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
            },
        },
        AIDAN: {
            nameKey: "HEROES_NPC_AIDAN",
            location: "t01_adv_guild",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "AIDAN", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_TELEPATHY_2", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_TELEPATHY_3", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_68", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "AIDAN", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_TELEPATHY_2", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_TELEPATHY_3", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_TALK_AIDAN_68", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        DWYN: {
            nameKey: "HEROES_NPC_DWYN",
            location: "t01_adv_guild",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "DWYN", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_34", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "DWYN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_39", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "DWYN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DWYN_XML_TALK_DWYN_38", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        CEARA: {
            nameKey: "HEROES_NPC_CEARA",
            location: "t01_adv_guild",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "CEARA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_45", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_XML_9_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_XML_5_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_XML_6_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_XML_7_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_6", ""],
                                ["open", "skill", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                regreeting: {
                    script: [
                        ["change_npc", "CEARA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_45", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_XML_9_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_XML_5_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_XML_6_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_XML_7_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_6", ""],
                                ["open", "skill", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "CEARA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_51", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_XML_9_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_XML_5_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_XML_6_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_XML_7_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_CEARA_XML_TALK_CEARA_6", ""],
                                ["open", "skill", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
            },
        },
        BEAUTYCAT: {
            nameKey: "HEROES_NPC_BEAUTYCAT",
            location: "t01_beautycat",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BEAUTYCAT", ""],
                        ["change_npc", "BEAUTYCAT", "SMILE"],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_TALK_BEAUTYCAT_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_22_BTN", "beautyshop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_3_BTN", "dye_beautycat"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                beautyshop: {
                    script: [
                        ["change_npc", "BEAUTYCAT", ""],
                        ["exe_console", "cc_enter_dressroom_messagebox", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_TALK_BEAUTYCAT_85", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_22_BTN", "beautyshop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_3_BTN", "dye_beautycat"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                dye_beautycat: {
                    script: [
                        ["change_npc", "BEAUTYCAT", ""],
                        ["open", "dye", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_TALK_BEAUTYCAT_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_22_BTN", "beautyshop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_3_BTN", "dye_beautycat"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        FERGHUS: {
            nameKey: "HEROES_NPC_FERGHUS",
            location: "t01_bs",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "FERGHUS", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_4", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_1_BTN", "trade_ferghus"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_8_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_34_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_2_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_5", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_6_BTN", "product_ferghus"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_7_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_2_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                            buttons: {
                                "1": {
                                    script: [
                                        ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_7_BTN_1", ""],
                                        ["open", "enhance", ""],
                                        ["clear_button", "", ""],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                        ["finish_talk", "", ""],
                                    ],
                                },
                            },
                        },
                        "2": {
                            script: [
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "regreeting_server_command_1",
                        },
                    },
                },
                trade_ferghus: {
                    script: [
                        ["change_npc", "FERGHUS", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_7", ""],
                        ["open_shop", "FERGHUS_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                product_ferghus: {
                    script: [
                        ["change_npc", "FERGHUS", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_21", ""],
                        ["open_craft", "FERGHUS_CRAFT", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "FERGHUS", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_15", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_1_BTN", "trade_ferghus"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_8_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_34_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_2_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_5", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_6_BTN", "product_ferghus"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_7_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_2_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                            buttons: {
                                "1": {
                                    script: [
                                        ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_7_BTN_1", ""],
                                        ["open", "enhance", ""],
                                        ["clear_button", "", ""],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                        ["finish_talk", "", ""],
                                    ],
                                },
                            },
                        },
                        "2": {
                            script: [
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "regreeting_server_command_1",
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "FERGHUS", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_18", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_1_BTN", "trade_ferghus"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_8_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_34_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_2_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_5", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_6_BTN", "product_ferghus"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_7_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_2_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                            buttons: {
                                "1": {
                                    script: [
                                        ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_7_BTN_1", ""],
                                        ["open", "enhance", ""],
                                        ["clear_button", "", ""],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                        ["finish_talk", "", ""],
                                    ],
                                },
                            },
                        },
                        "2": {
                            script: [
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "regreeting_server_command_1",
                        },
                    },
                },
            },
            serverCommands: {
                regreeting_server_command_2: {
                    script: [
                        ["do_repair_successful", "", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_1_BTN_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_1_BTN", "trade_ferghus"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_8_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_34_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_2_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_5", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_6_BTN", "product_ferghus"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_7_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_2_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                            buttons: {
                                "1": {
                                    script: [
                                        ["talk", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_7_BTN_1", ""],
                                        ["open", "enhance", ""],
                                        ["clear_button", "", ""],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                        ["finish_talk", "", ""],
                                    ],
                                },
                            },
                        },
                        "2": {
                            script: [
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "regreeting_server_command_1",
                        },
                    },
                },
                regreeting_server_command_1: {
                    script: [
                        ["talk_repair", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_ASK_REPAIR_2", "0"],
                        ["set_repair_mode", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_36_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_2_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "regreeting_server_command_2",
                        },
                    },
                },
            },
        },
        ANNEST: {
            nameKey: "HEROES_NPC_ANNEST",
            location: "t01_bs",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "ANNEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_TALK_ANNEST_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_4_BTN", "Event_daily_dungeon_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "ANNEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_TALK_ANNEST_34", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_4_BTN", "Event_daily_dungeon_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                Event_daily_dungeon_shop: {
                    script: [
                        ["change_npc", "ANNEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_TALK_ANNEST_33", ""],
                        ["open_shop", "EVENT_DAILY_DUNGEON_2018_KOKR_Shop", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "ANNEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_TALK_ANNEST_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_4_BTN", "Event_daily_dungeon_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        PRODUCT_ARMOR: {
            nameKey: "HEROES_NPC_PRODUCT_ARMOR",
            location: "armor",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "PRODUCT_ARMOR", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_TALK_PRODUCT_ARMOR_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_5_BTN", "armor_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_1_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                armor_craft: {
                    script: [
                        ["change_npc", "PRODUCT_ARMOR", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_TALK_PRODUCT_ARMOR_8", ""],
                        ["exe_console", "open_manufacture_dialog armor", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_5_BTN", "armor_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_1_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                dc_craft: {
                    script: [
                        ["change_npc", "PRODUCT_ARMOR", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_TALK_PRODUCT_ARMOR_5", ""],
                        ["exe_console", "decompose_item", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_5_BTN", "armor_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_1_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                dc_avatar_craft: {
                    script: [
                        ["change_npc", "PRODUCT_ARMOR", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_TALK_PRODUCT_ARMOR_16", ""],
                        ["exe_console", "decompose_avatar", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_5_BTN", "armor_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_1_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                spirit_craft: {
                    script: [
                        ["change_npc", "PRODUCT_ARMOR", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_TALK_PRODUCT_ARMOR_6", ""],
                        ["exe_console", "open_manufacture_dialog spirit_stone", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_5_BTN", "armor_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_1_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_ARMOR_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        AILIE: {
            nameKey: "HEROES_NPC_AILIE",
            location: "t01_store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "AILIE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_2_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_8_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_22", ""],
                                ["open_shop", "AILIE_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_7", ""],
                                ["open_craft", "AILIE_CRAFT", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "2": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_53", ""],
                                ["open", "bracelet", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                regreeting: {
                    script: [
                        ["change_npc", "AILIE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_35", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_2_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_8_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_22", ""],
                                ["open_shop", "AILIE_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_7", ""],
                                ["open_craft", "AILIE_CRAFT", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "2": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_53", ""],
                                ["open", "bracelet", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "AILIE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_17", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_2_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_8_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_22", ""],
                                ["open_shop", "AILIE_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_7", ""],
                                ["open_craft", "AILIE_CRAFT", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "2": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_53", ""],
                                ["open", "bracelet", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                trade_bracelet_ailie: {
                    script: [
                        ["change_npc", "AILIE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_51", ""],
                        ["open_shop", "AILIE_BRACELET_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                bracelet_ailie: {
                    script: [
                        ["change_npc", "AILIE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_AILIE_XML_TALK_AILIE_53", ""],
                        ["open", "bracelet", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        FENELLA: {
            nameKey: "HEROES_NPC_FENELLA",
            location: "t01_store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "FENELLA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FENELLA_XML_TALK_FENELLA_12", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FENELLA_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FENELLA_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FENELLA_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "FENELLA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FENELLA_XML_TALK_FENELLA_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FENELLA_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FENELLA_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FENELLA_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "FENELLA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FENELLA_XML_TALK_FENELLA_4", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FENELLA_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FENELLA_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FENELLA_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        CLODAGH: {
            nameKey: "HEROES_NPC_CLODAGH",
            location: "t01_store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "CLODAGH", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_TALK_CLODAGH_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_4_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_5_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_11_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_7_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_8_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_9_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["open_shop", "CLODAGH_SHOP", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["open_craft", "CLODAGH_CRAFT", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_10", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "2": {
                            script: [
                                ["open", "dye", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_16", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                regreeting: {
                    script: [
                        ["change_npc", "CLODAGH", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_TALK_CLODAGH_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_4_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_5_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_11_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_7_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_8_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_9_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["open_shop", "CLODAGH_SHOP", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_3", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["open_craft", "CLODAGH_CRAFT", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_10", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "2": {
                            script: [
                                ["open", "dye", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_16", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "CLODAGH", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_TALK_CLODAGH_64", ""],
                        ["talk", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_4_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_5_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_11_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_7_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_8_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_9_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["open_shop", "CLODAGH_SHOP", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["open_craft", "CLODAGH_CRAFT", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_10", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "2": {
                            script: [
                                ["open", "dye", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_CLODAGH_XML_16", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
            },
        },
        RIEL: {
            nameKey: "HEROES_NPC_RIEL",
            location: "t01_store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "RIEL", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RIEL_XML_TALK_RIEL_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RIEL_XML_TALK_RIEL_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RIEL_XML_TALK_RIEL_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RIEL_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RIEL_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RIEL_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "RIEL", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RIEL_XML_TALK_RIEL_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RIEL_XML_TALK_RIEL_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RIEL_XML_TALK_RIEL_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RIEL_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RIEL_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RIEL_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BRYN: {
            nameKey: "HEROES_NPC_BRYN",
            location: "t01_magic",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BRYN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_51", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "BRYN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_51", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_bryn: {
                    script: [
                        ["change_npc", "BRYN", ""],
                        ["open_shop", "BRYN_SHOP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_58", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                product_bryn: {
                    script: [
                        ["change_npc", "BRYN", ""],
                        ["open_craft", "BRYN_CRAFT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_45", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                enchant: {
                    script: [
                        ["change_npc", "BRYN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_59", ""],
                        ["open", "enchant", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "BRYN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_23", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        NEVEREZ: {
            nameKey: "HEROES_NPC_NEVEREZ",
            location: "t01_magic",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "NEVEREZ", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_TALK_NEVEREZ_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_TALK_NEVEREZ_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_TALK_NEVEREZ_20", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "NEVEREZ", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_TALK_NEVEREZ_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_TALK_NEVEREZ_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_TALK_NEVEREZ_20", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        MEER_HUMAN: {
            nameKey: "HEROES_NPC_MEER_HUMAN",
            location: "t01_magic",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "MEER_HUMAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEER_HUMAN_XML_TALK_MEER_HUMAN_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEER_HUMAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEER_HUMAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEER_HUMAN_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "MEER_HUMAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEER_HUMAN_XML_TALK_MEER_HUMAN_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEER_HUMAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEER_HUMAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEER_HUMAN_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        PRODUCT_WORKMANSHIP: {
            nameKey: "HEROES_NPC_PRODUCT_WORKMANSHIP",
            location: "workmanship",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "PRODUCT_WORKMANSHIP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_TALK_PRODUCT_WORKMANSHIP_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_1_BTN", "workmanship_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_5_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                workmanship_craft: {
                    script: [
                        ["change_npc", "PRODUCT_WORKMANSHIP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_TALK_PRODUCT_WORKMANSHIP_8", ""],
                        ["exe_console", "open_manufacture_dialog workmanship", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_1_BTN", "workmanship_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_5_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                dc_avatar_craft: {
                    script: [
                        ["change_npc", "PRODUCT_WORKMANSHIP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_TALK_PRODUCT_WORKMANSHIP_15", ""],
                        ["exe_console", "decompose_avatar", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_1_BTN", "workmanship_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_5_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                spirit_craft: {
                    script: [
                        ["change_npc", "PRODUCT_WORKMANSHIP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_TALK_PRODUCT_WORKMANSHIP_6", ""],
                        ["exe_console", "open_manufacture_dialog spirit_stone", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_1_BTN", "workmanship_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_5_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                dc_craft: {
                    script: [
                        ["change_npc", "PRODUCT_WORKMANSHIP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_TALK_PRODUCT_WORKMANSHIP_5", ""],
                        ["exe_console", "decompose_item", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_1_BTN", "workmanship_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_5_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_WORKMANSHIP_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        KIRSTIE: {
            nameKey: "HEROES_NPC_KIRSTIE",
            location: "t01_adv_store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "KIRSTIE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_TALK_KIRSTIE_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_TALK_KIRSTIE_27", ""],
                                ["open_shop", "KIRSTIE_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_TALK_KIRSTIE_24", ""],
                                ["open_craft", "KIRSTIE_CRAFT", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                regreeting: {
                    script: [
                        ["change_npc", "KIRSTIE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_TALK_KIRSTIE_12", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_TALK_KIRSTIE_27", ""],
                                ["open_shop", "KIRSTIE_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_TALK_KIRSTIE_25", ""],
                                ["open_craft", "KIRSTIE_CRAFT", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "KIRSTIE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_TALK_KIRSTIE_49", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_TALK_KIRSTIE_27", ""],
                                ["open_shop", "KIRSTIE_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_TALK_KIRSTIE_24", ""],
                                ["open_craft", "KIRSTIE_CRAFT", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
            },
        },
        DIANANN: {
            nameKey: "HEROES_NPC_DIANANN",
            location: "rochest.magic",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "DIANANN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_TALK_DIANANN_18", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_10_BTN", "dianann_skill_enhance"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_23_BTN", "dianann_ItemChange"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_15_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_9_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                dianann_skill_enhance: {
                    script: [
                        ["change_npc", "DIANANN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_TALK_DIANANN_31", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_10_BTN", "skillenhance"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_13_BTN", "skillenhance_repair"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_9_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                skillenhance: {
                    script: [
                        ["change_npc", "DIANANN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_21", ""],
                        ["open", "skill_enhance", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_10_BTN", "skillenhance"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_13_BTN", "skillenhance_repair"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_9_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                skillenhance_repair: {
                    script: [
                        ["change_npc", "DIANANN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_22", ""],
                        ["open", "skill_enhance_repair", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_10_BTN", "skillenhance"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_13_BTN", "skillenhance_repair"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_9_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "DIANANN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_TALK_DIANANN_17", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_10_BTN", "dianann_skill_enhance"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_23_BTN", "dianann_ItemChange"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_15_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_9_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                dianann_ItemChange: {
                    script: [
                        ["change_npc", "DIANANN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_TALK_DIANANN_39", ""],
                        ["open", "equipment_item_change", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "DIANANN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_TALK_DIANANN_30", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_10_BTN", "dianann_skill_enhance"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_23_BTN", "dianann_ItemChange"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_15_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_9_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BEGGAR: {
            nameKey: "HEROES_NPC_BEGGAR",
            location: "rochest.beggar",
            commands: {
                smalltalk: {
                    script: [
                        ["change_npc", "BEGGAR", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_TALK_BEGGAR_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                greeting: {
                    script: [
                        ["change_npc", "BEGGAR", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_TALK_BEGGAR_14", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "BEGGAR", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_TALK_BEGGAR_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        SOLDIER_PORT: {
            nameKey: "HEROES_NPC_SOLDIER_PORT",
            location: "rochest.port",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "SOLDIER_PORT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SOLDIER_PORT_XML_TALK_SOLDIER_PORT_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "SOLDIER_PORT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SOLDIER_PORT_XML_TALK_SOLDIER_PORT_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_PORT_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_PORT_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_PORT_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        ARTHYEN: {
            nameKey: "HEROES_NPC_ARTHYEN",
            location: "rochest.store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "ARTHYEN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ARTHYEN_TALK_ARTHYEN_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ARTHYEN_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ARTHYEN_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ARTHYEN_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ARTHYEN_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_ARTHYEN_XML_TALK_ARTHYEN_11", ""],
                                ["open_shop", "ARTHYEN_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "ARTHYEN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ARTHYEN_XML_TALK_ARTHYEN_54", ""],
                        ["talk", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ARTHYEN_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ARTHYEN_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ARTHYEN_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ARTHYEN_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_ARTHYEN_XML_TALK_ARTHYEN_11", ""],
                                ["open_shop", "ARTHYEN_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                regreeting: {
                    script: [
                        ["change_npc", "ARTHYEN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ARTHYEN_XML_TALK_ARTHYEN_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ARTHYEN_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ARTHYEN_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ARTHYEN_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ARTHYEN_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_ARTHYEN_XML_TALK_ARTHYEN_11", ""],
                                ["open_shop", "ARTHYEN_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
            },
        },
        GILLESPIE: {
            nameKey: "HEROES_NPC_GILLESPIE",
            location: "rochest.church",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "GILLESPIE", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_GILLESPIE_XML_TALK_GILLESPIE_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_GILLESPIE_XML_TALK_GILLESPIE_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GILLESPIE_XML_TALK_GILLESPIE_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GILLESPIE_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GILLESPIE_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GILLESPIE_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "GILLESPIE", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_GILLESPIE_XML_TALK_GILLESPIE_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_GILLESPIE_XML_TALK_GILLESPIE_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GILLESPIE_XML_TALK_GILLESPIE_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GILLESPIE_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GILLESPIE_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GILLESPIE_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        MUSICIAN: {
            nameKey: "HEROES_NPC_MUSICIAN",
            location: "rochest.musician",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "MUSICIAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_TALK_MUSICIAN_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_4_BTN", "play_music"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                play_music: {
                    script: [
                        ["change_npc", "MUSICIAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_TALK_MUSICIAN_11", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_5_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_6_BTN", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_5_BTN_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_7_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_8_BTN", ""],
                            ],
                            buttons: {
                                "0": {
                                    script: [
                                        ["talk", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_7_BTN_1", ""],
                                        ["has_server_command", "", ""],
                                    ],
                                    serverCommand: "play_music_server_command_1",
                                },
                                "1": {
                                    script: [
                                        ["talk", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_8_BTN_1", ""],
                                        ["has_server_command", "", ""],
                                    ],
                                    serverCommand: "play_music_server_command_3",
                                },
                            },
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_6_BTN_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_4_BTN", "play_music"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "MUSICIAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_TALK_MUSICIAN_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_4_BTN", "play_music"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                play_music_server_command_2: {
                    script: [
                        ["talk", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_7_BTN_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                play_music_server_command_1: {
                    script: [
                        ["take_item_successful", "gold", "100"],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_7_BTN_2", ""],
                        ["exe_console", "force_start_touch trigger_play_pipesound2", ""],
                        ["has_server_command", "", ""],
                    ],
                    serverCommand: "play_music_server_command_2",
                },
                play_music_server_command_4: {
                    script: [
                        ["talk", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_8_BTN_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                play_music_server_command_3: {
                    script: [
                        ["take_item_successful", "gold", "100"],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MUSICIAN_XML_7_BTN_2", ""],
                        ["exe_console", "force_start_touch trigger_play_pipesound1", ""],
                        ["has_server_command", "", ""],
                    ],
                    serverCommand: "play_music_server_command_4",
                },
            },
        },
        FOUNTAIN: {
            nameKey: "HEROES_NPC_FOUNTAIN",
            location: "rochest.fountain",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "FOUNTAIN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_TALK_FOUNTAIN_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_2_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "FOUNTAIN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_TALK_FOUNTAIN_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_2_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        Soldier_deathmatch: {
            nameKey: "HEROES_NPC_Soldier_deathmatch",
            location: "rochest.deathmatch",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "Soldier_deathmatch", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_TALK_SOLDIER_DEATHMATCH_23", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_12_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_13_BTN", "trade_armor"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_armor: {
                    script: [
                        ["change_npc", "Soldier_deathmatch", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_6", ""],
                        ["open_craft", "soldier_deathmatch_armor_CRAFT", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "Soldier_deathmatch", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_TALK_SOLDIER_DEATHMATCH_33", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_12_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_13_BTN", "trade_armor"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_DEATHMATCH_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        NIEVE: {
            nameKey: "HEROES_NPC_NIEVE",
            location: "rochest.knight",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "NIEVE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_NIEVE_TALK_NIEVE_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_4_BTN", "product_nieve"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_6_BTN", "trade_nieve"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_2_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                product_nieve: {
                    script: [
                        ["change_npc", "NIEVE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_TALK_NIEVE_15", ""],
                        ["open_craft", "NIEVE_CRAFT", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_nieve: {
                    script: [
                        ["change_npc", "NIEVE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_TALK_NIEVE_11", ""],
                        ["open_shop", "NIEVE_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "NIEVE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_NIEVE_TALK_NIEVE_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_4_BTN", "product_nieve"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_6_BTN", "trade_nieve"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_2_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                social_product: {
                    script: [
                        ["change_npc", "NIEVE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_TALK_NIEVE_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_5_BTN", "study_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_7_BTN", "study_dc"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_8_BTN", "study_spirit"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "NIEVE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_TALK_NIEVE_55", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_4_BTN", "product_nieve"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_6_BTN", "trade_nieve"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_2_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_NIEVE_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                study_spirit: {
                    script: [
                        ["change_npc", "NIEVE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_TALK_NIEVE_44", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_NIEVE_XML_TALK_NIEVE_51", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        RUDEREK_ROCHEST: {
            nameKey: "HEROES_NPC_RUDEREK_ROCHEST",
            location: "rochest.knight",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "RUDEREK_ROCHEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_22", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "RUDEREK_ROCHEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_22", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "RUDEREK_ROCHEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_XML_TALK_RUDEREK_ROCHEST_22", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_ROCHEST_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        DWYN_ROCHEST: {
            nameKey: "HEROES_NPC_DWYN_ROCHEST",
            location: "rochest.knight",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "DWYN_ROCHEST", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "DWYN_ROCHEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_14", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "DWYN_ROCHEST", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_XML_TALK_DWYN_ROCHEST_13", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DWYN_ROCHEST_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BARAX: {
            nameKey: "HEROES_NPC_BARAX",
            location: "rochest.knight",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BARAX", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BARAX_XML_TALK_BARAX_24", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_5_BTN", "product_barax"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_2_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_BARAX_XML_1_BTN_2", ""],
                                ["open_shop", "BARAX_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                regreeting: {
                    script: [
                        ["change_npc", "BARAX", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BARAX_XML_TALK_BARAX_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_5_BTN", "product_barax"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_2_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_BARAX_XML_1_BTN_2", ""],
                                ["open_shop", "BARAX_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                product_barax: {
                    script: [
                        ["change_npc", "BARAX", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BARAX_XML_TALK_BARAX_41", ""],
                        ["open_craft", "BARAX_CRAFT", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                social_product: {
                    script: [
                        ["change_npc", "BARAX", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BARAX_XML_TALK_BARAX_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_6_BTN", "study_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_8_BTN", "study_dc"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_3_BTN", "study_spirit"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_10_BTN", "trade_barax"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "BARAX", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BARAX_XML_TALK_BARAX_76", ""],
                        ["talk", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_1_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_5_BTN", "product_barax"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_2_BTN", "social_product"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_BARAX_XML_1_BTN_2", ""],
                                ["open_shop", "BARAX_SHOP", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                trade_barax: {
                    script: [
                        ["change_npc", "BARAX", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BARAX_XML_TALK_BARAX_15", ""],
                        ["open_shop", "BARAX_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        SUSPICIOUSCAT: {
            nameKey: "HEROES_NPC_SUSPICIOUSCAT",
            location: "rochest.dormitory",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "SUSPICIOUSCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_12_BTN", "goldrandomboxevent_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_13_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                goldrandomboxevent_shop: {
                    script: [
                        ["change_npc", "SUSPICIOUSCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_29", ""],
                        ["open_shop", "GOLDRANDOMBOXEVENT_Shop", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_12_BTN", "goldrandomboxevent_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_13_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "SUSPICIOUSCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_22", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_12_BTN", "goldrandomboxevent_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_13_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "SUSPICIOUSCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_19", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_12_BTN", "goldrandomboxevent_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_ROCHEST_XML_TALK_SUSPICIOUSCAT_13_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        FLOVIAN: {
            nameKey: "HEROES_NPC_FLOVIAN",
            location: "t01_burn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "FLOVIAN", ""],
                        ["burn_jackpot_enable", "FLOVIAN", "fire"],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_TALK_FLOVIAN_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_2_BTN", "burn"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_3_BTN", "giftitem"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_4_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_5_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_6_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                burn: {
                    script: [
                        ["change_npc", "FLOVIAN", ""],
                        ["burn_jackpot_enable", "FLOVIAN", "fire"],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_TALK_FLOVIAN_19", ""],
                        ["open", "burn", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_2_BTN", "burn"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_6_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                giftitem: {
                    script: [
                        ["change_npc", "FLOVIAN", ""],
                        ["burn_jackpot_enable", "FLOVIAN", "fire"],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_TALK_FLOVIAN_43", ""],
                        ["has_server_command", "last", ""],
                    ],
                    serverCommand: "giftitem_server_command_1",
                },
                smalltalk: {
                    script: [
                        ["change_npc", "FLOVIAN", ""],
                        ["burn_jackpot_enable", "FLOVIAN", "fire"],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_TALK_FLOVIAN_29", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_2_BTN", "burn"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_3_BTN", "giftitem"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_4_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_5_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_6_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                giftitem_server_command_1: {
                    script: [
                        ["notice_title_successful", "420491", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_2_BTN", "burn"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_3_BTN", "giftitem"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_4_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_5_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_6_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BERBHE_SQUAD: {
            nameKey: "HEROES_NPC_BERBHE_SQUAD",
            location: "berbe.squad",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BERBHE_SQUAD", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_TALK_BERBHE_SQUAD_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_1_BTN", "quest_suicide_squad"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_2_BTN", "trade_suicide_squad"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                quest_suicide_squad: {
                    script: [
                        ["change_npc", "BERBHE_SQUAD", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_TALK_BERBHE_SQUAD_9", ""],
                        ["exe_console", "select_squad_quest_set", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_1_BTN", "quest_suicide_squad"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_2_BTN", "trade_suicide_squad"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_suicide_squad: {
                    script: [
                        ["change_npc", "BERBHE_SQUAD", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_TALK_BERBHE_SQUAD_10", ""],
                        ["open_shop", "SUICIDESQUAD_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_1_BTN", "quest_suicide_squad"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_2_BTN", "trade_suicide_squad"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "BERBHE_SQUAD", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_TALK_BERBHE_SQUAD_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_1_BTN", "quest_suicide_squad"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_2_BTN", "trade_suicide_squad"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBHE_SQUAD_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        ETHNILL: {
            nameKey: "HEROES_NPC_ETHNILL",
            location: "t01_inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "ETHNILL", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_25", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_6_BTN", "weeklyraid_tutorial"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_4_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "ETHNILL", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_40", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_6_BTN", "weeklyraid_tutorial"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_4_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                weeklyraid_tutorial: {
                    script: [
                        ["change_npc", "ETHNILL", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_33", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_34_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_36_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_38_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_27_BTN", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["change_npc", "ETHNILL", ""],
                                ["set_bg", "tip_weeklyraid_02.jpg", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_35", ""],
                                ["clear_bg", "", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_6_BTN", "weeklyraid_tutorial"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_4_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "2": {
                            script: [
                                ["change_npc", "ETHNILL", ""],
                                ["set_bg", "tip_weeklyraid_03.jpg", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_39", ""],
                                ["clear_bg", "", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_6_BTN", "weeklyraid_tutorial"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_4_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "ETHNILL", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_TALK_ETHNILL_31", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_6_BTN", "weeklyraid_tutorial"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_4_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        PRODUCT_SEWING: {
            nameKey: "HEROES_NPC_PRODUCT_SEWING",
            location: "sewing",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "PRODUCT_SEWING", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_TALK_PRODUCT_SEWING_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_1_BTN", "sewing_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_5_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                sewing_craft: {
                    script: [
                        ["change_npc", "PRODUCT_SEWING", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_TALK_PRODUCT_SEWING_8", ""],
                        ["exe_console", "open_manufacture_dialog sewing", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_1_BTN", "sewing_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_5_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                dc_craft: {
                    script: [
                        ["change_npc", "PRODUCT_SEWING", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_TALK_PRODUCT_SEWING_5", ""],
                        ["exe_console", "decompose_item", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_1_BTN", "sewing_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_5_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                dc_avatar_craft: {
                    script: [
                        ["change_npc", "PRODUCT_SEWING", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_TALK_PRODUCT_SEWING_15", ""],
                        ["exe_console", "decompose_avatar", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_1_BTN", "sewing_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_5_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                spirit_craft: {
                    script: [
                        ["change_npc", "PRODUCT_SEWING", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_TALK_PRODUCT_SEWING_6", ""],
                        ["exe_console", "open_manufacture_dialog spirit_stone", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_1_BTN", "sewing_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_2_BTN", "dc_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_5_BTN", "dc_avatar_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_3_BTN", "spirit_craft"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PRODUCT_SEWING_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        SOLDIER_ROCHEST: {
            nameKey: "HEROES_NPC_SOLDIER_ROCHEST",
            location: "rochest.castle",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "SOLDIER_ROCHEST", ""],
                        ["exe_console", "force_start_touch break", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_TALK_SOLDIER_ROCHEST_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "SOLDIER_ROCHEST", ""],
                        ["exe_console", "force_start_touch break", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_TALK_SOLDIER_ROCHEST_12", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        DOLORES: {
            nameKey: "HEROES_NPC_DOLORES",
            location: "rochest.dormitory",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "DOLORES", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DOLORES_TALK_DOLORES_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DOLORES_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DOLORES_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DOLORES_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "DOLORES", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DOLORES_XML_TALK_DOLORES_4", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DOLORES_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DOLORES_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DOLORES_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "DOLORES", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_DOLORES_XML_TALK_DOLORES_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DOLORES_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DOLORES_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_DOLORES_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BLAWIN: {
            nameKey: "HEROES_NPC_BLAWIN",
            location: "rochest.dormitory",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BLAWIN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BLAWIN_XML_TALK_BLAWIN_57", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_BLAWIN_XML_TALK_BLAWIN_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_BLAWIN_XML_TALK_BLAWIN_TELEPATHY_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BLAWIN_XML_1_BTN", "trade_blawin"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BLAWIN_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BLAWIN_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BLAWIN_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "BLAWIN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BLAWIN_XML_TALK_BLAWIN_57", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_BLAWIN_XML_TALK_BLAWIN_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_BLAWIN_XML_TALK_BLAWIN_TELEPATHY_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BLAWIN_XML_1_BTN", "trade_blawin"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BLAWIN_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BLAWIN_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BLAWIN_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        PARROT: {
            nameKey: "HEROES_NPC_PARROT",
            location: "morvan.stampshop",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "PARROT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_6_BTN", "trade_minishop_gold"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_2_BTN", "repair_parrot"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_17_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_minishop_gold: {
                    script: [
                        ["change_npc", "PARROT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_13", ""],
                        ["open_shop", "MINISHOP_GOLD_Shop", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_6_BTN", "trade_minishop_gold"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_17_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                repair_parrot: {
                    script: [
                        ["change_npc", "PARROT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_14", ""],
                        ["open", "inventory", ""],
                        ["has_server_command", "", ""],
                    ],
                    serverCommand: "ask_repair",
                },
                regreeting: {
                    script: [
                        ["change_npc", "PARROT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_6_BTN", "trade_minishop_gold"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_2_BTN", "repair_parrot"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_17_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "PARROT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_6_BTN", "trade_minishop_gold"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_2_BTN", "repair_parrot"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_17_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                do_repair: {
                    script: [
                        ["do_repair_successful", "", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_16", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_6_BTN", "trade_minishop_gold"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_2_BTN", "repair_parrot"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_17_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                ask_repair: {
                    script: [
                        ["talk_repair", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_ASK_REPAIR_1", "{price}"],
                        ["set_repair_mode", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_15_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_PARROT_XML_TALK_PARROT_17_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "do_repair",
                        },
                    },
                },
            },
        },
        TRISTAN: {
            nameKey: "HEROES_NPC_TRISTAN",
            location: "morvan.guild",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "TRISTAN", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_TALK_TRISTAN_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "TRISTAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_TALK_TRISTAN_4", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "TRISTAN", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_TALK_TRISTAN_14", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TRISTAN_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        AHIR: {
            nameKey: "HEROES_NPC_AHIR",
            location: "morvan.guild",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "AHIR", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_AHIR_XML_TALK_AHIR_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AHIR_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AHIR_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AHIR_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "AHIR", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_AHIR_XML_TALK_AHIR_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AHIR_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AHIR_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AHIR_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "AHIR", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_AHIR_XML_TALK_AHIR_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AHIR_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AHIR_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_AHIR_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        ESYLLT: {
            nameKey: "HEROES_NPC_ESYLLT",
            location: "morvan.guild",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "ESYLLT", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ESYLLT_XML_TALK_ESYLLT_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ESYLLT_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ESYLLT_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ESYLLT_XML_4_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "ESYLLT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ESYLLT_XML_TALK_ESYLLT_4", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ESYLLT_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ESYLLT_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ESYLLT_XML_4_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        SOLEHR: {
            nameKey: "HEROES_NPC_SOLEHR",
            location: "morvan.guild",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "SOLEHR", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_TALK_SOLEHR_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "SOLEHR", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_TALK_SOLEHR_4", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "SOLEHR", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_TALK_SOLEHR_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SOLEHR_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        TUREN: {
            nameKey: "HEROES_NPC_TUREN",
            location: "morvan.bs",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "TUREN", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TUREN_XML_TALK_TUREN_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_4_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_8_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["open_shop", "TUREN_SHOP", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_TUREN_XML_7", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_3_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "greeting_server_command_1",
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "TUREN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TUREN_XML_TALK_TUREN_4", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_4_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_8_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["open_shop", "TUREN_SHOP", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_TUREN_XML_7", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_3_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "greeting_server_command_1",
                        },
                    },
                },
                regreeting: {
                    script: [
                        ["change_npc", "TUREN", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TUREN_XML_TALK_TUREN_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_4_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_8_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["open_shop", "TUREN_SHOP", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_TUREN_XML_7", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_3_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "greeting_server_command_1",
                        },
                    },
                },
            },
            serverCommands: {
                greeting_server_command_3: {
                    script: [
                        ["talk_repair", "HEROES_STORYLINE_DEFAULT_TUREN_XML_ASK_REPAIR_1", "0"],
                        ["set_repair_mode", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_9_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_12_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "greeting_server_command_2",
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_TUREN_XML_13", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_15_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_3_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                            buttons: {
                                "0": {
                                    script: [
                                        ["talk", "HEROES_STORYLINE_DEFAULT_TUREN_XML_16", ""],
                                        ["exe_console", "max_durability_repair", ""],
                                        ["clear_button", "", ""],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                        ["finish_talk", "", ""],
                                    ],
                                },
                            },
                        },
                    },
                },
                greeting_server_command_2: {
                    script: [
                        ["do_repair_successful", "", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_TUREN_XML_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_4_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_8_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["open_shop", "TUREN_SHOP", ""],
                                ["talk", "HEROES_STORYLINE_DEFAULT_TUREN_XML_7", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_3_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                        "1": {
                            script: [
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "greeting_server_command_3",
                        },
                    },
                },
                greeting_server_command_1: {
                    script: [
                        ["talk_repair", "HEROES_STORYLINE_DEFAULT_TUREN_XML_ASK_REPAIR_1", "0"],
                        ["set_repair_mode", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_9_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_12_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "greeting_server_command_2",
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_TUREN_XML_13", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_15_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TUREN_XML_3_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                            buttons: {
                                "0": {
                                    script: [
                                        ["talk", "HEROES_STORYLINE_DEFAULT_TUREN_XML_16", ""],
                                        ["exe_console", "max_durability_repair", ""],
                                        ["clear_button", "", ""],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                        ["finish_talk", "", ""],
                                    ],
                                },
                            },
                        },
                    },
                },
            },
        },
        SHALOTTE: {
            nameKey: "HEROES_NPC_SHALOTTE",
            location: "morvan.bs",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "SHALOTTE", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_TALK_SHALOTTE_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "SHALOTTE", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_TALK_SHALOTTE_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "SHALOTTE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_TALK_SHALOTTE_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_SHALOTTE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BITHEK: {
            nameKey: "HEROES_NPC_BITHEK",
            location: "morvan.spirit",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BITHEK", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_TALK_BITHEK_13", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_1_BTN", "spiritinjection"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_4_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                spiritinjection: {
                    script: [
                        ["change_npc", "BITHEK", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_TALK_BITHEK_12", ""],
                        ["open", "spirit_injection_V2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "BITHEK", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_TALK_BITHEK_19", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_1_BTN", "spiritinjection"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_4_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "BITHEK", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_TALK_BITHEK_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_1_BTN", "spiritinjection"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_4_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        LAURA: {
            nameKey: "HEROES_NPC_LAURA",
            location: "morvan.girl",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "LAURA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_LAURA_XML_TALK_LAURA_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LAURA_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LAURA_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LAURA_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "LAURA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_LAURA_XML_TALK_LAURA_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LAURA_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LAURA_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LAURA_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BEAUTYCAT_MORVAN: {
            nameKey: "HEROES_NPC_BEAUTYCAT_MORVAN",
            location: "morvan.beauty",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BEAUTYCAT_MORVAN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_MORVAN_XML_TALK_BEAUTYCAT_MORVAN_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_MORVAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_MORVAN_XML_15_BTN", "beautyshop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_MORVAN_XML_3_BTN", "dye_beautycat_morvan"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BEAUTYCAT_MORVAN_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        MOIRA: {
            nameKey: "HEROES_NPC_MOIRA",
            location: "morvan.pub",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "MOIRA", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_TALK_MOIRA_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_1_BTN", "shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_4_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                shop: {
                    script: [
                        ["change_npc", "MOIRA", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["open_shop", "MOIRA_SHOP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_TALK_MOIRA_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_1_BTN", "shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_4_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "MOIRA", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_TALK_MOIRA_12", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_1_BTN", "shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_2_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MOIRA_XML_4_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        JOE: {
            nameKey: "HEROES_NPC_JOE",
            location: "morvan.pub",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "JOE", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JOE_XML_TALK_JOE_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JOE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JOE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JOE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "JOE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JOE_XML_TALK_JOE_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JOE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JOE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JOE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        MORVANINN: {
            nameKey: "HEROES_NPC_MORVANINN",
            location: "morvan.inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "MORVANINN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MORVANINN_XML_TALK_MORVANINN_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MORVANINN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MORVANINN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MORVANINN_XML_5_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "MORVANINN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MORVANINN_XML_TALK_MORVANINN_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MORVANINN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MORVANINN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MORVANINN_XML_5_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        WEIRDCAT: {
            nameKey: "HEROES_NPC_WEIRDCAT",
            location: "morvan.inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "WEIRDCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_13_BTN", "goldrandomboxevent_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_13_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "WEIRDCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_20", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_13_BTN", "goldrandomboxevent_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_13_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                goldrandomboxevent_shop: {
                    script: [
                        ["change_npc", "WEIRDCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_28", ""],
                        ["open_shop", "GOLDRANDOMBOXEVENT_Shop", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_13_BTN", "goldrandomboxevent_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_13_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "WEIRDCAT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_18", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_13_BTN", "goldrandomboxevent_shop"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_MORVAN_XML_TALK_WEIRDCAT_13_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        MILLED: {
            nameKey: "HEROES_NPC_MILLED",
            location: "morvan.watchtower",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "MILLED", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MILLED_XML_TALK_MILLED_15", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MILLED_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MILLED_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MILLED_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "MILLED", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MILLED_XML_TALK_MILLED_15", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MILLED_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MILLED_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MILLED_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "MILLED", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MILLED_XML_TALK_MILLED_15", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MILLED_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MILLED_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MILLED_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        WATCHTOWER: {
            nameKey: "HEROES_NPC_WATCHTOWER",
            location: "morvan.watchtower",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "WATCHTOWER", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_TALK_WATCHTOWER_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "WATCHTOWER", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_TALK_WATCHTOWER_5", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "WATCHTOWER", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_TALK_WATCHTOWER_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_WATCHTOWER_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        FAILINIS: {
            nameKey: "HEROES_NPC_FAILINIS",
            location: "morvan.police",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "FAILINIS", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_TALK_FAILINIS_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "FAILINIS", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_TALK_FAILINIS_11", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "FAILINIS", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_TALK_FAILINIS_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_FAILINIS_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        RAZIIKUM_S3: {
            nameKey: "HEROES_NPC_RAZIIKUM_S3",
            location: "morvan.magic",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "RAZIIKUM_S3", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_TALK_RAZIIKUM_S3_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_1_BTN", "trade_raz"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_2_BTN", "product_raz"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_5_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_raz: {
                    script: [
                        ["change_npc", "RAZIIKUM_S3", ""],
                        ["open_shop", "ELAHAN_SHOP", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_TALK_RAZIIKUM_S3_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "RAZIIKUM_S3", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_TALK_RAZIIKUM_S3_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_1_BTN", "trade_raz"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_2_BTN", "product_raz"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_5_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                product_raz: {
                    script: [
                        ["change_npc", "RAZIIKUM_S3", ""],
                        ["open_craft", "ELAHAN_CRAFT", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_TALK_RAZIIKUM_S3_11", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "RAZIIKUM_S3", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_TALK_RAZIIKUM_S3_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_1_BTN", "trade_raz"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_2_BTN", "product_raz"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_4_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RAZIIKUM_S3_XML_5_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        CAITHLEANN: {
            nameKey: "HEROES_NPC_CAITHLEANN",
            location: "berbe.inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "CAITHLEANN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_TALK_CAITHLEANN_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_2_BTN", "trade_caithleann"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "CAITHLEANN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_TALK_CAITHLEANN_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_2_BTN", "trade_caithleann"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_caithleann: {
                    script: [
                        ["change_npc", "CAITHLEANN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_TALK_CAITHLEANN_6", ""],
                        ["open_shop", "ARTHYEN_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "CAITHLEANN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_TALK_CAITHLEANN_23", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_2_BTN", "trade_caithleann"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CAITHLEANN_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        RUDEREK_BERBE: {
            nameKey: "HEROES_NPC_RUDEREK_BERBE",
            location: "berbe.inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "RUDEREK_BERBE", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_TELEPATHY_4", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_TELEPATHY_3", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_20", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "RUDEREK_BERBE", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_TELEPATHY_2", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_TELEPATHY_3", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_20", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "RUDEREK_BERBE", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_TELEPATHY_2", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_TELEPATHY_3", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_TALK_RUDEREK_BERBE_20", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RUDEREK_BERBE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        RONAUN_BERBE: {
            nameKey: "HEROES_NPC_RONAUN_BERBE",
            location: "berbe.inn",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "RONAUN_BERBE", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "RONAUN_BERBE", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "RONAUN_BERBE", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_TALK_RONAUN_BERBE_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RONAUN_BERBE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        ROMU: {
            nameKey: "HEROES_NPC_ROMU",
            location: "berbe.store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "ROMU", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ROMU_XML_TALK_ROMU_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ROMU_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ROMU_XML_2_BTN", "trade_romu"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ROMU_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ROMU_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "ROMU", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ROMU_XML_TALK_ROMU_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ROMU_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ROMU_XML_2_BTN", "trade_romu"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ROMU_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ROMU_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                trade_romu: {
                    script: [
                        ["change_npc", "ROMU", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ROMU_XML_TALK_ROMU_4", ""],
                        ["open_shop", "EMMA_STORE_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "ROMU", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ROMU_XML_TALK_ROMU_13", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ROMU_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ROMU_XML_2_BTN", "trade_romu"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ROMU_XML_3_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ROMU_XML_4_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        REMU: {
            nameKey: "HEROES_NPC_REMU",
            location: "berbe.store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "REMU", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_REMU_XML_TALK_REMU_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_REMU_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_REMU_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_REMU_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "REMU", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_REMU_XML_TALK_REMU_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_REMU_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_REMU_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_REMU_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        GERTRUD: {
            nameKey: "HEROES_NPC_GERTRUD",
            location: "berbe.store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "GERTRUD", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GERTRUD_XML_TALK_GERTRUD_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERTRUD_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERTRUD_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERTRUD_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "GERTRUD", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GERTRUD_XML_TALK_GERTRUD_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERTRUD_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERTRUD_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERTRUD_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "GERTRUD", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_GERTRUD_XML_TALK_GERTRUD_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERTRUD_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERTRUD_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_GERTRUD_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        CEARA_BERBE: {
            nameKey: "HEROES_NPC_CEARA_BERBE",
            location: "berbe.store",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "CEARA_BERBE", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_TALK_CEARA_BERBE_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_TALK_CEARA_BERBE_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_TALK_CEARA_BERBE_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "CEARA_BERBE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_TALK_CEARA_BERBE_9", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_CEARA_BERBE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        JORNIN: {
            nameKey: "HEROES_NPC_JORNIN",
            location: "berbe.bs",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "JORNIN", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_4_BTN", "trade_jornin"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_5_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_6_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_7_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_26_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "1": {
                            script: [
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "regreeting_server_command_1",
                        },
                    },
                },
                trade_jornin: {
                    script: [
                        ["change_npc", "JORNIN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_21", ""],
                        ["open_shop", "TUREN_SHOP", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "JORNIN", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_4_BTN", "trade_jornin"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_5_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_6_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_7_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_26_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "1": {
                            script: [
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "regreeting_server_command_1",
                        },
                    },
                },
                smalltalk: {
                    script: [
                        ["change_npc", "JORNIN", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_4_BTN", "trade_jornin"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_5_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_6_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_7_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_26_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "1": {
                            script: [
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "regreeting_server_command_1",
                        },
                    },
                },
            },
            serverCommands: {
                regreeting_server_command_2: {
                    script: [
                        ["do_repair_successful", "", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_23", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_4_BTN", "trade_jornin"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_5_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_6_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_7_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_26_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "1": {
                            script: [
                                ["open", "inventory", ""],
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "regreeting_server_command_1",
                        },
                    },
                },
                regreeting_server_command_1: {
                    script: [
                        ["talk_repair", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_ASK_REPAIR_1", "0"],
                        ["set_repair_mode", "", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_22_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_24_BTN", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_26_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                    buttons: {
                        "0": {
                            script: [
                                ["has_server_command", "", ""],
                            ],
                            serverCommand: "regreeting_server_command_2",
                        },
                        "1": {
                            script: [
                                ["talk", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_25", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_JORNIN_XML_TALK_JORNIN_26_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    },
                },
            },
        },
        MACHINA: {
            nameKey: "HEROES_NPC_MACHINA",
            location: "berbe.bs",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "MACHINA", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_TALK_MACHINA_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_TALK_MACHINA_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_TALK_MACHINA_18", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "MACHINA", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_TALK_MACHINA_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_TALK_MACHINA_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_TALK_MACHINA_18", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MACHINA_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        MEER_BERBE: {
            nameKey: "HEROES_NPC_MEER_BERBE",
            location: "berbe.bs",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "MEER_BERBE", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_TALK_MEER_BERBE_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_TALK_MEER_BERBE_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_TALK_MEER_BERBE_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "MEER_BERBE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_TALK_MEER_BERBE_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_MEER_BERBE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BRYN_BERBE: {
            nameKey: "HEROES_NPC_BRYN_BERBE",
            location: "berbe.bs",
            commands: {
                smalltalk: {
                    script: [
                        ["change_npc", "BRYN_BERBE", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_TALK_BRYN_BERBE_7", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                greeting: {
                    script: [
                        ["change_npc", "BRYN_BERBE", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_TALK_BRYN_BERBE_TELEPATHY_1", ""],
                        ["telepathy", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_TALK_BRYN_BERBE_TELEPATHY_2", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_TALK_BRYN_BERBE_8", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        BERBE_BELL: {
            nameKey: "HEROES_NPC_BERBE_BELL",
            location: "berbe.bell",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "BERBE_BELL", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_TALK_BERBE_BELL_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "BERBE_BELL", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_TALK_BERBE_BELL_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "BERBE_BELL", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_TALK_BERBE_BELL_6", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_BERBE_BELL_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        RESHAU: {
            nameKey: "HEROES_NPC_RESHAU",
            location: "berbe.temple",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "RESHAU", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RESHAU_XML_TALK_RESHAU_3", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "RESHAU", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RESHAU_XML_TALK_RESHAU_4", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "RESHAU", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_RESHAU_XML_TALK_RESHAU_19", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_RESHAU_XML_3_BTN", "endtalk_morvan"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
        ENOK: {
            nameKey: "HEROES_NPC_ENOK",
            location: "berbe.temple",
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "ENOK", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ENOK_XML_TALK_ENOK_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ENOK_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ENOK_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ENOK_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                regreeting: {
                    script: [
                        ["change_npc", "ENOK", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ENOK_XML_TALK_ENOK_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ENOK_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ENOK_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ENOK_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
                smalltalk: {
                    script: [
                        ["change_npc", "ENOK", ""],
                        ["talk", "HEROES_STORYLINE_DEFAULT_ENOK_XML_TALK_ENOK_10", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ENOK_XML_1_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ENOK_XML_2_BTN", "smalltalk"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_ENOK_XML_3_BTN", "endtalk"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
    },
    default: {
        nameKey: "HEROES_NPC_SEREUHA",
        location: "t01_inn",
        npcId: "SEREUHA",
        commands: {
            greeting: {
                script: [
                    ["change_npc", "SEREUHA", ""],
                    [
                        "talk",
                        {
                            choices: [
                                "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_1",
                                "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_2",
                                "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_3",
                                "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_4",
                                "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_5",
                            ],
                        },
                        "",
                    ],
                    ["clear_button", "", ""],
                    ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_1_BTN", "select_story"],
                    ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_2_BTN", "smalltalk"],
                    ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_3_BTN", "endtalk"],
                    ["finish_talk", "", ""],
                ],
            },
            regreeting: {
                script: [
                    ["change_npc", "SEREUHA", ""],
                    [
                        "talk",
                        {
                            choices: [
                                "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_6",
                                "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_7",
                            ],
                        },
                        "",
                    ],
                    ["clear_button", "", ""],
                    ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_1_BTN", "select_story"],
                    ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_2_BTN", "smalltalk"],
                    ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_3_BTN", "endtalk"],
                    ["finish_talk", "", ""],
                ],
            },
        },
        firstGreeting: {
            about: "First greeting of the default NPC (inn) after login (world load). use picks the answer: innWelcome = the inn welcome; townMeeting = one of the town meeting scripts with a random companion (not used).",
            use: "innWelcome",
            innWelcome: {
                script: [
                    ["change_npc", "SEREUHA", ""],
                    ["talk", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_TALK_SEREUHA_3", ""],
                    ["clear_button", "", ""],
                    ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_1_BTN", "select_story"],
                    ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_2_BTN", "smalltalk"],
                    ["add_button", "HEROES_STORYLINE_DEFAULT_SEREUHA_XML_3_BTN", "endtalk"],
                    ["finish_talk", "", ""],
                ],
            },
            townMeeting: {
                companions: [
                    {
                        companion: "HAGIE",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "HAGIE", "happy"],
                            ["play_se_talk", "npc.hagie.voice.043", ""],
                            ["talk", "heroes_char_talk_HAGIE_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_HAGIE_XML_6_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_HAGIE_XML_6_BTN",
                                "npc.hagie.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                    {
                        companion: "LETHOR",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "LETHOR", "default"],
                            ["play_se_talk", "Lethor.Voice.Relationship.0.greeting.3", ""],
                            ["talk", "heroes_char_talk_LETHOR_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_LETHOR_XML_6_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_LETHOR_XML_6_BTN",
                                "npc.lethor.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                    {
                        companion: "LETHITA",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "LETHITA", "smile"],
                            ["play_se_talk", "npc.lethita.voice.030", ""],
                            ["talk", "heroes_char_talk_LETHITA_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_LETHITA_XML_6_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_LETHITA_XML_6_BTN",
                                "npc.lethita.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                    {
                        companion: "VELLA",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "VELLA", "smile"],
                            ["play_se_talk", "npc.vella.voice.030", ""],
                            ["talk", "heroes_char_talk_VELLA_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_VELLA_XML_6_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_VELLA_XML_6_BTN",
                                "npc.vella.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                    {
                        companion: "FIONA",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "FIONA", "default"],
                            ["play_se_talk", "npc.fiona.voice.111", ""],
                            ["talk", "heroes_char_talk_FIONA_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_FIONA_XML_6_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_FIONA_XML_6_BTN",
                                "npc.fiona.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                    {
                        companion: "DANAH",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "DANAH", "smile"],
                            ["play_se_talk", "Danah.Voice.Relationship.0.greeting.2", ""],
                            ["talk", "heroes_char_talk_DANAH_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_DANAH_XML_6_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_DANAH_XML_6_BTN",
                                "npc.danah.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                    {
                        companion: "LYNN",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "LYNN", "default"],
                            ["play_se_talk", "npc.lynn.voice.031", ""],
                            ["talk", "heroes_char_talk_LYNN_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_LYNN_XML_6_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_LYNN_XML_6_BTN",
                                "npc.lynn.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                    {
                        companion: "SANYAA",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "SANYAA", "default"],
                            ["play_se_talk", "Sanyaa.Voice.interjection.doubt.1-1", ""],
                            ["talk", "heroes_char_talk_SANYAA_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_SANYAA_XML_6_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_SANYAA_XML_6_BTN",
                                "npc.sanyaa.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                    {
                        companion: "HURK",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "HURK", "default"],
                            ["play_se_talk", "npc.hurk.voice.030", ""],
                            ["talk", "heroes_char_talk_HURK_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_HURK_XML_4_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_HURK_XML_4_BTN",
                                "npc.hurk.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                    {
                        companion: "LUMIELLE",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "LUMIELLE", "smile"],
                            ["play_se_talk", "Lumielle.Voice.Relationship.0.greeting.1", ""],
                            ["talk", "heroes_char_talk_LUMIELLE_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_6_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_6_BTN",
                                "npc.LUMIELLE.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                    {
                        companion: "CZERN",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "CZERN", "default"],
                            ["play_se_talk", "Czern.Voice.interjection.doubt.2-1", ""],
                            ["talk", "heroes_char_talk_CZERN_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_CZERN_XML_6_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_CZERN_XML_6_BTN",
                                "npc.czern.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                    {
                        companion: "ACHEL",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "ACHEL", "default"],
                            ["play_se_talk", "Achel.Voice.interjection.doubt.1-1", ""],
                            ["talk", "heroes_char_talk_ACHEL_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_ACHEL_XML_6_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_ACHEL_XML_6_BTN",
                                "npc.achel.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                    {
                        companion: "MIUL",
                        script: [
                            ["change_npc", "SEREUHA", ""],
                            ["exe_console", "force_start_touch freeze", ""],
                            ["change_npc", "MIUL", "default"],
                            ["play_se_talk", "npc.miul.voice.030", ""],
                            ["talk", "heroes_char_talk_MIUL_Lv0_town_meeting_0", ""],
                            ["clear_button", "", ""],
                            ["add_button", "HEROES_STORYLINE_DEFAULT_MIUL_XML_6_BTN", "endtalk_morvan"],
                            [
                                "add_button_sound",
                                "HEROES_STORYLINE_DEFAULT_MIUL_XML_6_BTN",
                                "npc.miul.voice.endtalk.f1",
                            ],
                            ["finish_talk", "", ""],
                        ],
                    },
                ],
            },
        },
    },
    storylines: {
        "ADD_Burn_1": {
            "A": {
                "BRYN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_A_TALK_BRYN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_A_TALK_BRYN_2_BLANK", ""],
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_A_TALK_BRYN_3", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_A_TALK_BRYN_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_A_TALK_BRYN_5", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_A_TALK_BRYN_6_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_A_TALK_BRYN_7", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_A_TALK_BRYN_8_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_A_TALK_BRYN_9", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "KIRSTIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "KIRSTIE", ""],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_B_TALK_KIRSTIE_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_B_TALK_KIRSTIE_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_B_TALK_KIRSTIE_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C": {
                "CLODAGH": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "CLODAGH", ""],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_3", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_5", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_6_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_7", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_8_BLANK", ""],
                                ["change_npc", "RIEL", ""],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_9_RIEL", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_10_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_11", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_12_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_13", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_14_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_15", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "D": {
                "BRYN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_D_TALK_BRYN_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_C_TALK_CLODAGH_14_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_D_TALK_BRYN_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_D_TALK_BRYN_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_1_XML_PHASE_D_TALK_BRYN_4", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["acquire_title_successful", "420490", ""],
                                ["reveal_storyline_successful", "ADD_Burn_2", ""],
                                ["complete_storyline_successful", "ADD_Burn_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Burn_2": {
            "A": {
                "FLOVIAN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "FLOVIAN", ""],
                                ["talk", "!", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["change_npc", "FLOVIAN", "fire"],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "!", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_3_BLANK", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_5", ""],
                                ["change_npc", "FLOVIAN", "fire"],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_7_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "FLOVIAN", ""],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_8", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_9_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "FLOVIAN", "fire"],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_10", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_11_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_12", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_13_BLANK", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_14_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "FLOVIAN", ""],
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_15", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_16_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_17", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_18_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_19", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_20_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_21", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_22_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_BURN_2_XML_PHASE_A_TALK_FLOVIAN_23", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "ADD_Burn_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_2_BTN", "burn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_3_BTN", "giftitem"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_4_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_5_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FLOVIAN_XML_6_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_EqualQuest": {
            "A": {
                "MARREC": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_1", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_3", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_5", ""],
                                ["clear_button", "", ""],
                                ["add_button", "???", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_6_CEARA", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_7", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_8_CEARA", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_9", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_10_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_11", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_12_CEARA", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_13", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_14_BLANK", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_15_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "AIDAN", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_16_AIDAN", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_17_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_18", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_19_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_23", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_A_TALK_MARREC_22_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["telepathy", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_B_GOAL_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "TI": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "TI", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_B_TALK_TI_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_B_TALK_TI_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_B_TALK_TI_3", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_B_TALK_TI_12_BLANK", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_B_TALK_TI_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "TI", ""],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_B_TALK_TI_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_B_TALK_TI_7_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_B_TALK_TI_8", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_B_TALK_TI_9_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_B_TALK_TI_13", ""],
                                ["change_npc", "TI", "normal_smile"],
                                ["talk", "HEROES_STORYLINE_ADD_EQUALQUEST_XML_PHASE_B_TALK_TI_11", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Growth_Guide_Story_1": {
            "A": {
                "KIRSTIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "KIRSTIE", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_4", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_1_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_5", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_1_2.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_6", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_1_3.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_7", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_1_4.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_8", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_1_7.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_9", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_1_8.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_10", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_11", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_1_5.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_12", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_1_XML_PHASE_A_TALK_KIRSTIE_13", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "ADD_Growth_Guide_Story_2", ""],
                                ["complete_storyline_successful", "ADD_Growth_Guide_Story_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Growth_Guide_Story_10": {
            "A": {
                "KIRSTIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "KIRSTIE", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_4", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_10_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_5", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_6", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_10_3.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_7", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_10_2.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_8", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_10_6.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_9", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_10_5.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_10", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_11", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_10_7.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_12", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_10_9.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_13", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_10_XML_PHASE_A_TALK_KIRSTIE_14", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "ADD_Growth_Guide_Story_10", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Growth_Guide_Story_11": {
            "A": {
                "KIRSTIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "KIRSTIE", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_11_XML_PHASE_A_TALK_KIRSTIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_11_XML_PHASE_A_TALK_KIRSTIE_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_11_XML_PHASE_A_TALK_KIRSTIE_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["set_bg", "tip_ADD_Growth_Guide_Story_11_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_11_XML_PHASE_A_TALK_KIRSTIE_4", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_11_2.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_11_XML_PHASE_A_TALK_KIRSTIE_5", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_11_3.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_11_XML_PHASE_A_TALK_KIRSTIE_6", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_11_XML_PHASE_A_TALK_KIRSTIE_7", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "ADD_Growth_Guide_Story_12", ""],
                                ["complete_storyline_successful", "ADD_Growth_Guide_Story_11", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Growth_Guide_Story_12": {
            "A": {
                "KIRSTIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "KIRSTIE", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_12_XML_PHASE_A_TALK_KIRSTIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_12_XML_PHASE_A_TALK_KIRSTIE_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_12_XML_PHASE_A_TALK_KIRSTIE_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_12_XML_PHASE_A_TALK_KIRSTIE_4", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_12_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_12_XML_PHASE_A_TALK_KIRSTIE_5", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_12_2.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_12_XML_PHASE_A_TALK_KIRSTIE_6", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_12_4.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_12_XML_PHASE_A_TALK_KIRSTIE_7", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_12_6.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_12_XML_PHASE_A_TALK_KIRSTIE_8", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_12_XML_PHASE_A_TALK_KIRSTIE_9", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_12_7.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_12_XML_PHASE_A_TALK_KIRSTIE_10", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_12_8.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_12_XML_PHASE_A_TALK_KIRSTIE_11", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_12_XML_PHASE_A_TALK_KIRSTIE_12", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "ADD_Growth_Guide_Story_12", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Growth_Guide_Story_2": {
            "A": {
                "KIRSTIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "KIRSTIE", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_4", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_2_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_5", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_2_2.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_6", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_2_3.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_7", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_2_4.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_8", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_2_4_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_9", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_2_4_2.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_10", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_2_4_0.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_11", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_2_5_0.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_12", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_2_6.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_13", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_2_6_0.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_14", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_2_7.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_15", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_2_XML_PHASE_A_TALK_KIRSTIE_16", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "ADD_Growth_Guide_Story_3", ""],
                                ["complete_storyline_successful", "ADD_Growth_Guide_Story_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Growth_Guide_Story_3": {
            "A": {
                "KIRSTIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "KIRSTIE", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_3_XML_PHASE_A_TALK_KIRSTIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_3_XML_PHASE_A_TALK_KIRSTIE_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_3_XML_PHASE_A_TALK_KIRSTIE_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["set_bg", "tip_ADD_Growth_Guide_Story_3_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_3_XML_PHASE_A_TALK_KIRSTIE_4", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_3_2.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_3_XML_PHASE_A_TALK_KIRSTIE_5", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_3_3.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_3_XML_PHASE_A_TALK_KIRSTIE_6", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_3_4.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_3_XML_PHASE_A_TALK_KIRSTIE_7", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_3_XML_PHASE_A_TALK_KIRSTIE_8", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_3_5.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_3_XML_PHASE_A_TALK_KIRSTIE_9", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_3_6.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_3_XML_PHASE_A_TALK_KIRSTIE_10", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_3_6_6.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_3_XML_PHASE_A_TALK_KIRSTIE_11", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_3_XML_PHASE_A_TALK_KIRSTIE_12", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "ADD_Growth_Guide_Story_5", ""],
                                ["complete_storyline_successful", "ADD_Growth_Guide_Story_3", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Growth_Guide_Story_5": {
            "A": {
                "KIRSTIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "KIRSTIE", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_5_XML_PHASE_A_TALK_KIRSTIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_5_XML_PHASE_A_TALK_KIRSTIE_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_5_XML_PHASE_A_TALK_KIRSTIE_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["set_bg", "tip_ADD_Growth_Guide_Story_5_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_5_XML_PHASE_A_TALK_KIRSTIE_4", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_5_1_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_5_XML_PHASE_A_TALK_KIRSTIE_5", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_5_3.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_5_XML_PHASE_A_TALK_KIRSTIE_6", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_5_1_2.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_5_XML_PHASE_A_TALK_KIRSTIE_7", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_5_4.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_5_XML_PHASE_A_TALK_KIRSTIE_8", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_5_6.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_5_XML_PHASE_A_TALK_KIRSTIE_9", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_5_XML_PHASE_A_TALK_KIRSTIE_10", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "ADD_Growth_Guide_Story_6", ""],
                                ["complete_storyline_successful", "ADD_Growth_Guide_Story_5", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Growth_Guide_Story_6": {
            "A": {
                "KIRSTIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "KIRSTIE", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["set_bg", "tip_ADD_Growth_Guide_Story_6_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_4", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_6_2.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_5", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_6_7.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_6", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_6_3.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_7", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_6_4.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_8", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_6_5.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_9", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_6_6.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_10", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_11", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_6_8.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_12", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_6_8_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_13", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_6_8_2.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_14", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_6_XML_PHASE_A_TALK_KIRSTIE_15", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "ADD_Growth_Guide_Story_7", ""],
                                ["complete_storyline_successful", "ADD_Growth_Guide_Story_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Growth_Guide_Story_7": {
            "A": {
                "KIRSTIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "KIRSTIE", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_4", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_7_1_new.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_17", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_7_2_new.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_18", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_7_3.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_8", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_7_6_new.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_9", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_7_5.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_10", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_7_7.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_11", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_12", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_7_4.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_13", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_7_9.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_14", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_7_XML_PHASE_A_TALK_KIRSTIE_15", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "ADD_Growth_Guide_Story_8", ""],
                                ["reveal_storyline_successful", "ADD_Growth_Guide_Story_9", ""],
                                ["complete_storyline_successful", "ADD_Growth_Guide_Story_7", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Growth_Guide_Story_8": {
            "A": {
                "KIRSTIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "KIRSTIE", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_8_XML_PHASE_A_TALK_KIRSTIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_8_XML_PHASE_A_TALK_KIRSTIE_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_8_XML_PHASE_A_TALK_KIRSTIE_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_8_XML_PHASE_A_TALK_KIRSTIE_4", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_8_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_8_XML_PHASE_A_TALK_KIRSTIE_5", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_8_2.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_8_XML_PHASE_A_TALK_KIRSTIE_6", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_8_3.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_8_XML_PHASE_A_TALK_KIRSTIE_7", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_8_XML_PHASE_A_TALK_KIRSTIE_8", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "ADD_Growth_Guide_Story_8", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Growth_Guide_Story_9": {
            "A": {
                "KIRSTIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "KIRSTIE", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_9_XML_PHASE_A_TALK_KIRSTIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_9_XML_PHASE_A_TALK_KIRSTIE_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_9_XML_PHASE_A_TALK_KIRSTIE_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_9_XML_PHASE_A_TALK_KIRSTIE_4", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_9_1.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_9_XML_PHASE_A_TALK_KIRSTIE_5", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_9_2.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_9_XML_PHASE_A_TALK_KIRSTIE_6", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_9_3.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_9_XML_PHASE_A_TALK_KIRSTIE_7", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_9_4.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_9_XML_PHASE_A_TALK_KIRSTIE_8", ""],
                                ["set_bg", "tip_ADD_Growth_Guide_Story_9_5.jpg", ""],
                                ["talk", "HEROES_STORYLINE_ADD_GROWTH_GUIDE_STORY_9_XML_PHASE_A_TALK_KIRSTIE_9", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "ADD_Growth_Guide_Story_11", ""],
                                ["reveal_storyline_successful", "ADD_Growth_Guide_Story_10", ""],
                                ["complete_storyline_successful", "ADD_Growth_Guide_Story_9", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_KIRSTIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_HotSpring": {
            "A": {
                "CEARA": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "storyitem_hotspring_1", "1"],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_3", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_5", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_6_BLANK", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_7_GERENS1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_8_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_9", ""],
                                ["clear_button", "", ""],
                                ["add_button", "?!", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_10_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "storyitem_hotspring_1", "1"],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_11_GERENS1", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "storyitem_hotspring_2", "1"],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_12_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_13", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_14_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_A_TALK_CEARA_15", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "ANNEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "ANNEST", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "storyitem_hotspring_2", "1"],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_3", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_5", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_6_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_7", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_8_BLANK", ""],
                                ["change_npc", "FERGHUS", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_9_FERGHUS", ""],
                                ["change_npc", "ANNEST", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_10", ""],
                                ["change_npc", "FERGHUS", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_11_FERGHUS", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_12_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "ANNEST", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_13", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_4_BTN", "Event_daily_dungeon_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C": {
                "GERENS1": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_C_TALK_GERENS1_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_C_TALK_GERENS1_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_C_TALK_GERENS1_3", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_C_TALK_GERENS1_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_C_TALK_GERENS1_5", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_B_TALK_ANNEST_12_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["open_vmt_panel", "VGUI/mini_item_illust/ferghus_hotspring", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_C_TALK_GERENS1_6_BLANK", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_C_TALK_GERENS1_7", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HOTSPRING_XML_PHASE_C_TALK_GERENS1_8_BLANK", ""],
                                ["close_vmt_panel", "", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "ADD_HotSpring", ""],
                                ["give_item_successful", "hotspring_powder_gerens", "1"],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_Mirage_Tower": {
            "A": {
                "MIRAGE_TOWER": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "MIRAGE_TOWER", ""],
                                ["talk", "HEROES_STORYLINE_ADD_MIRAGE_TOWER_XML_PHASE_A_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_MIRAGE_TOWER_XML_PHASE_A_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_MIRAGE_TOWER_XML_PHASE_A_3", ""],
                                ["exe_console", "force_start_touch tig_mirage_battle_start", ""],
                                ["exe_console", "leave_building", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "MIRAGE_TOWER", ""],
                                ["talk", "HEROES_STORYLINE_ADD_MIRAGE_TOWER_XML_PHASE_A_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ADD_MIRAGE_TOWER_XML_PHASE_A_2_BTN", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_elixir_make": {
            "A": {
                "BRYN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_ADD_ELIXIR_MAKE_XML_PHASE_A_TALK_BRYN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_ELIXIR_MAKE_XML_PHASE_A_TALK_BRYN_2", ""],
                                ["telepathy", "HEROES_STORYLINE_ADD_ELIXIR_MAKE_XML_PHASE_A_TALK_BRYN_TELEPATHY_1", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "BRYN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_ADD_ELIXIR_MAKE_XML_PHASE_B_TALK_BRYN_2", ""],
                                ["telepathy", "HEROES_STORYLINE_ADD_ELIXIR_MAKE_XML_PHASE_A_TALK_BRYN_TELEPATHY_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_ADD_ELIXIR_MAKE_XML_PHASE_B_TALK_BRYN_1", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "ADD_elixir_make", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ADD_health_potion_make": {
            "A": {
                "BRYN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HEALTH_POTION_MAKE_XML_PHASE_A_TALK_BRYN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_ADD_HEALTH_POTION_MAKE_XML_PHASE_A_TALK_BRYN_2", ""],
                                ["telepathy", "HEROES_STORYLINE_ADD_HEALTH_POTION_MAKE_XML_PHASE_A_TALK_BRYN_TELEPATHY_1", ""],
                                ["talk", "HEROES_STORYLINE_ADD_HEALTH_POTION_MAKE_XML_PHASE_A_TALK_BRYN_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "ADD_health_potion_make", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "CCA_new": {
            "A": {
                "GERENS1": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_A_TALK_GERENS1_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_A_TALK_GERENS1_2_BLANK", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_A_TALK_GERENS1_3", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_A_TALK_GERENS1_4_BLANK", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "NEVEREZ": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "NEVEREZ", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_B_TALK_NEVEREZ_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_B_TALK_NEVEREZ_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_B_TALK_NEVEREZ_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_quest_successful", "quest_vampire_almost", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_B_TALK_NEVEREZ_4", ""],
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_B_TALK_NEVEREZ_5_BRYN", ""],
                                ["change_npc", "NEVEREZ", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_B_TALK_NEVEREZ_6", ""],
                                ["play_se", "Env.Door.Close", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_C_TALK_BRYN_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_C_TALK_BRYN_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_C_TALK_BRYN_3", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_C_TALK_BRYN_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_C_TALK_BRYN_5", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "D": {
                "BRYN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_3", ""],
                                ["play_se", "Env.Door.Close", ""],
                                ["change_npc", "RIEL", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_4_RIEL", ""],
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_5", ""],
                                ["change_npc", "RIEL", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_6_RIEL", ""],
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_7", ""],
                                ["change_npc", "RIEL", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_8_RIEL", ""],
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_B_TALK_NEVEREZ_5_BRYN", ""],
                                ["change_npc", "RIEL", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_9_RIEL", ""],
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_10", ""],
                                ["change_npc", "RIEL", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_11_RIEL", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_12_BLANK", ""],
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_13", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_quest_successful", "quest_vampire_glitter", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_D_TALK_BRYN_14", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "E": {
                "BRYN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_E_TALK_BRYN_1", ""],
                                ["telepathy", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_E_GOAL_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "F": {
                "NEVEREZ": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "NEVEREZ", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_F_TALK_NEVEREZ_6", ""],
                                ["set_bg", "black.jpg", ""],
                                ["change_npc", "ALICE", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_F_TALK_NEVEREZ_2_ALICE", ""],
                                ["clear_bg", "", ""],
                                ["change_npc", "NEVEREZ", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_F_TALK_NEVEREZ_7", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "NEVEREZ", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_G_TALK_NEVEREZ_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_G_TALK_NEVEREZ_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_G_TALK_NEVEREZ_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "NEVEREZ", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_H_TALK_NEVEREZ_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_H_TALK_NEVEREZ_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_H_TALK_NEVEREZ_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1,
                            script: [
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_H_TALK_NEVEREZ_5", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_H_TALK_NEVEREZ_6_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_H_TALK_NEVEREZ_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1,
                            script: [
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_H_TALK_NEVEREZ_8", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["select_vocation_successful", "darkknight", ""],
                                ["acquire_title_successful", "410364", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_H_TALK_NEVEREZ_9", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["give_quest_successful", "quest_vamplord_normal", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_NEVEREZ_XML_4_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "J": {
                "NEVEREZ": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "NEVEREZ", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_J_1", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_J_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "NEVEREZ", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_J_1", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_J_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "NEVEREZ", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_J_1", ""],
                                ["talk", "HEROES_STORYLINE_CCA_NEW_XML_PHASE_J_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["reveal_storyline_successful", "S4NT_16_Sleep", ""],
                                ["complete_storyline_successful", "CCA_new", ""],
                                ["give_item_successful", "gold", "500"],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0, firesResult: true,
                            script: [
                                ["return_to_town", "", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "HeroPath_V1": {
            "B": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_B_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_B_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "randomitem_heropathS1_end", "1"],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_B_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true, learnsManufacture: "gathering",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_1", ""],
                                ["set_bg", "black.jpg", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true, resultPhase: "C_3",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["select_vocation_successful", "darkknight", ""],
                                ["acquire_title_successful", "410364", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_B_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_B_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "randomitem_heropathS1_end", "1"],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_B_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true, learnsManufacture: "gathering",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_1", ""],
                                ["set_bg", "black.jpg", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true, resultPhase: "C_3",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1, firesResult: true, resultPhase: "C_1",
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_B_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_B_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "randomitem_heropathS1_end", "1"],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_B_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true, learnsManufacture: "gathering",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_1", ""],
                                ["set_bg", "black.jpg", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["select_vocation_successful", "paladin", ""],
                                ["acquire_title_successful", "410365", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_4", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_B_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_B_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "randomitem_heropathS1_end", "1"],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_B_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true, learnsManufacture: "gathering",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_1", ""],
                                ["set_bg", "black.jpg", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1, firesResult: true, resultPhase: "C_1",
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_1", ""],
                                ["set_bg", "black.jpg", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true, resultPhase: "C_3",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["select_vocation_successful", "darkknight", ""],
                                ["acquire_title_successful", "410364", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_1", ""],
                                ["set_bg", "black.jpg", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true, resultPhase: "C_3",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1, firesResult: true, resultPhase: "C_1",
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_1", ""],
                                ["set_bg", "black.jpg", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["select_vocation_successful", "paladin", ""],
                                ["acquire_title_successful", "410365", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_4", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_1", ""],
                                ["set_bg", "black.jpg", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1, firesResult: true, resultPhase: "C_1",
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C_1": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true, resultPhase: "C_3",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["select_vocation_successful", "darkknight", ""],
                                ["acquire_title_successful", "410364", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true, resultPhase: "C_3",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1, firesResult: true, resultPhase: "C_1",
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["select_vocation_successful", "paladin", ""],
                                ["acquire_title_successful", "410365", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_4", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_1_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1, firesResult: true, resultPhase: "C_1",
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C_2": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["select_vocation_successful", "paladin", ""],
                                ["acquire_title_successful", "410365", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_4", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1, firesResult: true, resultPhase: "C_1",
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C_3": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["select_vocation_successful", "darkknight", ""],
                                ["acquire_title_successful", "410364", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_3_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1, firesResult: true, resultPhase: "C_1",
                            script: [
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_C_2_TALK_STRANGECAT_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "E": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_E_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "gold", "15000"],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_E_TALK_STRANGECAT_2", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_E_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "G": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_HEROPATH_V1_XML_PHASE_G_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", finishesTutorialGuide: 2,
                            script: [
                                ["exe_console", "force_start_touch disable_first_wall", ""],
                                ["ui_visible", "MinimapIconAll", "1"],
                                ["ui_visible", "StatusEffectIcon", "1"],
                                ["ui_visible", "EventSimpleNotice", "1"],
                                ["signboard", "all", "1"],
                                ["misc", "enable_trigger", "trigger_wharf_in"],
                                ["misc", "enable_trigger", "trig_door_open_adv_store"],
                                ["misc", "enable_trigger", "trig_door_open_store"],
                                ["misc", "enable_trigger", "trig_door_open_bs"],
                                ["misc", "enable_trigger", "trig_door_open_magic"],
                                ["misc", "enable_trigger", "colhen.beautycat"],
                                ["misc", "enable_trigger", "trigger_trade"],
                                ["misc", "enable_trigger", "trigger_colhen_carriage"],
                                ["misc", "enable_trigger", "trigger_exit_colhen"],
                                ["misc", "enable_trigger", "trigger_npc_goto_morvan"],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "HeroPath_V1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Content_MinigameQuest": {
            "A": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_4", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_5_BLANK", ""],
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_7_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_8", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_9_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_10", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_11_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_12", ""],
                                ["telepathy", "HEROES_STORYLINE_CONTENT_MINIGAMEQUEST_XML_PHASE_A_TALK_STRANGECAT_TELEPATHY_1", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Content_StruggleTower": {
            "A": {
                "BARAX": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BARAX", ""],
                                ["talk", "HEROES_STORYLINE_CONTENT_STRUGGLETOWER_XML_PHASE_A_TALK_BARAX_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_CONTENT_STRUGGLETOWER_XML_PHASE_A_TALK_BARAX_5", ""],
                                ["telepathy", "HEROES_STORYLINE_CONTENT_STRUGGLETOWER_XML_PHASE_A_TALK_BARAX_TELEPATHY_3", ""],
                                ["talk", "HEROES_STORYLINE_CONTENT_STRUGGLETOWER_XML_PHASE_A_TALK_BARAX_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_quest_successful", "quest_struggle_tower_party", ""],
                                ["give_quest_successful", "quest_struggle_tower_party_V2", ""],
                                ["telepathy", "HEROES_STORYLINE_CONTENT_STRUGGLETOWER_XML_PHASE_A_TALK_BARAX_TELEPATHY_6", ""],
                                ["telepathy", "HEROES_STORYLINE_CONTENT_STRUGGLETOWER_XML_PHASE_A_TALK_BARAX_TELEPATHY_7", ""],
                                ["talk", "HEROES_STORYLINE_CONTENT_STRUGGLETOWER_XML_PHASE_A_TALK_BARAX_4", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_5_BTN", "product_barax"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_XML_2_BTN", "social_product"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BARAX_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Ds_quest_guide": {
            "A": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_DS_QUEST_GUIDE_XML_PHASE_A_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_DS_QUEST_GUIDE_XML_PHASE_A_TALK_STRANGECAT_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DS_QUEST_GUIDE_XML_PHASE_A_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_DS_QUEST_GUIDE_XML_PHASE_A_TALK_STRANGECAT_4", ""],
                                ["set_bg", "tip_DsQuest_01.jpg", ""],
                                ["talk", "HEROES_STORYLINE_DS_QUEST_GUIDE_XML_PHASE_A_TALK_STRANGECAT_5", ""],
                                ["set_bg", "tip_DsQuest_02.jpg", ""],
                                ["talk", "HEROES_STORYLINE_DS_QUEST_GUIDE_XML_PHASE_A_TALK_STRANGECAT_6", ""],
                                ["clear_bg", "", ""],
                                ["telepathy", "HEROES_STORYLINE_DS_QUEST_GUIDE_XML_PHASE_A_TALK_STRANGECAT_TELEPATHY_1", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "E10S_05_church": {
            "A": {
                "GILLESPIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_2", ""],
                                ["change_npc", "LAURYS", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_3_LAURYS", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_4", ""],
                                ["change_npc", "LAURYS", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_5_LAURYS", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_6", ""],
                                ["change_npc", "LAURYS", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_7_LAURYS", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_8", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_9_BLAWIN", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_10", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_11_BLAWIN", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_12", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_13_BLAWIN", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_14", ""],
                                ["change_npc", "LAURYS", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_15_LAURYS", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_16", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_17_BLAWIN", ""],
                                ["change_npc", "LAURYS", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_18_LAURYS", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_19_BLAWIN", ""],
                                ["change_npc", "LAURYS", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_20_LAURYS", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_21_BLAWIN", ""],
                                ["change_npc", "LAURYS", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_22_LAURYS", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_23", ""],
                                ["change_npc", "LAURYS", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_24_LAURYS", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_25_BLAWIN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_26_BLANK", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_27", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_A_TALK_GILLESPIE_28_BLANK", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "DOLORES": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "DOLORES", ""],
                                ["talk", "HEROES_STORYLINE_E10S_05_CHURCH_XML_PHASE_B_TALK_DOLORES_1", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "E10S_06_knight", ""],
                                ["complete_storyline_successful", "E10S_05_church", ""],
                                ["give_item_successful", "gold", "400"],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DOLORES_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DOLORES_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DOLORES_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "E6S_01_wooden": {
            "A": {
                "AILIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "AILIE", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_A_TALK_AILIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["change_npc", "TRADER", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_A_TALK_AILIE_2_TRADER", ""],
                                ["change_npc", "AILIE", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_A_TALK_AILIE_3", ""],
                                ["change_npc", "TRADER", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_A_TALK_AILIE_4_TRADER", ""],
                                ["change_npc", "AILIE", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_A_TALK_AILIE_5", ""],
                                ["change_npc", "TRADER", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_A_TALK_AILIE_6_TRADER", ""],
                                ["change_npc", "AILIE", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_A_TALK_AILIE_7", ""],
                                ["change_npc", "TRADER", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_A_TALK_AILIE_8_TRADER", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_A_TALK_AILIE_10_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "AILIE", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_A_TALK_AILIE_12", ""],
                                ["change_npc", "TRADER", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_A_TALK_AILIE_13_TRADER", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "CARYL": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "CARYL", ""],
                                ["change_npc", "TRADER", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_B_TALK_CARYL_1_TRADER", ""],
                                ["change_npc", "CARYL", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_B_TALK_CARYL_2", ""],
                                ["change_npc", "TRADER", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_B_TALK_CARYL_3_TRADER", ""],
                                ["change_npc", "CARYL", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_B_TALK_CARYL_4", ""],
                                ["change_npc", "TRADER", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_B_TALK_CARYL_5_TRADER", ""],
                                ["change_npc", "CARYL", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_B_TALK_CARYL_12", ""],
                                ["change_npc", "TRADER", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_B_TALK_CARYL_7_TRADER", ""],
                                ["change_npc", "CARYL", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_B_TALK_CARYL_8", ""],
                                ["change_npc", "TRADER", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_B_TALK_CARYL_9_TRADER", ""],
                                ["change_npc", "CARYL", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_B_TALK_CARYL_10", ""],
                                ["change_npc", "TRADER", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_B_TALK_CARYL_11_TRADER", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C": {
                "SOLDIER_ROCHEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SOLDIER_ROCHEST", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_C_TALK_SOLDIER_ROCHEST_1", ""],
                                ["change_npc", "NIEVE", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_C_TALK_SOLDIER_ROCHEST_2_NIEVE", ""],
                                ["change_npc", "SOLDIER_ROCHEST", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_C_TALK_SOLDIER_ROCHEST_3", ""],
                                ["change_npc", "NIEVE", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_C_TALK_SOLDIER_ROCHEST_4_NIEVE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_C_TALK_SOLDIER_ROCHEST_5_BLANK", ""],
                                ["change_npc", "NIEVE", ""],
                                ["talk", "HEROES_STORYLINE_E6S_01_WOODEN_XML_PHASE_C_TALK_SOLDIER_ROCHEST_6_NIEVE", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "E7S_00_thor": {
            "A": {
                "DWYN_ROCHEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "DWYN_ROCHEST", ""],
                                ["talk", "HEROES_STORYLINE_E7S_00_THOR_XML_PHASE_A_TALK_DWYN_ROCHEST_7", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_E7S_00_THOR_XML_PHASE_A_TALK_DWYN_ROCHEST_1", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_E7S_00_THOR_XML_PHASE_A_TALK_DWYN_ROCHEST_2_BLANK", ""],
                                ["change_npc", "DWYN_ROCHEST", ""],
                                ["talk", "HEROES_STORYLINE_E7S_00_THOR_XML_PHASE_A_TALK_DWYN_ROCHEST_7", ""],
                                ["change_npc", "BARAX", ""],
                                ["talk", "HEROES_STORYLINE_E7S_00_THOR_XML_PHASE_A_TALK_DWYN_ROCHEST_3_BARAX", ""],
                                ["change_npc", "DWYN_ROCHEST", ""],
                                ["talk", "HEROES_STORYLINE_E7S_00_THOR_XML_PHASE_A_TALK_DWYN_ROCHEST_4", ""],
                                ["change_npc", "BARAX", ""],
                                ["talk", "HEROES_STORYLINE_E7S_00_THOR_XML_PHASE_A_TALK_DWYN_ROCHEST_5_BARAX", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_E7S_00_THOR_XML_PHASE_A_TALK_DWYN_ROCHEST_6_BLANK", ""],
                                ["play_se", "Env.Door.Close", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "E7S_01_give": {
            "A": {
                "BEGGAR": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BEGGAR", ""],
                                ["talk", "HEROES_STORYLINE_E7S_01_GIVE_XML_PHASE_A_TALK_BEGGAR_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_E7S_01_GIVE_XML_PHASE_A_TALK_BEGGAR_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_E7S_01_GIVE_XML_PHASE_A_TALK_BEGGAR_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_E7S_01_GIVE_XML_PHASE_A_TALK_BEGGAR_4_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_E7S_01_GIVE_XML_PHASE_A_TALK_BEGGAR_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_E7S_01_GIVE_XML_PHASE_A_TALK_BEGGAR_4_BTN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "gold", "10"],
                                ["talk", "HEROES_STORYLINE_E7S_01_GIVE_XML_PHASE_A_TALK_BEGGAR_4_BTN_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BEGGAR_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "E8S_07_part2": {
            "A": {
                "MARREC": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_2_GERENS1", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_3_BLANK", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_4_GERENS1", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_5_CEARA", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_6_GERENS1", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_7_CEARA", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_8_GERENS1", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_27", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_10_CEARA", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_11_GERENS1", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_12", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_13_CEARA", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_14", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_15_CEARA", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_9", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_16_GERENS1", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_17_CEARA", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_18_GERENS1", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_19_CEARA", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_20_GERENS1", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_21_CEARA", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_22_GERENS1", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_23_CEARA", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_24_GERENS1", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_25", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_A_TALK_MARREC_28_GERENS1", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "AIDAN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "AIDAN", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_B_TALK_AIDAN_1", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_B_TALK_AIDAN_2_GERENS1", ""],
                                ["change_npc", "AIDAN", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_B_TALK_AIDAN_4", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C": {
                "GERENS1": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_C_TALK_GERENS1_1", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_C_TALK_GERENS1_2_CEARA", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_C_TALK_GERENS1_6", ""],
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_C_TALK_GERENS1_4_CEARA", ""],
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_C_TALK_GERENS1_7", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_4_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "D": {
                "ANNEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "ANNEST", ""],
                                ["talk", "HEROES_STORYLINE_E8S_07_PART2_XML_PHASE_D_TALK_ANNEST_1", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "E8S_08_succubus", ""],
                                ["complete_storyline_successful", "E8S_07_part2", ""],
                                ["give_item_successful", "gold", "500"],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_4_BTN", "Event_daily_dungeon_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "E9S_01_plot": {
            "A": {
                "MARREC": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_2", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_3_BLANK", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_4", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_5_BLAWIN", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_6", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_7_BLAWIN", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_17", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_8_BLAWIN", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_9", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_10_BLAWIN", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["notice_title_successful", "410452", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_11", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_17", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_12_BLAWIN", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_13_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_14", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_15_BLANK", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_16_BLAWIN", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "GILLESPIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_1", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_2_BLAWIN", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_3", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_4_BLAWIN", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_5", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_A_TALK_MARREC_17", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_6", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_7_BLAWIN", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_8", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_9_BLAWIN", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_10", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_11_BLAWIN", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_12", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_13_BLAWIN", ""],
                                ["change_npc", "GILLESPIE", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_14", ""],
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_15_BLAWIN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_B_TALK_GILLESPIE_16_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["trigger", "trigger_leave_building_church", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C": {
                "BLAWIN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BLAWIN", ""],
                                ["talk", "HEROES_STORYLINE_E9S_01_PLOT_XML_PHASE_C_TALK_BLAWIN_1", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "E9S_02_trick", ""],
                                ["complete_storyline_successful", "E9S_01_plot", ""],
                                ["give_item_successful", "gold", "500"],
                                ["acquire_title_successful", "410452", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BLAWIN_XML_1_BTN", "trade_blawin"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BLAWIN_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BLAWIN_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BLAWIN_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "ETC_fountain_coin": {
            "A": {
                "FOUNTAIN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "FOUNTAIN", ""],
                                ["talk", "HEROES_STORYLINE_ETC_FOUNTAIN_COIN_XML_PHASE_A_TALK_FOUNTAIN_4", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ETC_FOUNTAIN_COIN_XML_PHASE_A_TALK_FOUNTAIN_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_ETC_FOUNTAIN_COIN_XML_PHASE_A_TALK_FOUNTAIN_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "gold", "1"],
                                ["talk", "HEROES_STORYLINE_ETC_FOUNTAIN_COIN_XML_PHASE_A_TALK_FOUNTAIN_2_BTN_21", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_2_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "FOUNTAIN", ""],
                                ["talk", "HEROES_STORYLINE_ETC_FOUNTAIN_COIN_XML_PHASE_A_TALK_FOUNTAIN_4", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_ETC_FOUNTAIN_COIN_XML_PHASE_A_TALK_FOUNTAIN_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_ETC_FOUNTAIN_COIN_XML_PHASE_A_TALK_FOUNTAIN_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "gold", "1"],
                                ["talk", "HEROES_STORYLINE_ETC_FOUNTAIN_COIN_XML_PHASE_A_TALK_FOUNTAIN_2_BTN_27", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_2_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "FOUNTAIN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "FOUNTAIN", ""],
                                ["telepathy", "HEROES_STORYLINE_ETC_FOUNTAIN_COIN_XML_PHASE_B_GOAL_1", ""],
                                ["talk", "HEROES_STORYLINE_ETC_FOUNTAIN_COIN_XML_PHASE_A_TALK_FOUNTAIN_5", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FOUNTAIN_XML_2_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Event_get_big_fish": {
            "A": {
                "AIDAN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "AIDAN", ""],
                                ["talk", "HEROES_STORYLINE_EVENT_GET_BIG_FISH_XML_PHASE_A_TALK_AIDAN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_EVENT_GET_BIG_FISH_XML_PHASE_A_TALK_AIDAN_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AIDAN_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Event_get_fish": {
            "A": {
                "GERENS1": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_EVENT_GET_FISH_XML_PHASE_A_TALK_GERENS1_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_EVENT_GET_FISH_XML_PHASE_A_TALK_GERENS1_2", ""],
                                ["talk", "HEROES_STORYLINE_EVENT_GET_FISH_XML_PHASE_A_TALK_GERENS1_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["reveal_storyline_successful", "Event_get_big_fish", ""],
                                ["talk", "HEROES_STORYLINE_EVENT_GET_FISH_XML_PHASE_A_TALK_GERENS1_4", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_4_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Event_get_fish_first": {
            "A": {
                "GERENS1": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_EVENT_GET_FISH_FIRST_XML_PHASE_A_TALK_GERENS1_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_EVENT_GET_FISH_FIRST_XML_PHASE_A_TALK_GERENS1_12", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_EVENT_GET_FISH_FIRST_XML_PHASE_A_TALK_GERENS1_10_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_EVENT_GET_FISH_FIRST_XML_PHASE_A_TALK_GERENS1_11_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_EVENT_GET_FISH_FIRST_XML_PHASE_A_TALK_GERENS1_13", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_quest_successful", "quest_fishing_yignach", ""],
                                ["talk", "HEROES_STORYLINE_EVENT_GET_FISH_FIRST_XML_PHASE_A_TALK_GERENS1_6", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_4_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "GERENS1": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_EVENT_GET_FISH_FIRST_XML_PHASE_B_TALK_GERENS1_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "fish_normal_carp", "1"],
                                ["talk", "HEROES_STORYLINE_EVENT_GET_FISH_FIRST_XML_PHASE_B_TALK_GERENS1_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "Event_get_fish", ""],
                                ["complete_storyline_successful", "Event_get_fish_first", ""],
                                ["give_item_successful", "gold", "700"],
                                ["acquire_title_successful", "410130", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_4_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Event_lvl40_premiere": {
            "A": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_EVENT_LVL40_PREMIERE_XML_PHASE_A_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_EVENT_LVL40_PREMIERE_XML_PHASE_A_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["notice_title_successful", "410354", ""],
                                ["talk", "HEROES_STORYLINE_EVENT_LVL40_PREMIERE_XML_PHASE_A_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Event_lvl40_premiere", ""],
                                ["acquire_title_successful", "410354", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "GuidePlay_1_SkillTrain": {
            "A": {
                "TI": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "TI", ""],
                                ["newbie_step", "enable_newbie_step", ""],
                                ["reserve_tuto", "SailingMapDialog", ""],
                                ["reserve_tuto", "QuickQuestDialog", ""],
                                ["reserve_tuto", "EyeTargetTestPane", ""],
                                ["reserve_tuto", "DressRoomShoppingCartDialog", ""],
                                ["reserve_tuto", "DressRoomDyeDialogEditRight", ""],
                                ["reserve_tuto", "DressRoomSkillDialog", ""],
                                ["talk", "HEROES_STORYLINE_GUIDEPLAY_1_SKILLTRAIN_XML_PHASE_A_TALK_TI_1", ""],
                                ["change_npc", "TI", "normal_smile"],
                                ["talk", "HEROES_STORYLINE_GUIDEPLAY_1_SKILLTRAIN_XML_PHASE_A_TALK_TI_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Guild_create": {
            "A": {
                "CEARA": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "CEARA", ""],
                                ["talk", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_CEARA_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_CEARA_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
                "SOLDIER_ROCHEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SOLDIER_ROCHEST", ""],
                                ["talk", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_ROCHEST_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_5_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_9_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1,
                            script: [
                                ["talk", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_10", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_11_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_14_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_12", ""],
                                ["telepathy", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_TELEPATHY_1", ""],
                                ["talk", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_13", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["delete_storyline_successful", "Guild_create", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "SOLDIER_ROCHEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SOLDIER_ROCHEST", ""],
                                ["talk", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_ROCHEST_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_5_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_9_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_6", ""],
                                ["talk", "HEROES_STORYLINE_GUILD_CREATE_XML_PHASE_A_TALK_SOLDIER_ROCHEST_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["take_item_successful", "gold", "300000"],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_SOLDIER_ROCHEST_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Hardcore_Niflheimr": {
            "A": {
                "ANNEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "ANNEST", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["talk", "HEROES_STORYLINE_HARDCORE_NIFLHEIMR_XML_PHASE_A_TALK_ANNEST_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_HARDCORE_NIFLHEIMR_XML_PHASE_A_TALK_ANNEST_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HARDCORE_NIFLHEIMR_XML_PHASE_A_TALK_ANNEST_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_HARDCORE_NIFLHEIMR_XML_PHASE_A_TALK_ANNEST_4", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_quest_successful", "quest_hardcore_dungeon_01", ""],
                                ["talk", "HEROES_STORYLINE_HARDCORE_NIFLHEIMR_XML_PHASE_A_TALK_ANNEST_5", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_4_BTN", "Event_daily_dungeon_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "ANNEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "ANNEST", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["talk", "HEROES_STORYLINE_HARDCORE_NIFLHEIMR_XML_PHASE_B_TALK_ANNEST_1", ""],
                                ["talk", "HEROES_STORYLINE_HARDCORE_NIFLHEIMR_XML_PHASE_B_TALK_ANNEST_3", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_4_BTN", "Event_daily_dungeon_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ANNEST_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Hardcore_shop": {
            "A": {
                "AILIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "AILIE", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "gemstone_ruby_tuto5", "1"],
                                ["give_item_successful", "gemstone_ruby_1_tuto5", "1"],
                                ["give_item_successful", "bracelet_tuto[GEMSTONEINFO:2;0,QUALITY:(2)]", "1"],
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_4", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_6", ""],
                                ["start_ui_tuto", "6", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_7_BLANK", ""],
                                ["change_npc", "AILIE", ""],
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_8", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "AILIE", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_B_TALK_AILIE_1", ""],
                                ["telepathy", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_B_TALK_AILIE_TELEPATHY_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_8_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "AILIE", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "gemstone_ruby_tuto5", "1"],
                                ["give_item_successful", "gemstone_ruby_1_tuto5", "1"],
                                ["give_item_successful", "bracelet_tuto[GEMSTONEINFO:2;0,QUALITY:(2)]", "1"],
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_4", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_6", ""],
                                ["start_ui_tuto", "6", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_7_BLANK", ""],
                                ["change_npc", "AILIE", ""],
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_A_TALK_AILIE_8", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "AILIE", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "bracelet_tuto", "1"],
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_B_TALK_AILIE_4", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Hardcore_shop", ""],
                                ["give_item_successful", "randomitem_tuto_bracelet", "1"],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_8_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "AILIE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "AILIE", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "bracelet_tuto", "1"],
                                ["talk", "HEROES_STORYLINE_HARDCORE_SHOP_XML_PHASE_B_TALK_AILIE_4", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Hardcore_shop", ""],
                                ["give_item_successful", "randomitem_tuto_bracelet", "1"],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_8_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_3_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_4_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_AILIE_XML_5_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Quick_quest_guide": {
            "A": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_QUICK_QUEST_GUIDE_XML_PHASE_A_TALK_STRANGECAT_4", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_QUICK_QUEST_GUIDE_XML_PHASE_A_TALK_STRANGECAT_5", ""],
                                ["telepathy", "HEROES_STORYLINE_QUICK_QUEST_GUIDE_XML_PHASE_A_TALK_STRANGECAT_TELEPATHY_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Quick_quest_guide", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "S0NT_99_CutScene": {
            "A": {
                "SOLDIER": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SOLDIER", ""],
                                ["talk", "HEROES_STORYLINE_S0NT_99_CUTSCENE_XML_PHASE_A_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["exe_console", "leave_building", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "S2E00_99_Morvan_CutSence": {
            "A": {
                "SAILOR": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SAILOR", ""],
                                ["talk", "HEROES_STORYLINE_S2E00_99_MORVAN_CUTSENCE_XML_PHASE_A_1", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S2E00_99_MORVAN_CUTSENCE_XML_PHASE_A_2_BLANK", ""],
                                ["change_npc", "SAILOR", ""],
                                ["talk", "HEROES_STORYLINE_S2E00_99_MORVAN_CUTSENCE_XML_PHASE_A_3_SAILOR", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["exe_console", "leave_building", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "S2E01_ADD_bithek_business": {
            "A": {
                "BITHEK": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BITHEK", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_XML_PHASE_A_TALK_BITHEK_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "tuto_belt_spiritinjection", "1"],
                                ["give_item_successful", "tuto_spirit_injection_lvl1", "1"],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_XML_PHASE_A_TALK_BITHEK_4", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_XML_PHASE_A_TALK_BITHEK_5_BLANK", ""],
                                ["start_ui_tuto", "24", ""],
                                ["change_npc", "BITHEK", ""],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_XML_PHASE_A_TALK_BITHEK_6", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "BITHEK", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_XML_PHASE_B_TALK_BITHEK_12", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "tuto_belt_spiritinjection", "1"],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_XML_PHASE_B_TALK_BITHEK_14", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "S2E01_ADD_bithek_business", ""],
                                ["give_item_successful", "gold", "61000"],
                                ["give_item_successful", "randomitem_tuto_spiritInjection", "1"],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_1_BTN", "spiritinjection"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_4_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "S2E01_ADD_bithek_business_slot": {
            "A": {
                "BITHEK": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BITHEK", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "....", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_21", ""],
                                ["clear_button", "", ""],
                                ["add_button", "....", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_4", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_22", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_23", ""],
                                ["set_bg", "tip_spiritInjection_slot_01.jpg", "-1x-1x50x0"],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_8", ""],
                                ["set_bg", "tip_spiritInjection_slot_02.jpg", "-1x-1x50x0"],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_9", ""],
                                ["set_bg", "tip_spiritInjection_slot_04.jpg", "-1x-1x100x0"],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_3", ""],
                                ["set_bg", "tip_spiritInjection_slot_03.jpg", "-1x-1x-100x0"],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_6", ""],
                                ["set_bg", "tip_spiritInjection_slot_05_new.jpg", "-1x-1x300x0"],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_7", ""],
                                ["set_bg", "tip_spiritInjection_slot_06.jpg", "-1x-1x-200x-50"],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_13", ""],
                                ["set_bg", "tip_spiritInjection_slot_07.jpg", "-1x-1x250x-100"],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_14", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_15", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_16_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_18_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_S2E01_ADD_BITHEK_BUSINESS_SLOT_XML_PHASE_A_TALK_BITHEK_17", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "S2E01_ADD_bithek_business_slot", ""],
                                ["give_item_successful", "gold", "3000"],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_1_BTN", "spiritinjection"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BITHEK_XML_4_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "S3NB_arisha_whip_mastery": {
            "A": {
                "MARREC": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_S3NB_ARISHA_WHIP_MASTERY_XML_PHASE_A_TALK_MARREC_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_S3NB_ARISHA_WHIP_MASTERY_XML_PHASE_A_TALK_MARREC_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "whip_provide", "1"],
                                ["talk", "HEROES_STORYLINE_S3NB_ARISHA_WHIP_MASTERY_XML_PHASE_A_TALK_MARREC_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "S3NB_arisha_whip_mastery", ""],
                                ["acquire_title_successful", "421194", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_1_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_MARREC_XML_4_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "S4E12_M01_Story": {
            "A": {
                "SOLDIER_ROCHEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SOLDIER_ROCHEST", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["exe_console", "force_start_touch soundscape_off", ""],
                                ["exe_console", "force_start_touch trigger_npc_bgm_stop", ""],
                                ["play_se_talk", "Env.amb.ortel.outdoor", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "4_19.dds", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_1_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["exe_console", "show_flashlight 50", ""],
                                ["play_se", "pr.effect_earthquake", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_2", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_3_MEER_BERBE", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MILLED_GROWN", ""],
                                ["change_npc", "REMU", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_5_REMU", ""],
                                ["change_npc", "KIAHN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_6_KIAHN", ""],
                                ["change_npc", "RIEL", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_7_RIEL", ""],
                                ["exe_console", "show_flashlight 50", ""],
                                ["play_se", "Player.Magic.Healing_Cast", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_8", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_9_BRYN_BERBE", ""],
                                ["change_npc", "RIEL", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_10_RIEL", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_11_BRYN_BERBE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_12_BLANK", ""],
                                ["play_se", "Env.Relationship.Walk.01", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_13", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg_loading", "09b.dds", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_14", ""],
                                ["exe_console", "show_flashlight 10", ""],
                                ["play_se", "effect.erg.get_instant_headling_erg", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_15_MEER_BERBE", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_16_BRYN_BERBE", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_17_MILLED_GROWN", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_18_BRYN_BERBE", ""],
                                ["change_npc", "RIEL", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_19_RIEL", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_20_BRYN_BERBE", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_21_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["play_se", "Env.open.door.slowly", ""],
                                ["play_se_talk", "Env.Guildhouse.bgm.berbe.inn", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg_loading", "4_18.dds", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_22_BLANK", ""],
                                ["play_se", "Env.Relationship.Walk.01", ""],
                                ["change_npc", "RIEL", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_23_RIEL", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_24_BRYN_BERBE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_25_BLANK", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_26_MILLED_GROWN", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_27_MEER_BERBE", ""],
                                ["change_npc", "SEREUHA", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_28_SEREUHA", ""],
                                ["change_npc", "KIAHN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_29_KIAHN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_30_BLANK", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_31_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_32", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_33_MILLED_GROWN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_34_BLANK", ""],
                                ["play_se", "UI.HistoryBook.next", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_35", ""],
                                ["change_npc", "RIEL", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_36_RIEL", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_37_MILLED_GROWN", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_38_MEER_BERBE", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_39_BRYN_BERBE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_40_BLANK", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_41_BRYN_BERBE", ""],
                                ["change_npc", "KIAHN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_42_KIAHN", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_43_BRYN_BERBE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_44_BLANK", ""],
                                ["play_se", "UI.HistoryBook.close", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_45", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_46_BRYN_BERBE", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_47_MILLED_GROWN", ""],
                                ["change_npc", "RIEL", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_48_RIEL", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_49_BLANK", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["play_se_talk", "bgm.fanaticism", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "bg_room_castle.dds", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_50", ""],
                                ["play_se", "Macha.Breath", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_51_MACHA", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_52_BLANK", ""],
                                ["exe_console", "show_red_flashlight 20", ""],
                                ["play_se", "effect.heart.beat", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_53_MACHA", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_54_BLANK", ""],
                                ["play_se", "Player.Common.Drink_Potion", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_55", ""],
                                ["exe_console", "show_red_flashlight 20", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_56", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_57_MACHA", ""],
                                ["change_npc", "SS_LV2_BALOR", "oneeye"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_58_SS_LV2_BALOR", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_59_MACHA", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_60_BLANK", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_61_MACHA", ""],
                                ["change_npc", "SS_LV2_BALOR", "oneeye"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_62_SS_LV2_BALOR", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_63_MACHA", ""],
                                ["change_npc", "SS_LV2_BALOR", "oneeye"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_64_SS_LV2_BALOR", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_65_MACHA", ""],
                                ["change_npc", "SS_LV2_BALOR", "oneeye"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_62_SS_LV2_BALOR", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_66_MACHA", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_67_BLANK", ""],
                                ["change_npc", "SS_LV2_BALOR", "oneeye"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_68_SS_LV2_BALOR", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_69_MACHA", ""],
                                ["change_npc", "SS_LV2_BALOR", "oneeye"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_62_SS_LV2_BALOR", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_70_MACHA", ""],
                                ["change_npc", "SS_LV2_BALOR", "oneeye"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_62_SS_LV2_BALOR", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_71_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_bg_maintained", "", ""],
                                ["clear_bg", "", ""],
                                ["clear_bg_loading", "", ""],
                                ["play_se_talk", "void.2s", ""],
                                ["exe_console", "force_start_touch break", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "SOLDIER_ROCHEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SOLDIER_ROCHEST", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["exe_console", "force_start_touch soundscape_off", ""],
                                ["exe_console", "force_start_touch trigger_npc_bgm_stop", ""],
                                ["play_se_talk", "Env.amb.ortel.underground", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "03i_farming.dds", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_1_BLANK", ""],
                                ["play_se", "Siete.Weakpoint.Break", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_2_SIETE", ""],
                                ["play_se", "Vampire.RoyalGuard.Pierce", ""],
                                ["change_npc", "SOLEHR", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_3_SOLEHR", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_4_SIETE", ""],
                                ["play_se", "Siete.Throw.Smoke", ""],
                                ["exe_console", "show_flashlight 10", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_5_BLANK", ""],
                                ["change_npc", "SOLEHR", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_6_SOLEHR", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_7_SIETE", ""],
                                ["exe_console", "show_red_flashlight 10", ""],
                                ["play_se", "Hit.Sou.Stab.Normal", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_8_BLANK", ""],
                                ["change_npc", "SOLEHR", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_62_SS_LV2_BALOR", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_9_BLANK", ""],
                                ["play_se", "Hit.Sou.Stab.Strong", ""],
                                ["change_npc", "SOLEHR", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_10_SOLEHR", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_11_BLANK", ""],
                                ["change_npc", "SOLEHR", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_12_SOLEHR", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_13_BLANK", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "13c_from_13d.dds", ""],
                                ["play_se_talk", "Env.amb.rain", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_14", ""],
                                ["play_se", "cs.ep8story_effe_thunder", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_15", ""],
                                ["play_se", "Player.Sou.QuickReady", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_16", ""],
                                ["change_npc", "QUESTION", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_17_QUESTION", ""],
                                ["play_se", "Player.Sou.QuickOff", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_18_BLANK", ""],
                                ["play_se_talk", "Env.Guildhouse.bgm.berbe.inn", ""],
                                ["set_bg_loading", "bg_room2.dds", ""],
                                ["play_se", "UI.Cloth.Pick", ""],
                                ["change_npc", "S3EP8_CLAIRE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_19_S3EP8_CLAIRE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_20_BLANK", ""],
                                ["change_npc", "S3EP8_CLAIRE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_21_S3EP8_CLAIRE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M01_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_22_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "S4E12_M02_Story", ""],
                                ["complete_storyline_successful", "S4E12_M01_Story", ""],
                                ["give_item_successful", "gold", "57000"],
                                ["clear_bg_maintained", "", ""],
                                ["clear_bg_loading", "", ""],
                                ["clear_bg", "", ""],
                                ["play_se_talk", "void.2s", ""],
                                ["exe_console", "force_start_touch break", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "S4E12_M02_Story": {
            "A": {
                "SOLDIER_ROCHEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SOLDIER_ROCHEST", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["exe_console", "force_start_touch soundscape_off", ""],
                                ["exe_console", "force_start_touch trigger_npc_bgm_stop", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "u01.dds", ""],
                                ["play_se_talk", "Env.Guildhouse.bgm.berbe", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_1_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_2", ""],
                                ["change_npc", "NOLWENN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_3_NOLWENN", ""],
                                ["change_npc", "MORGANT", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "NOLWENN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_5_NOLWENN", ""],
                                ["change_npc", "MORGANT", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_6_MORGANT", ""],
                                ["change_npc", "NOLWENN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_7_NOLWENN", ""],
                                ["change_npc", "MORGANT", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_8_MORGANT", ""],
                                ["change_npc", "NOLWENN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_9_NOLWENN", ""],
                                ["change_npc", "MORGANT", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_10_MORGANT", ""],
                                ["change_npc", "NOLWENN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_11_NOLWENN", ""],
                                ["change_npc", "MORGANT", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_12_BLANK", ""],
                                ["play_se", "Env.s2_startcut.gone", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_13", ""],
                                ["change_npc", "QUESTION", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_14_QUESTION", ""],
                                ["change_npc", "NOLWENN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "QUESTION", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_15_QUESTION", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_16_BLANK", ""],
                                ["change_npc", "NOLWENN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_17_NOLWENN", ""],
                                ["change_npc", "QUESTION", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_18_QUESTION", ""],
                                ["change_npc", "ENOK", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_19_ENOK", ""],
                                ["change_npc", "NOLWENN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_20_NOLWENN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_21_BLANK", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "bg_tarata_castle_01.dds", ""],
                                ["play_se_talk", "Env.amb.ortel.indoor", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_22", ""],
                                ["play_se", "Env.open.door.slowly", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_23", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_24_RUDEREK", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_25_MILLED_GROWN", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_26_RUDEREK", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_27_BLANK", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_28_MILLED_GROWN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_29_BLANK", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_30_RUDEREK", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_31_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_32_BLANK", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_33_RUDEREK", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_34_BRYN_BERBE", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_35_RUDEREK", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_36_BRYN_BERBE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_37_BLANK", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_38_BRYN_BERBE", ""],
                                ["change_npc", "RIEL", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_39_RIEL", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_40_BRYN_BERBE", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_41_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_42_BLANK", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "bg_room2.dds", ""],
                                ["play_se_talk", "Env.Guildhouse.bgm.heroes.room", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_43", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_44_BLANK", ""],
                                ["change_npc", "REMU", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_45_BLANK", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_46_MILLED_GROWN", ""],
                                ["change_npc", "S3EP8_CLAIRE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_47_S3EP8_CLAIRE", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_48_MILLED_GROWN", ""],
                                ["change_npc", "S3EP8_CLAIRE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_49_S3EP8_CLAIRE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_50_BLANK", ""],
                                ["change_npc", "S3EP8_CLAIRE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_51_S3EP8_CLAIRE", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_52_MILLED_GROWN", ""],
                                ["change_npc", "S3EP8_CLAIRE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_53_S3EP8_CLAIRE", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_54_MILLED_GROWN", ""],
                                ["change_npc", "S3EP8_CLAIRE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_55_S3EP8_CLAIRE", ""],
                                ["change_npc", "REMU", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_56_MILLED_GROWN", ""],
                                ["change_npc", "S3EP8_CLAIRE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_57_S3EP8_CLAIRE", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_58_MILLED_GROWN", ""],
                                ["change_npc", "REMU", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_59_REMU", ""],
                                ["change_npc", "S3EP8_CLAIRE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_60_S3EP8_CLAIRE", ""],
                                ["change_npc", "REMU", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_61_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_bg_maintained", "", ""],
                                ["clear_bg", "", ""],
                                ["clear_bg_loading", "", ""],
                                ["play_se_talk", "void.2s", ""],
                                ["exe_console", "force_start_touch break", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "SOLDIER_ROCHEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SOLDIER_ROCHEST", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["exe_console", "force_start_touch soundscape_off", ""],
                                ["exe_console", "force_start_touch trigger_npc_bgm_stop", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "bg_night.dds", ""],
                                ["play_se_talk", "Env.amb.flower.wind", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_1_BLANK", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_2_BLANK", ""],
                                ["play_se", "Env.Relationship.Walk.01", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_3", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_4_MARREC", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_5_BLANK", ""],
                                ["change_npc", "CEARA", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_6_CEARA", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_7_MARREC", ""],
                                ["change_npc", "CEARA", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_8_MARREC", ""],
                                ["change_npc", "CEARA", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_9_CEARA", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_10_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_11_MARREC", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_12_MEER_BERBE", ""],
                                ["change_npc", "CEARA", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_13_CEARA", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_14_MEER_BERBE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_15_BLANK", ""],
                                ["change_npc", "CEARA", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_16_CEARA", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_17_MARREC", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_18_BLANK", ""],
                                ["play_se_talk", "Env.Guildhouse.bgm.meer", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_19", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_20_MARREC", ""],
                                ["play_se", "Player.Sou.QuickReady", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_21_BLANK", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_22_MARREC", ""],
                                ["change_npc", "CEARA", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_23_CEARA", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_24_SIETE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_25_BLANK", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_26_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_27_MEER_BERBE", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_28_SIETE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_29_BLANK", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "bg_room2.dds", ""],
                                ["play_se_talk", "Env.Guildhouse.bgm.startstory", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_30", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_31_RUDEREK", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_32_SIETE", ""],
                                ["change_npc", "SEREUHA", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_33_SEREUHA", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_34_SIETE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_35_BLANK", ""],
                                ["change_npc", "BARAX", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_36_BARAX", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_37_MEER_BERBE", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_38_SIETE", ""],
                                ["change_npc", "SEREUHA", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "BARAX", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_39_BARAX", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_40_SIETE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_41_BLANK", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_42_MILLED_GROWN", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_43_SIETE", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_44_MILLED_GROWN", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_45_SIETE", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_46_MILLED_GROWN", ""],
                                ["change_npc", "KIAHN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_47_KIAHN", ""],
                                ["change_npc", "CEARA", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_48_BLANK", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_49_SIETE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_50_BLANK", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_51_BRYN_BERBE", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_52_MEER_BERBE", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_53_BRYN_BERBE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_54_BLANK", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_55_RUDEREK", ""],
                                ["change_npc", "SIETE", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_56_SIETE", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_57_RUDEREK", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_58_BLANK", ""],
                                ["play_se", "UI.Chain.Pick", ""],
                                ["change_npc", "LORD_AHASHEN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_59_LORD_AHASHEN", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_60_RUDEREK", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_61_MILLED_GROWN", ""],
                                ["play_se_talk", "Env.Guildhouse.bgm.s2.cutscene", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_62", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_63_BLANK", ""],
                                ["change_npc", "LORD_AHASHEN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_64_LORD_AHASHEN", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_90_MILLED_GROWN", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_66_RUDEREK", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_67_MILLED_GROWN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_68_BLANK", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_69_RUDEREK", ""],
                                ["change_npc", "LORD_AHASHEN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_70_RUDEREK", ""],
                                ["change_npc", "BARAX", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_71_BARAX", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_72_BLANK", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_73_RUDEREK", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_41_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_74", ""],
                                ["change_npc", "MARREC", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_75_MARREC", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_76_BLANK", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_77_RUDEREK", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_78_BRYN_BERBE", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_79_MEER_BERBE", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_80_RUDEREK", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_81_MILLED_GROWN", ""],
                                ["change_npc", "KIAHN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_82_KIAHN", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_83_MILLED_GROWN", ""],
                                ["change_npc", "LORD_AHASHEN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_84_LORD_AHASHEN", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_85_MILLED_GROWN", ""],
                                ["change_npc", "LORD_AHASHEN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_MORGANT", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_86_MILLED_GROWN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_87_BLANK", ""],
                                ["change_npc", "RUDEREK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_88_RUDEREK", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M02_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_89_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["reveal_storyline_successful", "S4E12_M03_Story", ""],
                                ["complete_storyline_successful", "S4E12_M02_Story", ""],
                                ["give_item_successful", "gold", "57000"],
                                ["clear_bg_maintained", "", ""],
                                ["clear_bg_loading", "", ""],
                                ["clear_bg", "", ""],
                                ["play_se_talk", "void.2s", ""],
                                ["exe_console", "force_start_touch break", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "S4E12_M03_Story": {
            "A": {
                "SOLDIER_ROCHEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SOLDIER_ROCHEST", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["exe_console", "force_start_touch soundscape_off", ""],
                                ["exe_console", "force_start_touch trigger_npc_bgm_stop", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "black.dds", ""],
                                ["play_se_talk", "Env.amb.ortel.indoor", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_1_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_2", ""],
                                ["change_npc", "SOLEHR", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_3_SOLEHR", ""],
                                ["change_npc", "ENOK", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_4_ENOK", ""],
                                ["change_npc", "SOLEHR", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_5_SOLEHR", ""],
                                ["change_npc", "ENOK", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_6_ENOK", ""],
                                ["change_npc", "SOLEHR", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_7_SOLEHR", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_8_BLANK", ""],
                                ["change_npc", "ENOK", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_9_ENOK", ""],
                                ["change_npc", "SOLEHR", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_10_SOLEHR", ""],
                                ["change_npc", "ENOK", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_11_ENOK", ""],
                                ["change_npc", "SOLEHR", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_12_SOLEHR", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_13_BLANK", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "12c.dds", ""],
                                ["play_se_talk", "Env.Guildhouse.bgm.startstory", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_14", ""],
                                ["change_npc", "S3EP8_MORRIGHAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_15_S3EP8_MORRIGHAN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_16_BLANK", ""],
                                ["change_npc", "CICHOL", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_17_CICHOL", ""],
                                ["change_npc", "S3EP8_MORRIGHAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_18_S3EP8_MORRIGHAN", ""],
                                ["change_npc", "CICHOL", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_19_CICHOL", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_20_BLANK", ""],
                                ["change_npc", "S3EP8_MORRIGHAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_21_S3EP8_MORRIGHAN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_A_TALK_SOLDIER_ROCHEST_22_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_bg_maintained", "", ""],
                                ["clear_bg", "", ""],
                                ["clear_bg_loading", "", ""],
                                ["play_se_talk", "void.2s", ""],
                                ["exe_console", "force_start_touch break", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "SOLDIER_ROCHEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SOLDIER_ROCHEST", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["exe_console", "force_start_touch soundscape_off", ""],
                                ["exe_console", "force_start_touch trigger_npc_bgm_stop", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "bg_night.dds", ""],
                                ["play_se_talk", "Env.Relationship.battle", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_1_BLANK", ""],
                                ["play_se", "Env.s3ep10_arrowstorm", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_2", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_3_MILLED_GROWN", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_4_MEER_BERBE", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_5_MILLED_GROWN", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_6_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_7_BLANK", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg_loading", "07b.dds", ""],
                                ["play_se_talk", "Env.amb.ortel.underground", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_8", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_9_MILLED_GROWN", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_10_BRYN_BERBE", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg_loading", "12a.dds", ""],
                                ["play_se_talk", "Env.amb.ortel.underground", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_11_BLANK", ""],
                                ["exe_console", "show_flashlight 50", ""],
                                ["play_se", "pr.effect_earthquake", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_12", ""],
                                ["change_npc", "KIAHN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_13_KIAHN", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_14_BRYN_BERBE", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_15_MILLED_GROWN", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_16_BRYN_BERBE", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_17_MILLED_GROWN", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg_loading", "black.dds", ""],
                                ["play_se_talk", "Env.amb.wboss02.mapsound.02", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_18_BLANK", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_19_BRYN_BERBE", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_20_MEER_BERBE", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_21_BRYN_BERBE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_22_BLANK", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_23_BRYN_BERBE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_24_BLANK", ""],
                                ["exe_console", "show_flashlight 50", ""],
                                ["play_se", "Env.totalwar.Break.01", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_97", ""],
                                ["change_npc", "SEREUHA", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_26_SEREUHA", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_27_BLANK", ""],
                                ["change_npc", "KIAHN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_28_KIAHN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_98_BLANK", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_30_MILLED_GROWN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_31_BLANK", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_32_LUCIAN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_33_BLANK", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_34_LUCIAN", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_35_MILLED_GROWN", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_36_LUCIAN", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_37_BRYN_BERBE", ""],
                                ["play_se", "Env.totalwar.Break.01", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_38_BLANK", ""],
                                ["play_se", "Player.Sou.QuickOff", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_39", ""],
                                ["play_se", "Player.Sou.QuickSet", ""],
                                ["change_npc", "KIAHN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_28_KIAHN", ""],
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_40_BRYN", ""],
                                ["change_npc", "SEREUHA", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_28_KIAHN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_41_BLANK", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_42_LUCIAN", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_43_BRYN_BERBE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_44_BLANK", ""],
                                ["play_se", "Env.Relationship.Walk.01", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_45", ""],
                                ["play_se_talk", "Env.Guildhouse.bgm.s2.cutscene", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_46_BRYN_BERBE", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_47_LUCIAN", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_48_BRYN_BERBE", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_49_LUCIAN", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_50_MILLED_GROWN", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_51_LUCIAN", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_99_MILLED_GROWN", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_53_LUCIAN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_54_BLANK", ""],
                                ["change_npc", "SOLDIER_EX", "nameonly"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_55_SOLDIER_EX", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_56_LUCIAN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_57_BLANK", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_58_LUCIAN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_59_BLANK", ""],
                                ["play_se", "Env.Relationship.Walk.01", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_100", ""],
                                ["exe_console", "show_red_flashlight 10", ""],
                                ["play_se", "effect.heart.beat", ""],
                                ["change_npc", "SOLDIER_EX", "nameonly"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_61_SOLDIER_EX", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_62_MILLED_GROWN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_63_BLANK", ""],
                                ["exe_console", "show_red_flashlight 10", ""],
                                ["play_se", "effect.heart.beat", ""],
                                ["change_npc", "SOLDIER_EX", "nameonly"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_64_SOLDIER_EX", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_65_LUCIAN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_66_BLANK", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_67_MILLED_GROWN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_68_BLANK", ""],
                                ["change_npc", "SOLDIER_EX", "nameonly"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_69_SOLDIER_EX", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_70_MILLED_GROWN", ""],
                                ["change_npc", "SOLDIER_EX", "nameonly"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_71_SOLDIER_EX", ""],
                                ["play_se", "UI.Leather.Pick", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_72_BLANK", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_73_BRYN_BERBE", ""],
                                ["change_npc", "MEER_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_74_MEER_BERBE", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_75_BRYN_BERBE", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_76_BLANK", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_77_LUCIAN", ""],
                                ["change_npc", "KIAHN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_28_KIAHN", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_78_LUCIAN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_79_BLANK", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_80_LUCIAN", ""],
                                ["change_npc", "SEREUHA", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_81_SEREUHA", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_82_BLANK", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_83_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_84", ""],
                                ["change_npc", "LUCIAN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_85_LUCIAN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_86_BLANK", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_6_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_87_MILLED_GROWN", ""],
                                ["play_se", "Env.Relationship.Walk.01", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_28_KIAHN", ""],
                                ["play_se", "Env.Relationship.Walk.01", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_88", ""],
                                ["play_se", "Env.Relationship.Walk.01", ""],
                                ["exe_console", "scaleform_fade_in 2", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "bg_room_castle.dds", ""],
                                ["play_se_talk", "Env.Guildhouse.bgm.queen", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_89", ""],
                                ["change_npc", "MILLED_GROWN", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_90_MILLED_GROWN", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_91_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_92", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_93_BLANK", ""],
                                ["change_npc", "ENOK", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_28_KIAHN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_94_BLANK", ""],
                                ["play_se", "Env.S3EP8.curse", ""],
                                ["change_npc", "ENOK", "story"],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_95_ENOK", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S4E12_M03_STORY_XML_PHASE_B_TALK_SOLDIER_ROCHEST_96_BLANK", ""],
                                ["clear_bg_maintained", "", ""],
                                ["clear_bg", "", ""],
                                ["clear_bg_loading", "", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["give_quest_successful", "quest_s4_ep12_lucian", ""],
                                ["play_se_talk", "void.2s", ""],
                                ["exe_console", "force_start_touch break", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "S5NT_24_bryn_enchant": {
            "A": {
                "BRYN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_A_TALK_BRYN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_A_TALK_BRYN_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "enchant_elixir_lvl2[BIND:1]", "1"],
                                ["give_item_successful", "tuto_enchant_item", "1"],
                                ["give_item_successful", "enchant_scroll_tuto[PREFIX:explosive_tuto]", "1"],
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_A_TALK_BRYN_4", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_C_TALK_BRYN_7_BLANK", ""],
                                ["start_ui_tuto", "5", ""],
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_C_TALK_BRYN_8", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_B_TALK_BRYN_5", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_B_TALK_BRYN_11", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_B_TALK_BRYN_12", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "BRYN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_B_TALK_BRYN_5", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_B_TALK_BRYN_7", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "tuto_enchant_item", "1"],
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_B_TALK_BRYN_8", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_B_TALK_BRYN_9_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_B_TALK_BRYN_10", ""],
                                ["talk", "HEROES_STORYLINE_S5NT_24_BRYN_ENCHANT_XML_PHASE_B_TALK_BRYN_13", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "S5NT_24_bryn_enchant", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "SP_expert_skill": {
            "A": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_A_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_B_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_B_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_B_TALK_STRANGECAT_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_B_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_4_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_6_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_8_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_10_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "D": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_D_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_4_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_6_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_8_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_10_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_D_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_4_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_6_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_8_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_C_TALK_STRANGECAT_10_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 4,
                            script: [
                                ["talk", "HEROES_STORYLINE_SP_EXPERT_SKILL_XML_PHASE_D_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "SP_start_product": {
            "A": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_3_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_3_BTN_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_3_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1,
                            script: [
                                ["talk", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_4_BTN_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_4_BTN_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_4_BTN_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 1,
                            script: [
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_C1_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_A_TALK_STRANGECAT_4_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_C1_TALK_STRANGECAT_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_C2_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_C2_TALK_STRANGECAT_2_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_C2_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_C3_TALK_STRANGECAT_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_C2_TALK_STRANGECAT_3_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_C2_TALK_STRANGECAT_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_SP_START_PRODUCT_XML_PHASE_C3_TALK_STRANGECAT_3", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "SP_start_product", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "SuicideSquad_LV4_M01_intro": {
            "A": {
                "SOLDIER_ROCHEST": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SOLDIER_ROCHEST", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["exe_console", "force_start_touch soundscape_off", ""],
                                ["exe_console", "force_start_touch trigger_npc_bgm_stop", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "black.dds", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV4_M01_INTRO_XML_PHASE_A_TALK_SOLDIER_ROCHEST_1_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "SuicideSquad_M04_Pulldown": {
            "A": {
                "BERBHE_SQUAD": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BERBHE_SQUAD", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_M04_PULLDOWN_XML_PHASE_A_TALK_BERBHE_SQUAD_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_M04_PULLDOWN_XML_PHASE_A_TALK_BERBHE_SQUAD_2", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_M04_PULLDOWN_XML_PHASE_A_TALK_BERBHE_SQUAD_3_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "life_potion_lvl4[BIND:1]", "50"],
                                ["give_item_successful", "phoenix_feather_gift[BIND:1]", "3"],
                                ["exe_console", "scaleform_show_element InventoryDialog", ""],
                                ["exe_console", "scaleform_show_element SuicideSquadRewardDialog", ""],
                                ["start_ui_tuto", "23", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_M04_PULLDOWN_XML_PHASE_A_TALK_BERBHE_SQUAD_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_quest_successful", "quest_suicide_neamhain", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_M04_PULLDOWN_XML_PHASE_A_TALK_BERBHE_SQUAD_1", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_3_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "SuicideSquad_lv2_M03_SecondMoon": {
            "A": {
                "BRYN_BERBE": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN_BERBE", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["set_bg", "s3ep9_moon2.jpg", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_1_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["change_npc", "BRYN_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_2", ""],
                                ["change_npc", "MEER_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_3_MEER_BERBE", ""],
                                ["change_npc", "BRYN_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_4", ""],
                                ["change_npc", "MEER_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_5_MEER_BERBE", ""],
                                ["change_npc", "BRYN_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_6", ""],
                                ["change_npc", "MEER_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_7_MEER_BERBE", ""],
                                ["change_npc", "BRYN_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_8", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_9_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["change_npc", "MEER_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_10_MEER_BERBE", ""],
                                ["change_npc", "BRYN_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_11", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_12_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_13", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_14_BLANK", ""],
                                ["play_se", "Env.S3EP8.weapon", ""],
                                ["change_npc", "MEER_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_15_MEER_BERBE", ""],
                                ["change_npc", "BRYN_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_16", ""],
                                ["change_npc", "MEER_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_17_MEER_BERBE", ""],
                                ["change_npc", "BRYN_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_A_TALK_BRYN_BERBE_18", ""],
                                ["clear_bg", "", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["give_quest_successful", "quest_s3_ep9_story03", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_BERBE_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C": {
                "BLANK": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BLANK", ""],
                                ["exe_console", "force_start_touch freeze", ""],
                                ["set_bg", "black.jpg", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_C_1", ""],
                                ["change_npc", "MEER_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_C_2_MEER_BERBE", ""],
                                ["change_npc", "BRYN_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_C_3_BRYN_BERBE", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_C_4", ""],
                                ["change_npc", "MEER_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_C_5_MEER_BERBE", ""],
                                ["change_npc", "SS_LV2_BALOR", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_C_6_SS_LV2_BALOR", ""],
                                ["change_npc", "BRYN_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_C_7_BRYN_BERBE", ""],
                                ["change_npc", "SS_LV2_BALOR", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_C_8_SS_LV2_BALOR", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_C_9_BLANK", ""],
                                ["change_npc", "MEER_BERBE", ""],
                                ["talk", "{:name:}.", ""],
                                ["change_npc", "BRYN_BERBE", ""],
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_C_10_BRYN_BERBE", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_C_11_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_SUICIDESQUAD_LV2_M03_SECONDMOON_XML_PHASE_C_12", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["give_item_successful", "life_potion_lvl4[BIND:1]", "50"],
                                ["give_quest_successful", "quest_suicide_balor", ""],
                                ["reveal_storyline_successful", "SuicideSquad_lv2_M04_Reincarnation", ""],
                                ["complete_storyline_successful", "SuicideSquad_lv2_M03_SecondMoon", ""],
                                ["give_item_successful", "gold", "3000"],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ALELE_XML_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["return_to_town", "", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Tip_Enhance_Accessory": {
            "A": {
                "BRYN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_TIP_ENHANCE_ACCESSORY_XML_PHASE_A_TALK_BRYN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_ENHANCE_ACCESSORY_XML_PHASE_A_TALK_BRYN_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_ENHANCE_ACCESSORY_XML_PHASE_A_TALK_BRYN_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_ENHANCE_ACCESSORY_XML_PHASE_A_TALK_BRYN_4", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "FERGHUS": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "FERGHUS", ""],
                                ["talk", "HEROES_STORYLINE_TIP_ENHANCE_ACCESSORY_XML_PHASE_B_TALK_FERGHUS_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_ENHANCE_ACCESSORY_XML_PHASE_B_TALK_FERGHUS_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_ENHANCE_ACCESSORY_XML_PHASE_B_TALK_FERGHUS_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "tuto_enhance_accessory", "1"],
                                ["give_item_successful", "tuto_combine_material_sign_lv1_seal", "10"],
                                ["give_item_successful", "tuto_enhance_elixir", "1"],
                                ["give_item_successful", "tuto_cloth_lvl5", "1"],
                                ["talk", "HEROES_STORYLINE_TIP_ENHANCE_ACCESSORY_XML_PHASE_B_TALK_FERGHUS_4", ""],
                                ["exe_console", "scaleform_show_element EnhanceDialog_V2", ""],
                                ["exe_console", "scaleform_show_element InventoryDialog", ""],
                                ["start_ui_tuto", "16", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_ENHANCE_ACCESSORY_XML_PHASE_B_TALK_FERGHUS_5_BLANK", ""],
                                ["exe_console", "scaleform_hide_element EnhanceDialog_V2", ""],
                                ["exe_console", "scaleform_hide_element InventoryDialog", ""],
                                ["change_npc", "FERGHUS", ""],
                                ["talk", "HEROES_STORYLINE_TIP_ENHANCE_ACCESSORY_XML_PHASE_B_TALK_FERGHUS_6", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_1_BTN", "trade_ferghus"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_8_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_34_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_2_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C": {
                "BRYN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "BRYN", ""],
                                ["talk", "HEROES_STORYLINE_TIP_ENHANCE_ACCESSORY_XML_PHASE_C_TALK_BRYN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "tuto_enhance_accessory", "1"],
                                ["talk", "HEROES_STORYLINE_TIP_ENHANCE_ACCESSORY_XML_PHASE_C_TALK_BRYN_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Tip_Enhance_Accessory", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_41_BTN", "trade_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_42_BTN", "product_bryn"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_6_BTN", "enchant"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_BRYN_XML_TALK_BRYN_43_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Tip_Item_tunning_all": {
            "A": {
                "DIANANN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "DIANANN", ""],
                                ["talk", "HEROES_STORYLINE_TIP_ITEM_TUNNING_ALL_XML_PHASE_A_TALK_DIANANN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_ITEM_TUNNING_ALL_XML_PHASE_A_TALK_DIANANN_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_ITEM_TUNNING_ALL_XML_PHASE_A_TALK_DIANANN_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["set_bg", "black.jpg", ""],
                                ["change_npc", "DIANANN", "nameonly"],
                                ["talk", "HEROES_STORYLINE_TIP_ITEM_TUNNING_ALL_XML_PHASE_A_TALK_DIANANN_4", ""],
                                ["set_bg", "Tip_Item_tunning_all_01.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_ITEM_TUNNING_ALL_XML_PHASE_A_TALK_DIANANN_12", ""],
                                ["set_bg", "Tip_Item_tunning_all_02.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_ITEM_TUNNING_ALL_XML_PHASE_A_TALK_DIANANN_7", ""],
                                ["set_bg", "Tip_Item_tunning_all_03.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_ITEM_TUNNING_ALL_XML_PHASE_A_TALK_DIANANN_8", ""],
                                ["set_bg", "Tip_Item_tunning_all_04.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_ITEM_TUNNING_ALL_XML_PHASE_A_TALK_DIANANN_9", ""],
                                ["set_bg", "Tip_Item_tunning_all_05.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_ITEM_TUNNING_ALL_XML_PHASE_A_TALK_DIANANN_10", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_TIP_ITEM_TUNNING_ALL_XML_PHASE_A_TALK_DIANANN_11", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Tip_Item_tunning_all", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Tip_Mirage_Tower": {
            "A": {
                "SEREUHA": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SEREUHA", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "t02.dds", ""],
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_A_TALK_SEREUHA_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_A_TALK_SEREUHA_2", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_A_TALK_SEREUHA_3_BRYN_BERBE", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "SEREUHA": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SEREUHA", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_B_TALK_SEREUHA_1_BRYN_BERBE", ""],
                                ["telepathy", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_B_GOAL_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C": {
                "SEREUHA": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "SEREUHA", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "black.dds", ""],
                                ["change_npc", "ENOK", "story"],
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_C_TALK_SEREUHA_1_ENOK", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_C_TALK_SEREUHA_2_MACHA", ""],
                                ["change_npc", "ENOK", "story"],
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_C_TALK_SEREUHA_3_ENOK", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_C_TALK_SEREUHA_4_MACHA", ""],
                                ["change_npc", "ENOK", "story"],
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_C_TALK_SEREUHA_5_ENOK", ""],
                                ["change_npc", "MACHA", "wing"],
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_C_TALK_SEREUHA_6_MACHA", ""],
                                ["change_npc", "ENOK", "story"],
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_C_TALK_SEREUHA_7_ENOK", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_C_TALK_SEREUHA_8_BLANK", ""],
                                ["set_bg_loading", "t02.dds", ""],
                                ["change_npc", "BRYN_BERBE", "story"],
                                ["talk", "HEROES_STORYLINE_TIP_MIRAGE_TOWER_XML_PHASE_C_TALK_SEREUHA_9_BRYN_BERBE", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Tip_Mirage_Tower", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Tip_Shadow_Castle": {
            "A": {
                "ETHNILL": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "ETHNILL", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_1_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["exe_console", "stopsound", ""],
                                ["exe_console", "force_start_touch trigger_start_npc_bgm20", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_2", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_3", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_5", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_6_BLANK", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_7", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_8_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_9", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_10_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_11", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_12_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_13", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_14_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_15", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_16_BLANK", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_17", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_18_BLANK", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_19", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_20_BLANK", ""],
                                ["change_npc", "SCATHACH", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_21_SCATHACH", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_22", ""],
                                ["change_npc", "SCATHACH", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_23_SCATHACH", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_24", ""],
                                ["change_npc", "SCATHACH", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_25_SCATHACH", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_26", ""],
                                ["change_npc", "SCATHACH", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_27_SCATHACH", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_24", ""],
                                ["change_npc", "SCATHACH", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_28_SCATHACH", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_29_BLANK", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_24", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_30_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_31", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SHADOW_CASTLE_XML_PHASE_A_TALK_ETHNILL_32_BLANK", ""],
                                ["clear_bg_maintained", "", ""],
                                ["exe_console", "force_start_touch trigger_npc_bgm_stop", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Tip_Shadow_Castle", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Tip_WeeklyRaid": {
            "A": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_1_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["exe_console", "stopsound", ""],
                                ["exe_console", "force_start_touch trigger_start_npc_bgm20", ""],
                                ["set_bg", "black.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_4_BLANK", ""],
                                ["change_npc", "ETHNILL_QUESTION", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_5_ETHNILL_QUESTION", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_6_BLANK", ""],
                                ["change_npc", "ETHNILL_QUESTION", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_7_ETHNILL_QUESTION", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_15_ETHNILL", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_16_BLANK", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_17_ETHNILL", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_11_BLANK", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_18_ETHNILL", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_13_BLANK", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_14_ETHNILL", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "ETHNILL", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_A_TALK_STRANGECAT_1_BLANK", ""],
                                ["exe_console", "show_flashlight 50", ""],
                                ["set_bg", "tip_weeklyraid_01.jpg", ""],
                                ["play_se", "Player.Magic.Summon01", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_1", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_23", ""],
                                ["play_se", "Player.MagicArrow.Cast", ""],
                                ["set_bg", "black.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_3", ""],
                                ["exe_console", "show_flashlight 50", ""],
                                ["set_bg", "StartStory_Miul_01.jpg", ""],
                                ["change_npc", "ETHNILL", "nameonly"],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_4", ""],
                                ["set_bg", "StartStory_Miul_04.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_5", ""],
                                ["set_bg", "StartStory_Arisha_14.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_6", ""],
                                ["set_bg", "StartStory_Miul_15.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_7", ""],
                                ["exe_console", "show_flashlight 50", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_24", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_9_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_10", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_13", ""],
                                ["talk", "", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_14", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_15_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["clear_bg_maintained", "", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_loading", "black.dds", ""],
                                ["set_bg", "tip_weeklyraid_02.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_16", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_17_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["set_bg", "black.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_18", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_19_BLANK", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_XML_PHASE_B_TALK_ETHNILL_25", ""],
                                ["clear_bg", "", ""],
                                ["exe_console", "force_start_touch trigger_npc_bgm_stop", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Tip_WeeklyRaid", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_6_BTN", "weeklyraid_tutorial"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_4_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Tip_WeeklyRaid_02": {
            "A": {
                "ETHNILL": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "ETHNILL", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_1_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["exe_console", "stopsound", ""],
                                ["exe_console", "force_start_touch trigger_start_npc_bgm20", ""],
                                ["set_bg", "black.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_2", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_3", ""],
                                ["exe_console", "show_flashlight 50", ""],
                                ["set_bg", "tip_weeklyraid_01.jpg", ""],
                                ["play_se", "Player.Magic.Summon01", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_4_BLANK", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_5", ""],
                                ["play_se", "Player.MagicArrow.Cast", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_7_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_8", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_9_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_10", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_11_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_12", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_13_BLANK", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_14", ""],
                                ["clear_button", "", ""],
                                ["add_button", "....", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_02_XML_PHASE_A_TALK_ETHNILL_15", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_quest_successful", "quest_weekly_raid_fullmetal", ""],
                                ["clear_bg_maintained", "", ""],
                                ["exe_console", "force_start_touch trigger_npc_bgm_stop", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Tip_WeeklyRaid_02", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_6_BTN", "weeklyraid_tutorial"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_4_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Tip_WeeklyRaid_03": {
            "A": {
                "ETHNILL": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "ETHNILL", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_1_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["exe_console", "stopsound", ""],
                                ["exe_console", "force_start_touch trigger_start_npc_bgm20", ""],
                                ["set_bg_loading", "black.dds", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_2", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_3", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_4_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_5", ""],
                                ["clear_bg_maintained", "", ""],
                                ["exe_console", "show_flashlight 50", ""],
                                ["set_bg_loading", "black.dds", ""],
                                ["set_bg", "tip_weeklyraid_01.jpg", ""],
                                ["play_se", "Player.Magic.Summon01", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_6_BLANK", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_7", ""],
                                ["play_se", "Player.MagicArrow.Cast", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_8", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_9_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_10", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_11_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_12", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_13_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_14", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_15_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_16", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_17_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_03_XML_PHASE_A_TALK_ETHNILL_18", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_quest_successful", "quest_weekly_raid_medusa", ""],
                                ["clear_bg_loading", "", ""],
                                ["clear_bg_maintained", "", ""],
                                ["exe_console", "force_start_touch trigger_npc_bgm_stop", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Tip_WeeklyRaid_03", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_6_BTN", "weeklyraid_tutorial"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_4_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Tip_WeeklyRaid_04": {
            "A": {
                "ETHNILL": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "ETHNILL", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_04_XML_PHASE_A_TALK_ETHNILL_1_BLANK", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["exe_console", "stopsound", ""],
                                ["exe_console", "force_start_touch trigger_start_npc_bgm20", ""],
                                ["set_bg_loading", "black.dds", ""],
                                ["set_bg", "black.jpg", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_04_XML_PHASE_A_TALK_ETHNILL_2", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_04_XML_PHASE_A_TALK_ETHNILL_3", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_04_XML_PHASE_A_TALK_ETHNILL_4_BLANK", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_04_XML_PHASE_A_TALK_ETHNILL_5_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_04_XML_PHASE_A_TALK_ETHNILL_6", ""],
                                ["clear_bg_maintained", "", ""],
                                ["exe_console", "show_flashlight 50", ""],
                                ["set_bg_loading", "black.dds", ""],
                                ["set_bg", "tip_weeklyraid_01.jpg", ""],
                                ["play_se", "Player.Magic.Summon01", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_04_XML_PHASE_A_TALK_ETHNILL_7", ""],
                                ["change_npc", "ETHNILL", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_04_XML_PHASE_A_TALK_ETHNILL_8", ""],
                                ["play_se", "Player.MagicArrow.Cast", ""],
                                ["set_bg_maintained", "black.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_04_XML_PHASE_A_TALK_ETHNILL_9", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_WEEKLYRAID_04_XML_PHASE_A_TALK_ETHNILL_10_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_WEEKLYRAID_04_XML_PHASE_A_TALK_ETHNILL_11", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_quest_successful", "quest_weekly_raid_taros_hell", ""],
                                ["clear_bg_loading", "", ""],
                                ["clear_bg_maintained", "", ""],
                                ["exe_console", "force_start_touch trigger_npc_bgm_stop", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Tip_WeeklyRaid_04", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_6_BTN", "weeklyraid_tutorial"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_ETHNILL_XML_4_BTN", "endtalk_morvan"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Tip_quest_farming": {
            "A": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_4", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_5_BLANK", ""],
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_6", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_7_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_8", ""],
                                ["set_bg", "black.jpg", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_9_BLANK", ""],
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_10", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_11", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_12_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_QUEST_FARMING_XML_PHASE_A_TALK_STRANGECAT_13", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["give_quest_successful", "quest_s4_ep7_farming_04", ""],
                                ["give_quest_successful", "quest_s4_ep3_farming_03", ""],
                                ["give_quest_successful", "quest_s4_ep2_farming_02", ""],
                                ["give_quest_successful", "quest_s4_ep1_farming_01", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Tip_skill_enhance": {
            "A": {
                "DIANANN": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "DIANANN", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_A_TALK_DIANANN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_A_TALK_DIANANN_5", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "tuto_erg_crystal", "1"],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_A_TALK_DIANANN_6", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "skillenhance_tuto_cooltime_decrease_lv5", "1"],
                                ["give_item_successful", "skillenhance_tuto_use_spgauge_decrease_lv5", "1"],
                                ["give_item_successful", "skillenhance_tuto_use_stamina_decrease_lv5", "1"],
                                ["give_item_successful", "skillenhance_tuto_damage_factor_increase_lv5", "1"],
                                ["give_item_successful", "skillenhance_tuto_down_damage_increase_lv5", "1"],
                                ["give_item_successful", "skillenhance_tuto_cooltime_large_decrease_lv5", "1"],
                                ["start_ui_tuto", "7", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_A_TALK_DIANANN_7_BLANK", ""],
                                ["change_npc", "DIANANN", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_A_TALK_DIANANN_8", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", opensNewDialog: true, firesResult: true,
                            script: [
                                ["change_npc", "DIANANN", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_B_TALK_DIANANN_2", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_B_TALK_DIANANN_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "tuto_erg_crystal", "1"],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_B_TALK_DIANANN_4", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "skillenhance_tuto_cooltime_decrease_lv5", "1"],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_B_TALK_DIANANN_5", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "skillenhance_tuto_use_spgauge_decrease_lv5", "1"],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_B_TALK_DIANANN_6", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "skillenhance_tuto_use_stamina_decrease_lv5", "1"],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_B_TALK_DIANANN_7", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "skillenhance_tuto_damage_factor_increase_lv5", "1"],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_B_TALK_DIANANN_8", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "skillenhance_tuto_down_damage_increase_lv5", "1"],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_B_TALK_DIANANN_9", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "skillenhance_tuto_cooltime_large_decrease_lv5", "1"],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_B_TALK_DIANANN_10", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Tip_skill_enhance", ""],
                                ["give_item_successful", "randomitem_skillenhance_story_reward", "1"],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_10_BTN", "dianann_skill_enhance"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_23_BTN", "dianann_ItemChange"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_15_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_9_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "DIANANN", ""],
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_A_TALK_DIANANN_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_A_TALK_DIANANN_9", ""],
                                ["telepathy", "HEROES_STORYLINE_TIP_SKILL_ENHANCE_XML_PHASE_A_TALK_DIANANN_TELEPATHY_28", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_10_BTN", "dianann_skill_enhance"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_23_BTN", "dianann_ItemChange"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_15_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_DIANANN_XML_9_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "Tip_stamp": {
            "A": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["change_npc", "SEREUHA", ""],
                                ["talk", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_1_SEREUHA", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_2", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_3_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_4", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_5_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_14_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_6", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_7_BLANK", ""],
                                ["exe_console", "scaleform_show_element CharacterDialog", ""],
                                ["start_ui_tuto", "17", ""],
                                ["talk", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_8", ""],
                                ["exe_console", "scaleform_hide_element CharacterDialog", ""],
                                ["exe_console", "scaleform_hide_element CouponShopDialog", ""],
                                ["change_npc", "SEREUHA", ""],
                                ["talk", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_9_SEREUHA", ""],
                                ["set_bg", "tip_stamp_Renewal_01.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_10", ""],
                                ["set_bg", "tip_stamp_Renewal_02.jpg", ""],
                                ["talk", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_11", ""],
                                ["clear_bg", "", ""],
                                ["talk", "HEROES_STORYLINE_TIP_STAMP_XML_PHASE_A_TALK_STRANGECAT_19", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "Tip_stamp", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_TI_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "flashback_mode_start": {
            "A": {
                "STRANGECAT": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "STRANGECAT", ""],
                                ["talk", "HEROES_STORYLINE_FLASHBACK_MODE_START_XML_PHASE_A_TALK_STRANGECAT_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_FLASHBACK_MODE_START_XML_PHASE_A_TALK_STRANGECAT_2", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_2_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_26_BTN", "goldrandomboxevent_shop"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_8_BTN", "show_restore_items"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_CAT_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C": {
                "Flashback_altar": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "Flashback_altar", ""],
                                ["talk", "HEROES_STORYLINE_FLASHBACK_MODE_START_XML_PHASE_C_TALK_FLASHBACK_ALTAR_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_FLASHBACK_MODE_START_XML_PHASE_C_TALK_FLASHBACK_ALTAR_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["exe_console", "flashback_start S1_sorceress_calling", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_1_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_2_BTN", "flashback"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FLASHBACK_ALTAR_XML_3_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
        "geren_better": {
            "A": {
                "GERENS1": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_A_TALK_GERENS1_5", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_A_TALK_GERENS1_6_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_A_TALK_GERENS1_11", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_A_TALK_GERENS1_12_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_A_TALK_GERENS1_13", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["notice_title_successful", "410005", ""],
                                ["talk", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_A_TALK_GERENS1_14", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_4_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "B": {
                "FERGHUS": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "FERGHUS", ""],
                                ["talk", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_B_TALK_FERGHUS_1", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_B_TALK_FERGHUS_2_BTN", ""],
                            ],
                        },
                        {
                            ask: "BUTTON", pick: 0,
                            script: [
                                ["talk", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_B_TALK_FERGHUS_3", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["give_item_successful", "tuto_enhance_item", "1"],
                                ["give_item_successful", "tuto_enhance_stone_lv1", "3"],
                                ["give_item_successful", "tuto_enhance_elixir", "1"],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_B_TALK_FERGHUS_4_BLANK", ""],
                                ["change_npc", "FERGHUS", ""],
                                ["talk", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_B_TALK_FERGHUS_5", ""],
                                ["change_npc", "BLANK", ""],
                                ["talk", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_B_TALK_FERGHUS_6_BLANK", ""],
                                ["start_ui_tuto", "0", ""],
                                ["change_npc", "FERGHUS", ""],
                                ["talk", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_B_TALK_FERGHUS_7", ""],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_1_BTN", "trade_ferghus"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_8_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_34_BTN", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_FERGHUS_XML_TALK_FERGHUS_24_BTN_2_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
            "C": {
                "GERENS1": [
                    [
                        {
                            ask: "OPEN",
                            script: [
                                ["change_npc", "GERENS1", ""],
                                ["talk", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_B_TALK_GERENS1_2", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["talk", "HEROES_STORYLINE_GEREN_BETTER_XML_PHASE_C_TALK_GERENS1_1", ""],
                                ["has_server_command", "", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE",
                            script: [
                                ["take_item_successful", "tuto_enhance_item", "1"],
                                ["has_server_command", "last", ""],
                            ],
                        },
                        {
                            ask: "ADVANCE", firesResult: true,
                            script: [
                                ["complete_storyline_successful", "geren_better", ""],
                                ["give_item_successful", "gold", "500"],
                                ["acquire_title_successful", "410005", ""],
                                ["clear_button", "", ""],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_2_BTN", "select_story"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_3_BTN", "smalltalk"],
                                ["add_button", "HEROES_STORYLINE_DEFAULT_GERENS1_XML_4_BTN", "endtalk"],
                                ["finish_talk", "", ""],
                            ],
                        },
                    ],
                ],
            },
        },
    },
});
