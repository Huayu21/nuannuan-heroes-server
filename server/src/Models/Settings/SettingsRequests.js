import { SettingsChatTabRequest } from "../Tags/Requests/SettingsChatTabRequest.js";
import { SettingsConsoleVariableRequest } from "../Tags/Requests/SettingsConsoleVariableRequest.js";
import { SettingsKeyBindingRequest } from "../Tags/Requests/SettingsKeyBindingRequest.js";
import { SettingsRequestsUiLayout } from "../Tags/Requests/SettingsRequestsUiLayout.js";
import { SettingsRequestsUiLayoutQuery } from "../Tags/Requests/SettingsRequestsUiLayoutQuery.js";
import { SettingsUiOptionRequest } from "../Tags/Requests/SettingsUiOptionRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// World c2s uploads of the client's settings (payload after the 16-byte token, starting with [01]); none is answered but the key
// bindings, and the UI layout query that asks for the stored layout
export class SettingsRequests {
    static TOKEN = Object.freeze({
        KEY_BINDING: SettingsKeyBindingRequest.GUID,
        CONSOLE_VARIABLE: SettingsConsoleVariableRequest.GUID,
        CHAT_TAB: SettingsChatTabRequest.GUID,
        UI_OPTION: SettingsUiOptionRequest.GUID,
        UI_LAYOUT: SettingsRequestsUiLayout.GUID,
        UI_LAYOUT_QUERY: SettingsRequestsUiLayoutQuery.GUID, // [01][str resolution]
    });

    /**
     * [token][01][i32 controlMode] L([i32 buttonCode][str command])
     * @param {Buffer} body
     * @returns {{ control_mode: number, bindings: { button_code: number, bound_command: string }[] }}
     */
    static keyBinding2(body) {
        const controlMode = body.readInt32BE(17);
        let { value: count, end: at } = WorldWire.readCp(body, 21);
        const bindings = [];
        for (let k = 0; k < count - 1; k++) {
            const buttonCode = body.readInt32BE(at);
            const { text, end } = WorldWire.readStr(body, at + 4);
            bindings.push({ button_code: buttonCode, bound_command: text });
            at = end;
        }
        SettingsRequests._atEnd(body, at, "key binding");
        return { control_mode: controlMode, bindings };
    }

    /** [token][01] L([str name][i32 value]) @param {Buffer} body @returns {Record<string, number>} */
    static consoleVariable2(body) {
        let { value: count, end: at } = WorldWire.readCp(body, 17);
        const variables = {};
        for (let k = 0; k < count - 1; k++) {
            const { text, end } = WorldWire.readStr(body, at);
            variables[text] = body.readInt32BE(end);
            at = end + 4;
        }
        SettingsRequests._atEnd(body, at, "console variable");
        return variables;
    }

    /**
     * [token][01] L([01][u32 channelType][u64 targetId][str tabName][str tabSubject][u16 generalNo])
     * @param {Buffer} body
     * @returns {{ channel_type: number, target_id: string, tab_name: string, tab_subject: string, general_no: number }[]}
     */
    static chatTab2(body) {
        let { value: count, end: at } = WorldWire.readCp(body, 17);
        const tabs = [];
        for (let k = 0; k < count - 1; k++) {
            const channelType = body.readUInt32BE(at + 1);
            const targetId = body.readBigUInt64BE(at + 5);
            const { text: tabName, end: afterName } = WorldWire.readStr(body, at + 13);
            const { text: tabSubject, end: afterSubject } = WorldWire.readStr(body, afterName);
            tabs.push({ channel_type: channelType, target_id: String(targetId), tab_name: tabName, tab_subject: tabSubject, general_no: body.readUInt16BE(afterSubject) });
            at = afterSubject + 2;
        }
        SettingsRequests._atEnd(body, at, "chat tab");
        return tabs;
    }

    /** [token][01][u64 charId][str json] @param {Buffer} body @returns {string} the JSON text verbatim */
    static uiOption2(body) {
        const { text, end } = WorldWire.readStr(body, 25);
        SettingsRequests._atEnd(body, end, "ui option");
        return text;
    }

    /** [token][01][str resolution][str xml] @param {Buffer} body @returns {string} the UIInfo document */
    static uiLayout2(body) {
        const { end: afterResolution } = WorldWire.readStr(body, 17);
        const { text, end } = WorldWire.readStr(body, afterResolution);
        SettingsRequests._atEnd(body, end, "ui layout");
        return text;
    }

    static _atEnd(body, at, name) {
        if (at !== body.length) throw new Error(`${name}: ${body.length - at} trailing bytes`);
    }
}
