import { ClassType } from "../Char/ClassType.js";
/** @import { GmCharClassTable } from "../../Repos/Char/Tables/GmCharClassTable.js" */
/** @import { GmCustomizeDefaultInfoTable } from "../../Repos/Db3/Tables/GmCustomizeDefaultInfoTable.js" */
/** @import { GmCustomizeTable } from "../../Repos/Item/Tables/GmCustomizeTable.js" */
/** @import { GmEquipItemInfoTable } from "../../Repos/Db3/Tables/GmEquipItemInfoTable.js" */
/** @import { GmEquipTable } from "../../Repos/Item/Tables/GmEquipTable.js" */
/** @import { GmItemClassInfoTable } from "../../Repos/Db3/Tables/GmItemClassInfoTable.js" */
/** @import { GmItemClassTable } from "../../Repos/Item/Tables/GmItemClassTable.js" */

const ITEM_NAME_TOKEN_PREFIX = "HEROES_ITEM_NAME_";
const CLASS_NAME_TOKEN_PREFIX = "GAMEUI_HEROES_NEWCHARACTERDIALOG_TYPE_";
const COLOR_COLUMNS = Object.freeze(["color1", "color2", "color3", "color4", "color5"]);
const AVATAR_PREFIX = /^avatar_/;

// What the GM tools know of the game: the rows of db3 and the game text turned into the zh-TW item classes and the char classes.
export class GmCatalog {
    /** UTF-16LE lines: <tabs>"TOKEN"<tab>"value", the separator is the last tab @param {Buffer} bytes @returns {Map<string, string>} */
    static textByTokenOf(bytes) {
        const unquoted = text => (text.startsWith('"') && text.endsWith('"') ? text.slice(1, -1) : text);
        const textByToken = new Map();
        for (const line of bytes.toString("utf16le").replace(/^﻿/, "").split("\n")) {
            const tab = line.lastIndexOf("\t");
            if (tab < 0) continue;
            const token = unquoted(line.slice(0, tab).trim());
            const value = unquoted(line.slice(tab + 1).trim());
            if (token && value) textByToken.set(token, value);
        }
        return textByToken;
    }

    /** @param {Map<string, string>} textByToken @returns {GmCharClassTable[]} in class id order */
    static charClassesOf(textByToken) {
        return Object.entries(ClassType).map(([classKey, classId]) => ({ class_id: classId, class_key: classKey, name: textByToken.get(CLASS_NAME_TOKEN_PREFIX + classKey.toUpperCase()) ?? null }));
    }

    /**
     * the first row of each class (the rows are the boot language's), named from the text; customize = the row of the class, or of
     * the class without avatar_
     * @param {{ equipItems: GmEquipItemInfoTable[], customizeDefaults: GmCustomizeDefaultInfoTable[], itemClasses: GmItemClassInfoTable[] }} rows
     * @param {Map<string, string>} textByToken
     * @returns {GmItemClassTable[]} in db3 order
     */
    static itemClassesOf({ equipItems, customizeDefaults, itemClasses }, textByToken) {
        const equipByClass = GmCatalog._firstRows(equipItems);
        const customizeByClass = GmCatalog._firstRows(customizeDefaults);
        return [...GmCatalog._firstRows(itemClasses).values()].map(row => ({
            item_class: row.item_class,
            category: row.category,
            name: textByToken.get(ITEM_NAME_TOKEN_PREFIX + row.item_class.toUpperCase()) ?? null,
            storage: row.storage,
            max_stack: row.max_stack,
            equip: GmCatalog._equipOf(equipByClass.get(row.item_class)),
            customize: GmCatalog._customizeOf(customizeByClass.get(row.item_class) ?? customizeByClass.get(row.item_class.replace(AVATAR_PREFIX, ""))),
        }));
    }

    static _firstRows(rows) {
        const rowByClass = new Map();
        for (const row of rows) if (!rowByClass.has(row.item_class)) rowByClass.set(row.item_class, row);
        return rowByClass;
    }

    /** @param {GmEquipItemInfoTable | undefined} row @returns {GmEquipTable | null} */
    static _equipOf(row) {
        if (row === undefined) return null;
        const enhanceType = row.enhance_type || null;
        return { max_durability: row.max_durability ?? 0, costume_type: row.costume_type ?? null, enhance_type: enhanceType };
    }

    /** @param {GmCustomizeDefaultInfoTable | undefined} row @returns {GmCustomizeTable | null} */
    static _customizeOf(row) {
        if (row === undefined) return null;
        return {
            colors: COLOR_COLUMNS.map(column => row[column] ?? 0), x: row.x ?? null, y: row.y ?? null, rotation: row.rotation ?? null, scale: row.scale ?? null,
            surface: row.surface ?? null, clip: row.clip ?? null, blend: row.blend ?? null,
        };
    }
}
