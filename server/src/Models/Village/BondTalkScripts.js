// The companion talks of a bond: the place the talk opens at -> the companion's talk. firstGreeting = the greeting of a talk not yet open
// with the companion, its serverCommand the step the next server command runs (serverCommands[name]); commands[topic] = the step of a
// topic in the open talk; keywordTalks[keyword id] = the talk of a keyword with the keywords it lists; answersBefore = the bond answers
// sent before the step's dialog (COMPANIONS, KEYWORD_OFFERED, BOND).
export const BOND_ANSWER = Object.freeze({ COMPANIONS: "COMPANIONS", KEYWORD_OFFERED: "KEYWORD_OFFERED", BOND: "BOND" });

export const BOND_TALK_SCRIPTS = Object.freeze({
    places: {
        "merc_room.lumielle": {
            companion: "LUMIELLE",
            companionClass: 27,
            offeredKeyword: { keywordId: 900475, keywordState: 2 },
            firstGreeting: {
                script: [
                    ["change_npc", "LUMIELLE", ""],
                    ["exe_console", "force_start_touch freeze", ""],
                    ["has_server_command", "", ""],
                ],
                serverCommand: "first_greeting",
            },
            commands: {
                greeting: {
                    script: [
                        ["change_npc", "LUMIELLE", ""],
                        ["exe_console", "force_start_touch freeze", ""],
                        ["change_npc", "LUMIELLE", "default"],
                        ["play_se_talk", "Lumielle.Voice.Relationship.0.greeting.1", ""],
                        ["talk", "heroes_char_talk_LUMIELLE_Lv0_greeting_1", ""],
                        ["talk", "heroes_char_talk_LUMIELLE_Lv0_relationship_exp_check_0_20", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_1_BTN", "select_keyword"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_2_BTN", "give_gift"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_4_BTN", "endtalk_relationship"],
                        ["add_button_sound", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_4_BTN", "npc.LUMIELLE.voice.endtalk.f1"],
                        ["finish_talk", "", ""],
                    ],
                },
                select_keyword: {
                    script: [
                        ["change_npc", "LUMIELLE", ""],
                        ["client_cmd", "cc_npc_talk_open_keyword_panel", ""],
                        ["change_npc", "LUMIELLE", "default"],
                        ["play_se_talk", "Lumielle.Voice.Relationship.0.talk.start.2", ""],
                        ["talk", "heroes_char_talk_LUMIELLE_Lv0_talk_start_2", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_5_BTN", "regreeting"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_4_BTN", "endtalk_relationship"],
                        ["add_button_sound", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_4_BTN", "npc.LUMIELLE.voice.endtalk.f1"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            keywordTalks: {
                2: {
                    keywords: [2],
                    script: [
                        ["change_npc", "LUMIELLE", ""],
                        ["change_npc", "LUMIELLE", "smile"],
                        ["play_se_talk", "Lumielle.Voice.Relationship.1.talk.story.3", ""],
                        ["talk", "heroes_char_talk_LUMIELLE_Lv1_talk_story_3", ""],
                        ["has_server_command", "", ""],
                    ],
                    serverCommand: "keyword_exp_up",
                },
                900475: {
                    keywords: [2, 900475],
                    script: [
                        ["change_npc", "LUMIELLE", ""],
                        ["change_npc", "LUMIELLE", "normal"],
                        ["talk", "HEROES_STORYLINE_KEYWORD_LUMIELLE_XML_TALK_LUMIELLE_12", ""],
                        ["change_npc", "LUMIELLE", "smile"],
                        ["talk", "HEROES_STORYLINE_KEYWORD_LUMIELLE_XML_TALK_LUMIELLE_13", ""],
                        ["play_se", "Lumielle.Voice.interjection.haha.1-1", ""],
                        ["talk", "heroes_char_talk_LUMIELLE_Lv0_relationship_exp_up_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_1_BTN", "select_keyword"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_2_BTN", "give_gift"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_4_BTN", "endtalk_relationship"],
                        ["add_button_sound", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_4_BTN", "npc.LUMIELLE.voice.endtalk.f1"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
            serverCommands: {
                first_greeting: {
                    script: [
                        ["break_autoskip_after_next_talk", "", ""],
                        ["set_bg", "black.jpg", ""],
                        ["set_bg_loading", "t01_relationship.dds", ""],
                        ["exe_console", "force_start_touch trig_bgm_hero_off", ""],
                        ["play_se_talk", "Env.Guildhouse.bgm.guildhouse", ""],
                        ["change_npc", "BLANK", ""],
                        ["talk", "HEROES_STORYLINE_FIRSTGREETING_LUMIELLE_XML_TALK_LUMIELLE_1_BLANK", ""],
                        ["play_se", "Lumielle.Voice.Relationship.0.talk.story.1", ""],
                        ["change_npc", "LUMIELLE", ""],
                        ["talk", "HEROES_STORYLINE_FIRSTGREETING_LUMIELLE_XML_TALK_LUMIELLE_2", ""],
                        ["change_npc", "PLAYER_CHAR", ""],
                        ["talk", "HEROES_STORYLINE_FIRSTGREETING_LUMIELLE_XML_TALK_LUMIELLE_12_PLAYER_CHAR", ""],
                        ["change_npc", "BLANK", ""],
                        ["talk", "HEROES_STORYLINE_FIRSTGREETING_LUMIELLE_XML_TALK_LUMIELLE_4_BLANK", ""],
                        ["play_se", "Lumielle.Voice.interjection.haha.1-2", ""],
                        ["change_npc", "LUMIELLE", "smile"],
                        ["talk", "HEROES_STORYLINE_FIRSTGREETING_LUMIELLE_XML_TALK_LUMIELLE_5", ""],
                        ["change_npc", "BLANK", ""],
                        ["talk", "HEROES_STORYLINE_FIRSTGREETING_LUMIELLE_XML_TALK_LUMIELLE_6_BLANK", ""],
                        ["change_npc", "LUMIELLE", "nameonly"],
                        ["talk", "HEROES_STORYLINE_FIRSTGREETING_LUMIELLE_XML_TALK_LUMIELLE_7", ""],
                        ["play_se_talk", "void.2s", ""],
                        ["clear_bg_loading", "", ""],
                        ["exe_console", "force_start_touch trig_bgm_hero", ""],
                        ["has_server_command", "", ""],
                    ],
                    serverCommand: "relationship_menu",
                },
                relationship_menu: {
                    answersBefore: [BOND_ANSWER.COMPANIONS, BOND_ANSWER.KEYWORD_OFFERED, BOND_ANSWER.COMPANIONS],
                    script: [
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_1_BTN", "select_keyword"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_2_BTN", "give_gift"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_3_BTN", "select_story"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_4_BTN", "endtalk_relationship"],
                        ["add_button_sound", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_4_BTN", "npc.LUMIELLE.voice.endtalk.f1"],
                        ["finish_talk", "", ""],
                    ],
                },
                keyword_exp_up: {
                    answersBefore: [BOND_ANSWER.BOND],
                    script: [
                        ["talk", "heroes_char_talk_LUMIELLE_Lv0_relationship_exp_up_1", ""],
                        ["clear_button", "", ""],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_5_BTN", "regreeting"],
                        ["add_button", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_4_BTN", "endtalk_relationship"],
                        ["add_button_sound", "HEROES_STORYLINE_DEFAULT_LUMIELLE_XML_4_BTN", "npc.LUMIELLE.voice.endtalk.f1"],
                        ["finish_talk", "", ""],
                    ],
                },
            },
        },
    },
});
