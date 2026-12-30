import { JsonText } from "../../Utils/JsonText.js";

export class ItemRows {
    static fromRow(row) {
        if (row == null || !Object.hasOwn(row, "valJson")) return row;
        const { valJson, ...fields } = row;
        return { ...fields, val: JsonText.parse(valJson) };
    }

    static fromRows(rows) {
        return rows.map(ItemRows.fromRow);
    }

    static toRow({ val, ...fields }) {
        return { ...fields, valJson: JsonText.stringify(val) };
    }
}
