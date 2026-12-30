/** @import { DressPointTable } from "../../Repos/Db3/Tables/DressPointTable.js" */
/** @import { AccountDressItemTable } from "../../Repos/Char/Tables/AccountDressItemTable.js" */

// the dress points of an account's items without expiry
export class DressPoints {
    static withCategories(points, itemClasses) {
        const categoryByClass = new Map(itemClasses.map(row => [row.item_class_key, row.category]));
        return points.filter(row => categoryByClass.get(row.item_class_key)).map(row => ({
            item_class_key: row.item_class_key,
            dress_category_key: categoryByClass.get(row.item_class_key),
            dress_point: row.dress_point,
        }));
    }

    /**
     * @param {AccountDressItemTable[]} items
     * @param {DressPointTable[]} dressPoints
     * @returns {Map<bigint, Map<string, number>>} char id -> dress category -> points
     */
    static ofChars(items, dressPoints) {
        const pointOf = new Map(dressPoints.map(row => [row.item_class_key, row]));
        const pointsOfChar = new Map();
        for (const item of items) {
            const point = pointOf.get(item.item_class_key);
            if (point === undefined) continue;
            if (!pointsOfChar.has(item.char_id)) pointsOfChar.set(item.char_id, new Map());
            const points = pointsOfChar.get(item.char_id);
            points.set(point.dress_category_key, (points.get(point.dress_category_key) ?? 0) + point.dress_point);
        }
        return pointsOfChar;
    }
}
