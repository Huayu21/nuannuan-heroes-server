import { JsonText } from "../../Utils/JsonText.js";

const CHARACTER_JSON_FIELDS = ["sp_skill_slots", "look_options"];
const EQUIPMENT_JSON_FIELDS = [
    "right_hand", "left_hand", "sub_weapon", "head", "upper", "lower", "hand", "leg", "rhod", "insignia", "right_finger",
    "left_finger", "earring", "belt", "charm", "artifact", "right_wrist", "left_wrist", "necklace", "look_options", "quick_slots",
];

export class CharacterRows {
    static fromRow(row) {
        if (row == null) return row;
        return Object.fromEntries(Object.entries(row).map(([key, value]) =>
            key.endsWith("Json") ? [key.slice(0, -4), JsonText.parse(value)] : [key, value]));
    }

    static fromRows(rows) {
        return rows.map(CharacterRows.fromRow);
    }

    static toCharRow(char) {
        return this._toRow(char, CHARACTER_JSON_FIELDS);
    }

    static toEquipSetRow(equipSet) {
        return this._toRow(equipSet, EQUIPMENT_JSON_FIELDS);
    }

    static toJson(value) {
        return JsonText.stringify(value);
    }

    static _toRow(row, fields) {
        const scalars = Object.entries(row).filter(([key]) => !fields.includes(key));
        const json = fields.map(key => [key + "Json", JsonText.stringify(row[key])]);
        return Object.fromEntries([...scalars, ...json]);
    }
}
