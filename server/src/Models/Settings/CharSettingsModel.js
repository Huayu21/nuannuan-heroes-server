import { JsonText } from "../../Utils/JsonText.js";

export class CharSettingsModel {
    static fromRow(row) {
        if (row === null) return null;
        const { char_id, ui_option, keyBindingJson, consoleVariableJson, chatTabJson, noticeBoardOptionJson, friendOptionJson,
            quickQuestSettingJson, photoModePresetJson, postProcessingPresetJson, battleLookRuleJson } = row;
        return {
            char_id,
            ui_option,
            key_binding: JsonText.parse(keyBindingJson),
            console_variable: JsonText.parse(consoleVariableJson),
            chat_tab: JsonText.parse(chatTabJson),
            notice_board_option: JsonText.parse(noticeBoardOptionJson),
            friend_option: JsonText.parse(friendOptionJson),
            quick_quest_setting: JsonText.parse(quickQuestSettingJson),
            photo_mode_preset: JsonText.parse(photoModePresetJson),
            post_processing_preset: JsonText.parse(postProcessingPresetJson),
            battle_look_rule: JsonText.parse(battleLookRuleJson),
        };
    }

    static toJson(value) {
        return JsonText.stringify(value);
    }
}
