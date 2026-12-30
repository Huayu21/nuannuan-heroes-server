import { NpcTalkLinePools } from "./NpcTalkLinePools.js";

// The talks at the merc room places: the place -> its companion's talk, built by one rule (Lv0 only), in the shape of a bond place
// (BondTalkScripts). greeting and regreeting = the relationship menu under a line drawn from the greeting / regreeting pool;
// select_keyword = the keyword panel opened under a line drawn from the talk-start pool. The first greeting is the greeting; no keyword
// talk and no server command. endtalkSound = the sound of the end-talk button, spelled as the client names it.
// The puppy is not a companion: its own default script under a line drawn from its NpcTalkLinePools pools.

/** the value with every nested object and array frozen @template T @param {T} value @returns {T} */
const deepFrozen = value => {
    if (value !== null && typeof value === "object") {
        for (const nested of Object.values(value)) deepFrozen(nested);
        Object.freeze(value);
    }
    return value;
};

export class MercRoomTalks {
    static PUPPY_PLACE = "merc_room.puppy";
    static PUPPY = "MERCENARY_PUPPY";

    static COMPANIONS = deepFrozen({
        "merc_room.achel": {
            companion: "ACHEL",
            endtalkSound: "npc.achel.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_ACHEL_Lv0_greeting_1",
                "heroes_char_talk_ACHEL_Lv0_greeting_2",
                "heroes_char_talk_ACHEL_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_ACHEL_Lv0_regreeting_1", "heroes_char_talk_ACHEL_Lv0_regreeting_2"],
            talkStartPool: [
                "heroes_char_talk_ACHEL_Lv0_talk_start_1",
                "heroes_char_talk_ACHEL_Lv0_talk_start_2",
                "heroes_char_talk_ACHEL_Lv0_talk_start_3",
            ],
        },
        "merc_room.arisha": {
            companion: "ARISHA",
            endtalkSound: "npc.arisha.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_ARISHA_Lv0_greeting_1",
                "heroes_char_talk_ARISHA_Lv0_greeting_2",
                "heroes_char_talk_ARISHA_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_ARISHA_Lv0_regreeting_4", "heroes_char_talk_ARISHA_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_ARISHA_Lv0_talk_start_1",
                "heroes_char_talk_ARISHA_Lv0_talk_start_2",
                "heroes_char_talk_ARISHA_Lv0_talk_start_3",
            ],
        },
        "merc_room.bel": {
            companion: "BEL",
            endtalkSound: "npc.bel.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_BEL_Lv0_greeting_1",
                "heroes_char_talk_BEL_Lv0_greeting_2",
                "heroes_char_talk_BEL_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_BEL_Lv0_regreeting_4", "heroes_char_talk_BEL_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_BEL_Lv0_talk_start_1",
                "heroes_char_talk_BEL_Lv0_talk_start_2",
                "heroes_char_talk_BEL_Lv0_talk_start_3",
            ],
        },
        "merc_room.calia": {
            companion: "CALIA",
            endtalkSound: "npc.CALIA.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_CALIA_Lv0_greeting_1",
                "heroes_char_talk_CALIA_Lv0_greeting_2",
                "heroes_char_talk_CALIA_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_CALIA_Lv0_regreeting_1", "heroes_char_talk_CALIA_Lv0_regreeting_2"],
            talkStartPool: [
                "heroes_char_talk_CALIA_Lv0_talk_start_1",
                "heroes_char_talk_CALIA_Lv0_talk_start_2",
                "heroes_char_talk_CALIA_Lv0_talk_start_3",
            ],
        },
        "merc_room.czern": {
            companion: "CZERN",
            endtalkSound: "npc.czern.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_CZERN_Lv0_greeting_1",
                "heroes_char_talk_CZERN_Lv0_greeting_2",
                "heroes_char_talk_CZERN_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_CZERN_Lv0_regreeting_1", "heroes_char_talk_CZERN_Lv0_regreeting_2"],
            talkStartPool: [
                "heroes_char_talk_CZERN_Lv0_talk_start_1",
                "heroes_char_talk_CZERN_Lv0_talk_start_2",
                "heroes_char_talk_CZERN_Lv0_talk_start_3",
            ],
        },
        "merc_room.danah": {
            companion: "DANAH",
            endtalkSound: "npc.danah.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_DANAH_Lv0_greeting_1",
                "heroes_char_talk_DANAH_Lv0_greeting_2",
                "heroes_char_talk_DANAH_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_DANAH_Lv0_regreeting_1", "heroes_char_talk_DANAH_Lv0_regreeting_2"],
            talkStartPool: [
                "heroes_char_talk_DANAH_Lv0_talk_start_1",
                "heroes_char_talk_DANAH_Lv0_talk_start_2",
                "heroes_char_talk_DANAH_Lv0_talk_start_3",
            ],
        },
        "merc_room.delia": {
            companion: "DELIA",
            endtalkSound: "npc.delia.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_DELIA_Lv0_greeting_1",
                "heroes_char_talk_DELIA_Lv0_greeting_2",
                "heroes_char_talk_DELIA_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_DELIA_Lv0_regreeting_4", "heroes_char_talk_DELIA_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_DELIA_Lv0_talk_start_1",
                "heroes_char_talk_DELIA_Lv0_talk_start_2",
                "heroes_char_talk_DELIA_Lv0_talk_start_3",
            ],
        },
        "merc_room.evy": {
            companion: "EVY",
            endtalkSound: "npc.evy.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_EVY_Lv0_greeting_1",
                "heroes_char_talk_EVY_Lv0_greeting_2",
                "heroes_char_talk_EVY_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_EVY_Lv0_regreeting_4", "heroes_char_talk_EVY_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_EVY_Lv0_talk_start_1",
                "heroes_char_talk_EVY_Lv0_talk_start_2",
                "heroes_char_talk_EVY_Lv0_talk_start_3",
            ],
        },
        "merc_room.fiona": {
            companion: "FIONA",
            endtalkSound: "npc.fiona.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_FIONA_Lv0_greeting_1",
                "heroes_char_talk_FIONA_Lv0_greeting_2",
                "heroes_char_talk_FIONA_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_FIONA_Lv0_regreeting_4", "heroes_char_talk_FIONA_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_FIONA_Lv0_talk_start_1",
                "heroes_char_talk_FIONA_Lv0_talk_start_2",
                "heroes_char_talk_FIONA_Lv0_talk_start_3",
            ],
        },
        "merc_room.grimden": {
            companion: "GRIMDEN",
            endtalkSound: "npc.grimden.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_GRIMDEN_Lv0_greeting_1",
                "heroes_char_talk_GRIMDEN_Lv0_greeting_2",
                "heroes_char_talk_GRIMDEN_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_GRIMDEN_Lv0_regreeting_4", "heroes_char_talk_GRIMDEN_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_GRIMDEN_Lv0_talk_start_1",
                "heroes_char_talk_GRIMDEN_Lv0_talk_start_2",
                "heroes_char_talk_GRIMDEN_Lv0_talk_start_3",
            ],
        },
        "merc_room.hagie": {
            companion: "HAGIE",
            endtalkSound: "npc.hagie.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_HAGIE_Lv0_greeting_1",
                "heroes_char_talk_HAGIE_Lv0_greeting_2",
                "heroes_char_talk_HAGIE_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_HAGIE_Lv0_regreeting_4", "heroes_char_talk_HAGIE_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_HAGIE_Lv0_talk_start_1",
                "heroes_char_talk_HAGIE_Lv0_talk_start_2",
                "heroes_char_talk_HAGIE_Lv0_talk_start_3",
            ],
        },
        "merc_room.hurk": {
            companion: "HURK",
            endtalkSound: "npc.hurk.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_HURK_Lv0_greeting_1",
                "heroes_char_talk_HURK_Lv0_greeting_2",
                "heroes_char_talk_HURK_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_HURK_Lv0_regreeting_4", "heroes_char_talk_HURK_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_HURK_Lv0_talk_start_1",
                "heroes_char_talk_HURK_Lv0_talk_start_2",
                "heroes_char_talk_HURK_Lv0_talk_start_3",
            ],
        },
        "merc_room.kael": {
            companion: "KAEL",
            endtalkSound: "npc.kael.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_KAEL_Lv0_greeting_1",
                "heroes_char_talk_KAEL_Lv0_greeting_2",
                "heroes_char_talk_KAEL_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_KAEL_Lv0_regreeting_1", "heroes_char_talk_KAEL_Lv0_regreeting_2"],
            talkStartPool: [
                "heroes_char_talk_KAEL_Lv0_talk_start_1",
                "heroes_char_talk_KAEL_Lv0_talk_start_2",
                "heroes_char_talk_KAEL_Lv0_talk_start_3",
            ],
        },
        "merc_room.kalok": {
            companion: "KALOK",
            endtalkSound: "npc.kalok.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_KALOK_Lv0_greeting_1",
                "heroes_char_talk_KALOK_Lv0_greeting_2",
                "heroes_char_talk_KALOK_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_KALOK_Lv0_regreeting_4", "heroes_char_talk_KALOK_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_KALOK_Lv0_talk_start_1",
                "heroes_char_talk_KALOK_Lv0_talk_start_2",
                "heroes_char_talk_KALOK_Lv0_talk_start_3",
            ],
        },
        "merc_room.kay": {
            companion: "KAY",
            endtalkSound: "npc.kay.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_KAY_Lv0_greeting_1",
                "heroes_char_talk_KAY_Lv0_greeting_2",
                "heroes_char_talk_KAY_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_KAY_Lv0_regreeting_4", "heroes_char_talk_KAY_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_KAY_Lv0_talk_start_1",
                "heroes_char_talk_KAY_Lv0_talk_start_2",
                "heroes_char_talk_KAY_Lv0_talk_start_3",
            ],
        },
        "merc_room.latiya": {
            companion: "LATIYA",
            endtalkSound: "npc.latiya.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_LATIYA_Lv0_greeting_1",
                "heroes_char_talk_LATIYA_Lv0_greeting_2",
                "heroes_char_talk_LATIYA_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_LATIYA_Lv0_regreeting_1", "heroes_char_talk_LATIYA_Lv0_regreeting_2"],
            talkStartPool: [
                "heroes_char_talk_LATIYA_Lv0_talk_start_1",
                "heroes_char_talk_LATIYA_Lv0_talk_start_2",
                "heroes_char_talk_LATIYA_Lv0_talk_start_3",
            ],
        },
        "merc_room.lethita": {
            companion: "LETHITA",
            endtalkSound: "npc.lethita.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_LETHITA_Lv0_greeting_1",
                "heroes_char_talk_LETHITA_Lv0_greeting_2",
                "heroes_char_talk_LETHITA_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_LETHITA_Lv0_regreeting_4", "heroes_char_talk_LETHITA_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_LETHITA_Lv0_talk_start_1",
                "heroes_char_talk_LETHITA_Lv0_talk_start_2",
                "heroes_char_talk_LETHITA_Lv0_talk_start_3",
            ],
        },
        "merc_room.lethor": {
            companion: "LETHOR",
            endtalkSound: "npc.lethor.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_LETHOR_Lv0_greeting_1",
                "heroes_char_talk_LETHOR_Lv0_greeting_2",
                "heroes_char_talk_LETHOR_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_LETHOR_Lv0_regreeting_4", "heroes_char_talk_LETHOR_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_LETHOR_Lv0_talk_start_1",
                "heroes_char_talk_LETHOR_Lv0_talk_start_2",
                "heroes_char_talk_LETHOR_Lv0_talk_start_3",
            ],
        },
        "merc_room.letty": {
            companion: "LETTY",
            endtalkSound: "npc.letty.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_LETTY_Lv0_greeting_1",
                "heroes_char_talk_LETTY_Lv0_greeting_2",
                "heroes_char_talk_LETTY_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_LETTY_Lv0_regreeting_1", "heroes_char_talk_LETTY_Lv0_regreeting_2"],
            talkStartPool: [
                "heroes_char_talk_LETTY_Lv0_talk_start_1",
                "heroes_char_talk_LETTY_Lv0_talk_start_2",
                "heroes_char_talk_LETTY_Lv0_talk_start_3",
            ],
        },
        "merc_room.lumielle": {
            companion: "LUMIELLE",
            endtalkSound: "npc.LUMIELLE.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_LUMIELLE_Lv0_greeting_1",
                "heroes_char_talk_LUMIELLE_Lv0_greeting_2",
                "heroes_char_talk_LUMIELLE_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_LUMIELLE_Lv0_regreeting_1", "heroes_char_talk_LUMIELLE_Lv0_regreeting_2"],
            talkStartPool: [
                "heroes_char_talk_LUMIELLE_Lv0_talk_start_1",
                "heroes_char_talk_LUMIELLE_Lv0_talk_start_2",
                "heroes_char_talk_LUMIELLE_Lv0_talk_start_3",
            ],
        },
        "merc_room.lynn": {
            companion: "LYNN",
            endtalkSound: "npc.lynn.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_LYNN_Lv0_greeting_1",
                "heroes_char_talk_LYNN_Lv0_greeting_2",
                "heroes_char_talk_LYNN_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_LYNN_Lv0_regreeting_4", "heroes_char_talk_LYNN_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_LYNN_Lv0_talk_start_1",
                "heroes_char_talk_LYNN_Lv0_talk_start_2",
                "heroes_char_talk_LYNN_Lv0_talk_start_3",
            ],
        },
        "merc_room.miri": {
            companion: "MIRI",
            endtalkSound: "npc.miri.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_MIRI_Lv0_greeting_1",
                "heroes_char_talk_MIRI_Lv0_greeting_2",
                "heroes_char_talk_MIRI_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_MIRI_Lv0_regreeting_4", "heroes_char_talk_MIRI_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_MIRI_Lv0_talk_start_1",
                "heroes_char_talk_MIRI_Lv0_talk_start_2",
                "heroes_char_talk_MIRI_Lv0_talk_start_3",
            ],
        },
        "merc_room.miul": {
            companion: "MIUL",
            endtalkSound: "npc.miul.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_MIUL_Lv0_greeting_1",
                "heroes_char_talk_MIUL_Lv0_greeting_2",
                "heroes_char_talk_MIUL_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_MIUL_Lv0_regreeting_4", "heroes_char_talk_MIUL_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_MIUL_Lv0_talk_start_1",
                "heroes_char_talk_MIUL_Lv0_talk_start_2",
                "heroes_char_talk_MIUL_Lv0_talk_start_3",
            ],
        },
        "merc_room.neamhain": {
            companion: "NEAMHAIN",
            endtalkSound: "npc.neamhain.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_NEAMHAIN_Lv0_greeting_1",
                "heroes_char_talk_NEAMHAIN_Lv0_greeting_2",
                "heroes_char_talk_NEAMHAIN_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_NEAMHAIN_Lv0_regreeting_1", "heroes_char_talk_NEAMHAIN_Lv0_regreeting_2"],
            talkStartPool: [
                "heroes_char_talk_NEAMHAIN_Lv0_talk_start_1",
                "heroes_char_talk_NEAMHAIN_Lv0_talk_start_2",
                "heroes_char_talk_NEAMHAIN_Lv0_talk_start_3",
            ],
        },
        "merc_room.sanyaa": {
            companion: "SANYAA",
            endtalkSound: "npc.sanyaa.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_SANYAA_Lv0_greeting_1",
                "heroes_char_talk_SANYAA_Lv0_greeting_2",
                "heroes_char_talk_SANYAA_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_SANYAA_Lv0_regreeting_1", "heroes_char_talk_SANYAA_Lv0_regreeting_2"],
            talkStartPool: [
                "heroes_char_talk_SANYAA_Lv0_talk_start_1",
                "heroes_char_talk_SANYAA_Lv0_talk_start_2",
                "heroes_char_talk_SANYAA_Lv0_talk_start_3",
            ],
        },
        "merc_room.sou": {
            companion: "SOU",
            endtalkSound: "npc.sou.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_SOU_Lv0_greeting_1",
                "heroes_char_talk_SOU_Lv0_greeting_2",
                "heroes_char_talk_SOU_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_SOU_Lv0_regreeting_1", "heroes_char_talk_SOU_Lv0_regreeting_2"],
            talkStartPool: [
                "heroes_char_talk_SOU_Lv0_talk_start_1",
                "heroes_char_talk_SOU_Lv0_talk_start_2",
                "heroes_char_talk_SOU_Lv0_talk_start_3",
            ],
        },
        "merc_room.tessa": {
            companion: "TESSA",
            endtalkSound: "npc.tessa.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_TESSA_Lv0_greeting_1",
                "heroes_char_talk_TESSA_Lv0_greeting_2",
                "heroes_char_talk_TESSA_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_TESSA_Lv0_regreeting_1", "heroes_char_talk_TESSA_Lv0_regreeting_2"],
            talkStartPool: [
                "heroes_char_talk_TESSA_Lv0_talk_start_1",
                "heroes_char_talk_TESSA_Lv0_talk_start_2",
                "heroes_char_talk_TESSA_Lv0_talk_start_3",
            ],
        },
        "merc_room.vella": {
            companion: "VELLA",
            endtalkSound: "npc.vella.voice.endtalk.f1",
            greetingPool: [
                "heroes_char_talk_VELLA_Lv0_greeting_1",
                "heroes_char_talk_VELLA_Lv0_greeting_2",
                "heroes_char_talk_VELLA_Lv0_greeting_3",
            ],
            regreetingPool: ["heroes_char_talk_VELLA_Lv0_regreeting_4", "heroes_char_talk_VELLA_Lv0_regreeting_5"],
            talkStartPool: [
                "heroes_char_talk_VELLA_Lv0_talk_start_1",
                "heroes_char_talk_VELLA_Lv0_talk_start_2",
                "heroes_char_talk_VELLA_Lv0_talk_start_3",
            ],
        },
    });

    /** the button key of a companion's menu @param {string} companion @param {number} index */
    static _buttonKey(companion, index) {
        return `HEROES_STORYLINE_DEFAULT_${companion}_XML_${index}_BTN`;
    }

    /** a companion's relationship menu under a line drawn from the pool @param {{ companion: string, endtalkSound: string }} row @param {readonly string[]} pool */
    static _menuStep({ companion, endtalkSound }, pool) {
        const button = index => MercRoomTalks._buttonKey(companion, index);
        return {
            script: [
                ["change_npc", companion, ""],
                ["exe_console", "force_start_touch freeze", ""],
                ["change_npc", companion, "default"],
                ["talk", { choices: pool }, ""],
                ["clear_button", "", ""],
                ["add_button", button(1), "select_keyword"],
                ["add_button", button(2), "give_gift"],
                ["add_button", button(3), "select_story"],
                ["add_button", button(4), "endtalk_relationship"],
                ["add_button_sound", button(4), endtalkSound],
                ["finish_talk", "", ""],
            ],
        };
    }

    /** a companion's keyword panel under a line drawn from its talk-start pool @param {{ companion: string, endtalkSound: string, talkStartPool: readonly string[] }} row */
    static _keywordPanelStep({ companion, endtalkSound, talkStartPool }) {
        const button = index => MercRoomTalks._buttonKey(companion, index);
        return {
            script: [
                ["change_npc", companion, ""],
                ["client_cmd", "cc_npc_talk_open_keyword_panel", ""],
                ["change_npc", companion, "default"],
                ["talk", { choices: talkStartPool }, ""],
                ["clear_button", "", ""],
                ["add_button", button(5), "regreeting"],
                ["add_button", button(4), "endtalk_relationship"],
                ["add_button_sound", button(4), endtalkSound],
                ["finish_talk", "", ""],
            ],
        };
    }

    /** a companion's merc room talk as a bond place @param {{ companion: string, endtalkSound: string, greetingPool: readonly string[], regreetingPool: readonly string[], talkStartPool: readonly string[] }} row */
    static companionPlace(row) {
        const greeting = MercRoomTalks._menuStep(row, row.greetingPool);
        return {
            companion: row.companion,
            firstGreeting: greeting,
            commands: { greeting, regreeting: MercRoomTalks._menuStep(row, row.regreetingPool), select_keyword: MercRoomTalks._keywordPanelStep(row) },
            keywordTalks: {},
            serverCommands: {},
        };
    }

    /** the puppy's default script under a line drawn from the pool @param {readonly string[]} pool */
    static _puppyStep(pool) {
        const button = index => `HEROES_STORYLINE_DEFAULT_${MercRoomTalks.PUPPY}_XML_${index}_BTN`;
        return {
            script: [
                ["change_npc", MercRoomTalks.PUPPY, ""],
                ["exe_console", "force_start_touch freeze", ""],
                ["talk", { choices: pool }, ""],
                ["clear_button", "", ""],
                ["add_button", button(1), "trade_gift"],
                ["add_button", button(2), "summon_hero"],
                ["add_button", button(3), "select_story"],
                ["add_button", button(5), "endtalk"],
                ["finish_talk", "", ""],
            ],
        };
    }

    /** the puppy's merc room talk as a bond place: greeting and regreeting from its present pools */
    static puppyPlace() {
        const { greeting, regreeting } = NpcTalkLinePools.NPCS[MercRoomTalks.PUPPY].entries;
        const greetingStep = MercRoomTalks._puppyStep(greeting.present);
        return {
            companion: MercRoomTalks.PUPPY,
            firstGreeting: greetingStep,
            commands: { greeting: greetingStep, regreeting: MercRoomTalks._puppyStep(regreeting.present) },
            keywordTalks: {},
            serverCommands: {},
        };
    }

    static PLACES = deepFrozen({
        ...Object.fromEntries(Object.entries(MercRoomTalks.COMPANIONS).map(([placeId, row]) => [placeId, MercRoomTalks.companionPlace(row)])),
        [MercRoomTalks.PUPPY_PLACE]: MercRoomTalks.puppyPlace(),
    });
}
