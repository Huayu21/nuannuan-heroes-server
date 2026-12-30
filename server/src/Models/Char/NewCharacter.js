import { BodyShape } from "./BodyShape.js";
import { ItemTab } from "../Item/ItemTab.js";
import { ItemsTable } from "../../Repos/Item/Tables/ItemsTable.js";
import { EquipSetsTable } from "../../Repos/Char/Tables/EquipSetsTable.js";
import { CharsTable } from "../../Repos/Char/Tables/CharsTable.js";
import { UsersHasCharsTable } from "../../Repos/User/Tables/UsersHasCharsTable.js";
import { CharsHasEquipSetsTable } from "../../Repos/Char/Tables/CharsHasEquipSetsTable.js";
import { CharsHasItemTabsTable } from "../../Repos/Char/Tables/CharsHasItemTabsTable.js";
import { LookOptions } from "./LookOptions.js";

const BASE_ITEM_CATEGORIES = { body: "BODYSHAPE", hair: "HAIR", eyebrow: "EYEBROW", inner: "INNERARMOR" };

const row = (Table, values) => Object.assign(new Table(), values);

// the rows of a new char; ids come from the database, so a row takes the ids of the rows inserted before it
export class NewCharacter {
    static baseItemCategories = BASE_ITEM_CATEGORIES;
    static LEVEL = 1;

    /**
     * the base items from the picked looks (vals); a body without body_shape gets the class's new body
     * @param {number} classId
     * @param {{ body: object, hair: object, eyebrow: object, inner: object }} looks
     * @returns {Record<"body" | "hair" | "eyebrow" | "inner", ItemsTable>}
     */
    static baseItems(classId, looks) {
        const vals = { ...looks, body: { body_shape: BodyShape.defaults(classId), ...looks.body } };
        return Object.fromEntries(Object.entries(BASE_ITEM_CATEGORIES).map(([name, category]) => [name, row(ItemsTable, { category, val: vals[name] })]));
    }

    /** @param {string} setName @returns {EquipSetsTable} */
    static equipSet(setName) {
        return row(EquipSetsTable, {
            set_name: setName,
            look_options: LookOptions.defaults(),
            quick_slots: {}, // no shortcut
        });
    }

    /**
     * @param {number} classId
     * @param {string} charName
     * @param {bigint} createdAt unix milliseconds
     * @param {Record<"body" | "hair" | "eyebrow" | "inner", bigint>} baseItemIds
     * @param {bigint} equipSetId the set in use
     * @param {LookOptions} lookOptions
     * @returns {CharsTable}
     */
    static char(classId, charName, createdAt, baseItemIds, equipSetId, lookOptions) {
        return row(CharsTable, {
            char_name: charName,
            class_id: classId,
            char_level: NewCharacter.LEVEL,
            exp: 0n,
            exp_today: 0,
            created_at: createdAt,
            vocation: -1, // none
            title_id: 0, // no title
            title_color_idx: -1, // no title colour
            free_title: "", // no free title
            equip_set_id: equipSetId,
            look_options: lookOptions,
            base_body_item_id: baseItemIds.body,
            base_hair_item_id: baseItemIds.hair,
            base_eyebrow_item_id: baseItemIds.eyebrow,
            base_inner_item_id: baseItemIds.inner,
            ap: 0,
            vocation_tp: 0,
            transform_gauge: 0,
            skill_enhance_points: 0,
            sp_skill_slots: {}, // no SP skill
            equipped_pattern_id: 0,
            summoned_pet_id: null,
            selected_mate_id: null,
            last_logout_at: null, // never logged out
            interaction_id: null,
            interaction_ends_at: null,
            interaction_emotion_id: null,
            interaction_progress: null,
            expedition_slot_no: null,
        });
    }

    /** @param {number} userId @param {bigint} charId @param {number} sortOrder after the account's chars @returns {UsersHasCharsTable} */
    static userChar(userId, charId, sortOrder) {
        return row(UsersHasCharsTable, { char_id: charId, user_id: userId, sort_order: sortOrder });
    }

    /** @param {bigint} charId @param {bigint[]} equipSetIds @returns {CharsHasEquipSetsTable[]} */
    static charEquipSets(charId, equipSetIds) {
        return equipSetIds.map((equipSetId, sortOrder) => row(CharsHasEquipSetsTable, { equip_set_id: equipSetId, char_id: charId, sort_order: sortOrder }));
    }

    /** @param {bigint} charId @returns {CharsHasItemTabsTable[]} */
    static charItemTabs(charId) {
        return ItemTab.alwaysOpenNos.map(tabNo => row(CharsHasItemTabsTable, { char_id: charId, tab_no: tabNo, expires_at: null }));
    }
}
