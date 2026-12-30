/** @import { Db, Trans } from "../Db/Db.js" */
/** @import { ItemsTable } from "./Tables/ItemsTable.js" */
/** @import { CharsHasItemsTable } from "./Tables/CharsHasItemsTable.js" */
/** @import { CharsHasItemTabsTable } from "../Char/Tables/CharsHasItemTabsTable.js" */
/** @import { UsersHasItemTabsTable } from "../User/Tables/UsersHasItemTabsTable.js" */
/** @import { HeldItemTable } from "./Tables/HeldItemTable.js" */
/** @import { InventoryRowTable } from "./Tables/InventoryRowTable.js" */
/** @import { ItemIdTable } from "./Tables/ItemIdTable.js" */
/** @import { SetItemTable } from "./Tables/SetItemTable.js" */
/** @import { WornItemTable } from "./Tables/WornItemTable.js" */
/** @import { WornPartTable } from "./Tables/WornPartTable.js" */
/** @import { UsersHasMallItemsTable } from "./Tables/UsersHasMallItemsTable.js" */
/** @import { OrnamentItemsTable } from "./Tables/OrnamentItemsTable.js" */
import { ItemRows } from "../../Models/Item/ItemRows.js";
import { AccountGold } from "../../Models/Wallet/AccountGold.js";

// what a char holds: its own items, and the gold row of its account (every char of the account holds the same row)
const CHAR_HELD_ITEMS = `(
    SELECT item_id, char_id, tab_no, slot_idx FROM chars_has_items
    UNION ALL
    SELECT ui.item_id, uc.char_id, ui.tab_no, ui.slot_idx
    FROM users_has_items ui
        JOIN users_has_chars uc ON uc.user_id = ui.user_id
    WHERE ui.tab_no = ${AccountGold.TAB_NO}
)`;
// the places of held items by item: a char's own items with the char, an account's gold row without one
const HELD_ITEM_PLACES = `(
    SELECT item_id, char_id, tab_no, slot_idx FROM chars_has_items
    UNION ALL
    SELECT item_id, NULL::bigint AS char_id, tab_no, slot_idx FROM users_has_items WHERE tab_no = ${AccountGold.TAB_NO}
)`;

// Items and who has them (chars, accounts, equipment sets, the account's mall storage).
export class ItemRepo {
    /** @param {Db} db the tables (items and who has them) */
    constructor(db) {
        this._db = db;
    }

    /** every stored item id, ascending @returns {Promise<ItemIdTable[]>} */
    async selectItemIdsAsync() {
        const sql = `
SELECT
    id
FROM items
ORDER BY id;
`;
        const { rows } = await this._db.queryAsync(sql);
        return rows;
    }

    /** @param {bigint} itemId @returns {Promise<ItemsTable | null>} */
    async selectItemAsync(itemId) {
        const sql = `
SELECT
    id,
    category,
    val
FROM items
WHERE
    id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [itemId]);
        return rows.length === 0 ? null : { id: rows[0].id, category: rows[0].category, valJson: rows[0].val };
    }

    /** @param {bigint[]} itemIds @returns {Promise<ItemsTable[]>} database order */
    async selectItemsAsync(itemIds) {
        const sql = `
SELECT
    id,
    category,
    val
FROM items
WHERE
    id = ANY($1);
`;
        const { rows } = await this._db.queryAsync(sql, [itemIds]);
        return rows.map(row => ({ id: row.id, category: row.category, valJson: row.val }));
    }

    /** @param {Trans} trans @param {ItemsTable} item id left undefined @returns {Promise<ItemsTable>} */
    async insertItemAsync(trans, item) {
        const sql = `
INSERT INTO items (
    category,
    val
)
VALUES ($1, $2)
RETURNING
    id,
    category,
    val;
`;
        const { rows } = await trans.queryAsync(sql, [item.category, item.valJson]);
        return { id: rows[0].id, category: rows[0].category, valJson: rows[0].val };
    }

    /** @param {Trans} trans @param {ItemsTable} item */
    async updateItemAsync(trans, item) {
        const sql = `
UPDATE items
SET
    category = $2,
    val = $3
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [item.id, item.category, item.valJson]);
    }

    /** the char's item rows, its account's gold row among them, by ascending item id @param {bigint} charId @returns {Promise<CharsHasItemsTable[]>} */
    async selectCharItemsAsync(charId) {
        const sql = `
SELECT
    item_id,
    char_id,
    tab_no,
    slot_idx
FROM ${CHAR_HELD_ITEMS} held
WHERE
    char_id = $1
ORDER BY item_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {Trans} trans @param {CharsHasItemsTable} charItem */
    async insertCharItemAsync(trans, charItem) {
        const sql = `
INSERT INTO chars_has_items (
    item_id,
    char_id,
    tab_no,
    slot_idx
)
VALUES ($1, $2, $3, $4);
`;
        await trans.queryAsync(sql, [charItem.item_id, charItem.char_id, charItem.tab_no, charItem.slot_idx]);
    }

    async selectCharItemsInTabAsync(trans, charIds, tabNo) {
        const sql = `
SELECT ci.char_id, ci.slot_idx, i.val AS "valJson"
FROM chars_has_items ci
JOIN items i ON i.id = ci.item_id
WHERE ci.char_id = ANY($1::bigint[]) AND ci.tab_no = $2;
`;
        const { rows } = await trans.queryAsync(sql, [charIds, tabNo]);
        return rows;
    }

    /**
     * the char's items of the class in the tab, by ascending id
     * @param {Db | Trans} trans @param {bigint} charId @param {number} tabNo @param {string} itemClassKey
     * @returns {Promise<ItemsTable[]>}
     */
    async selectCharItemsOfClassInTabAsync(trans, charId, tabNo, itemClassKey) {
        const sql = `
SELECT
    i.id,
    i.category,
    i.val
FROM chars_has_items ci
    JOIN items i ON i.id = ci.item_id
WHERE
    ci.char_id = $1
    AND ci.tab_no = $2
    AND i.val::json->>'item_class_key' = $3
ORDER BY i.id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, tabNo, itemClassKey]);
        return rows.map(row => ({ id: row.id, category: row.category, valJson: row.val }));
    }

    /**
     * the gold row of the char's account (users_has_items, the account gold tab); every account has one, a missing row is an error
     * @param {Db | Trans} trans @param {bigint} charId
     * @returns {Promise<ItemsTable>}
     */
    async selectAccountGoldAsync(trans, charId) {
        const sql = `
SELECT
    i.id,
    i.category,
    i.val
FROM users_has_chars uc
    JOIN users_has_items ui ON ui.user_id = uc.user_id
    JOIN items i ON i.id = ui.item_id
WHERE
    uc.char_id = $1
    AND ui.tab_no = $2
ORDER BY i.id
LIMIT 1;
`;
        const { rows } = await trans.queryAsync(sql, [charId, AccountGold.TAB_NO]);
        if (rows.length === 0) throw new Error(`the account of char ${charId} has no account gold row`);
        return { id: rows[0].id, category: rows[0].category, valJson: rows[0].val };
    }

    /**
     * an item of the account at the place (users_has_items)
     * @param {Trans} trans @param {{ item_id: bigint, user_id: number, tab_no: number, slot_idx: number }} userItem
     */
    async insertUserItemAsync(trans, userItem) {
        const sql = `
INSERT INTO users_has_items (
    item_id,
    user_id,
    tab_no,
    slot_idx
) VALUES (
    $1,
    $2,
    $3,
    $4
);
`;
        await trans.queryAsync(sql, [userItem.item_id, userItem.user_id, userItem.tab_no, userItem.slot_idx]);
    }

    /**
     * gold added to the account gold of the char's account up to AccountGold.MAX
     * @param {Trans} trans @param {bigint} charId @param {number} gold the gold to add
     * @returns {Promise<number>} the overflow: the gold that did not fit
     */
    async addGoldAsync(trans, charId, gold) {
        const held = ItemRows.fromRow(await this.selectAccountGoldAsync(trans, charId));
        // added = min(gold, max(0, account gold max - held gold)); overflow = gold - added
        const added = Math.min(gold, Math.max(0, AccountGold.MAX - held.val.quantity));
        if (added > 0) await this.updateItemAsync(trans, ItemRows.toRow({ ...held, val: { ...held.val, quantity: held.val.quantity + added } }));
        return gold - added;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasItemTabsTable[]>} */
    async selectCharItemTabsAsync(charId) {
        const sql = `
SELECT
    char_id,
    tab_no,
    expires_at
FROM chars_has_item_tabs
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {number} userId @returns {Promise<UsersHasItemTabsTable[]>} */
    async selectUserItemTabsAsync(userId) {
        const sql = `
SELECT
    user_id,
    tab_no,
    expires_at
FROM users_has_item_tabs
WHERE
    user_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        return rows;
    }

    /** @param {bigint[]} mailIds @returns {Promise<(ItemsTable & { mail_id: bigint })[]>} */
    async selectMailAttachmentsAsync(mailIds) {
        const sql = `
SELECT
    mi.mail_id,
    i.id,
    i.category,
    i.val AS "valJson"
FROM mails_has_items mi
    JOIN items i ON i.id = mi.item_id
WHERE
    mi.mail_id = ANY($1)
ORDER BY mi.mail_id, mi.sort_order;
`;
        const { rows } = await this._db.queryAsync(sql, [mailIds]);
        return rows;
    }

    /** the rows of held items in the order of itemIds @param {bigint[]} itemIds @returns {Promise<InventoryRowTable[]>} */
    async selectInventoryRowsAsync(itemIds) {
        const sql = `
SELECT
    i.id,
    i.category,
    i.val,
    ci.tab_no,
    ci.slot_idx,
    c.class_id,
    (
        SELECT
            bit_or(1 << s.set_tab)
        FROM (
            SELECT
                equip_set_id,
                (row_number() OVER (ORDER BY sort_order) - 1)::int AS set_tab
            FROM chars_has_equip_sets
            WHERE
                char_id = ci.char_id
        ) s
            JOIN equip_sets e ON e.id = s.equip_set_id
        WHERE
            i.id IN (
                (e.right_hand::json->>'item_id')::bigint,
                (e.left_hand::json->>'item_id')::bigint,
                (e.sub_weapon::json->>'item_id')::bigint,
                (e.head::json->>'item_id')::bigint,
                (e.upper::json->>'item_id')::bigint,
                (e.lower::json->>'item_id')::bigint,
                (e.hand::json->>'item_id')::bigint,
                (e.leg::json->>'item_id')::bigint,
                (e.rhod::json->>'item_id')::bigint,
                (e.insignia::json->>'item_id')::bigint,
                (e.right_finger::json->>'item_id')::bigint,
                (e.left_finger::json->>'item_id')::bigint,
                (e.earring::json->>'item_id')::bigint,
                (e.belt::json->>'item_id')::bigint,
                (e.charm::json->>'item_id')::bigint,
                (e.artifact::json->>'item_id')::bigint,
                (e.right_wrist::json->>'item_id')::bigint,
                (e.left_wrist::json->>'item_id')::bigint,
                (e.necklace::json->>'item_id')::bigint
            )
    ) AS equipped_tab
FROM ${HELD_ITEM_PLACES} ci
    JOIN items i ON i.id = ci.item_id
    LEFT JOIN chars c ON c.id = ci.char_id
WHERE
    ci.item_id = ANY($1::bigint[])
ORDER BY array_position($1::bigint[], ci.item_id);
`;
        const { rows } = await this._db.queryAsync(sql, [itemIds]);
        return rows.map(row => ({
            id: row.id,
            category: row.category,
            valJson: row.val,
            tab_no: row.tab_no,
            slot_idx: row.slot_idx,
            class_id: row.class_id,
            equipped_tab: row.equipped_tab,
        }));
    }

    /** what the char holds, in place order, for the trade and slot rules @param {bigint} charId @returns {Promise<HeldItemTable[]>} */
    async selectHeldItemsAsync(charId) {
        const sql = `
SELECT
    ci.tab_no,
    ci.slot_idx,
    i.id,
    i.category,
    i.val
FROM ${CHAR_HELD_ITEMS} ci
    JOIN items i ON i.id = ci.item_id
WHERE
    ci.char_id = $1
ORDER BY ci.tab_no, ci.slot_idx NULLS FIRST;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows.map(row => ({
            tab_no: row.tab_no,
            slot_idx: row.slot_idx,
            id: row.id,
            category: row.category,
            valJson: row.val,
        }));
    }

    /** the char's tabs that are open now, ascending @param {bigint} charId @param {bigint} now unix ms @returns {Promise<CharsHasItemTabsTable[]>} */
    async selectOpenItemTabsAsync(charId, now) {
        const sql = `
SELECT
    char_id,
    tab_no,
    expires_at
FROM chars_has_item_tabs
WHERE
    char_id = $1
    AND (expires_at IS NULL OR expires_at > $2)
ORDER BY tab_no;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, now]);
        return rows;
    }

    /** the items the char wears and holds, by equip part number @param {bigint} charId @returns {Promise<WornItemTable[]>} */
    async selectWornItemsAsync(charId) {
        const sql = `
SELECT
    w.part,
    i.id,
    i.category,
    i.val
FROM chars c
    JOIN equip_sets e ON e.id = c.equip_set_id
    CROSS JOIN LATERAL (VALUES
        (1, (e.right_hand::json->>'item_id')::bigint),
        (2, (e.left_hand::json->>'item_id')::bigint),
        (3, (e.sub_weapon::json->>'item_id')::bigint),
        (4, (e.head::json->>'item_id')::bigint),
        (5, (e.upper::json->>'item_id')::bigint),
        (6, (e.lower::json->>'item_id')::bigint),
        (7, (e.hand::json->>'item_id')::bigint),
        (8, (e.leg::json->>'item_id')::bigint),
        (9, (e.rhod::json->>'item_id')::bigint),
        (10, (e.insignia::json->>'item_id')::bigint),
        (11, (e.right_finger::json->>'item_id')::bigint),
        (12, (e.left_finger::json->>'item_id')::bigint),
        (13, (e.earring::json->>'item_id')::bigint),
        (14, (e.belt::json->>'item_id')::bigint),
        (15, (e.charm::json->>'item_id')::bigint),
        (16, (e.artifact::json->>'item_id')::bigint),
        (17, (e.right_wrist::json->>'item_id')::bigint),
        (18, (e.left_wrist::json->>'item_id')::bigint),
        (19, (e.necklace::json->>'item_id')::bigint),
        (21, c.hair_item_id),
        (22, c.eyebrow_item_id),
        (24, c.scar_item_id),
        (25, c.face_painting_item_id),
        (26, c.body_painting_item_id),
        (27, c.body_item_id),
        (28, c.make_up_item_id),
        (30, c.inner_item_id),
        (31, c.badge_item_id),
        (32, c.epaulet_a_item_id),
        (33, c.epaulet_b_item_id),
        (34, c.lens_item_id),
        (54, c.avatar_head_item_id),
        (55, c.avatar_upper_item_id),
        (56, c.avatar_lower_item_id),
        (57, c.avatar_hand_item_id),
        (58, c.avatar_leg_item_id),
        (59, c.avatar_weapon_item_id),
        (60, c.avatar_rear_item_id),
        (61, c.avatar_tail_item_id),
        (62, c.avatar_sub_weapon_item_id),
        (63, c.spirit_item_id)
    ) AS w(part, item_id)
    JOIN chars_has_items ci ON ci.item_id = w.item_id AND ci.char_id = c.id
    JOIN items i ON i.id = w.item_id
WHERE
    c.id = $1
ORDER BY w.part;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows.map(row => ({ part: row.part, id: row.id, category: row.category, valJson: row.val }));
    }

    /** the items the chars wear and hold, by char id, equip part number @param {bigint[]} charIds @returns {Promise<(WornItemTable & { char_id: bigint })[]>} */
    async selectWornItemsByCharIdsAsync(charIds) {
        if (charIds.length === 0) return [];
        const sql = `
SELECT
    c.id AS char_id,
    w.part,
    i.id,
    i.category,
    i.val
FROM chars c
    JOIN equip_sets e ON e.id = c.equip_set_id
    CROSS JOIN LATERAL (VALUES
        (1, (e.right_hand::json->>'item_id')::bigint),
        (2, (e.left_hand::json->>'item_id')::bigint),
        (3, (e.sub_weapon::json->>'item_id')::bigint),
        (4, (e.head::json->>'item_id')::bigint),
        (5, (e.upper::json->>'item_id')::bigint),
        (6, (e.lower::json->>'item_id')::bigint),
        (7, (e.hand::json->>'item_id')::bigint),
        (8, (e.leg::json->>'item_id')::bigint),
        (9, (e.rhod::json->>'item_id')::bigint),
        (10, (e.insignia::json->>'item_id')::bigint),
        (11, (e.right_finger::json->>'item_id')::bigint),
        (12, (e.left_finger::json->>'item_id')::bigint),
        (13, (e.earring::json->>'item_id')::bigint),
        (14, (e.belt::json->>'item_id')::bigint),
        (15, (e.charm::json->>'item_id')::bigint),
        (16, (e.artifact::json->>'item_id')::bigint),
        (17, (e.right_wrist::json->>'item_id')::bigint),
        (18, (e.left_wrist::json->>'item_id')::bigint),
        (19, (e.necklace::json->>'item_id')::bigint),
        (21, c.hair_item_id),
        (22, c.eyebrow_item_id),
        (24, c.scar_item_id),
        (25, c.face_painting_item_id),
        (26, c.body_painting_item_id),
        (27, c.body_item_id),
        (28, c.make_up_item_id),
        (30, c.inner_item_id),
        (31, c.badge_item_id),
        (32, c.epaulet_a_item_id),
        (33, c.epaulet_b_item_id),
        (34, c.lens_item_id),
        (54, c.avatar_head_item_id),
        (55, c.avatar_upper_item_id),
        (56, c.avatar_lower_item_id),
        (57, c.avatar_hand_item_id),
        (58, c.avatar_leg_item_id),
        (59, c.avatar_weapon_item_id),
        (60, c.avatar_rear_item_id),
        (61, c.avatar_tail_item_id),
        (62, c.avatar_sub_weapon_item_id),
        (63, c.spirit_item_id)
    ) AS w(part, item_id)
    JOIN chars_has_items ci ON ci.item_id = w.item_id AND ci.char_id = c.id
    JOIN items i ON i.id = w.item_id
WHERE
    c.id = ANY($1::bigint[])
ORDER BY c.id, w.part;
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows.map(row => ({ char_id: row.char_id, part: row.part, id: row.id, category: row.category, valJson: row.val }));
    }

    /** every worn item by equip part, with its mask of the char's equipment sets @param {bigint} charId @returns {Promise<WornPartTable[]>} */
    async selectWornPartsAsync(charId) {
        const sql = `
SELECT
    w.part,
    w.item_id,
    (
        SELECT
            bit_or(1 << s.set_tab)
        FROM (
            SELECT
                equip_set_id,
                (row_number() OVER (ORDER BY sort_order) - 1)::int AS set_tab
            FROM chars_has_equip_sets
            WHERE
                char_id = c.id
        ) s
            JOIN equip_sets t ON t.id = s.equip_set_id
        WHERE
            w.item_id IN (
                (t.right_hand::json->>'item_id')::bigint,
                (t.left_hand::json->>'item_id')::bigint,
                (t.sub_weapon::json->>'item_id')::bigint,
                (t.head::json->>'item_id')::bigint,
                (t.upper::json->>'item_id')::bigint,
                (t.lower::json->>'item_id')::bigint,
                (t.hand::json->>'item_id')::bigint,
                (t.leg::json->>'item_id')::bigint,
                (t.rhod::json->>'item_id')::bigint,
                (t.insignia::json->>'item_id')::bigint,
                (t.right_finger::json->>'item_id')::bigint,
                (t.left_finger::json->>'item_id')::bigint,
                (t.earring::json->>'item_id')::bigint,
                (t.belt::json->>'item_id')::bigint,
                (t.charm::json->>'item_id')::bigint,
                (t.artifact::json->>'item_id')::bigint,
                (t.right_wrist::json->>'item_id')::bigint,
                (t.left_wrist::json->>'item_id')::bigint,
                (t.necklace::json->>'item_id')::bigint
            )
    ) AS equipped_tab
FROM chars c
    JOIN equip_sets e ON e.id = c.equip_set_id
    CROSS JOIN LATERAL (VALUES
        (1, (e.right_hand::json->>'item_id')::bigint),
        (2, (e.left_hand::json->>'item_id')::bigint),
        (3, (e.sub_weapon::json->>'item_id')::bigint),
        (4, (e.head::json->>'item_id')::bigint),
        (5, (e.upper::json->>'item_id')::bigint),
        (6, (e.lower::json->>'item_id')::bigint),
        (7, (e.hand::json->>'item_id')::bigint),
        (8, (e.leg::json->>'item_id')::bigint),
        (9, (e.rhod::json->>'item_id')::bigint),
        (10, (e.insignia::json->>'item_id')::bigint),
        (11, (e.right_finger::json->>'item_id')::bigint),
        (12, (e.left_finger::json->>'item_id')::bigint),
        (13, (e.earring::json->>'item_id')::bigint),
        (14, (e.belt::json->>'item_id')::bigint),
        (15, (e.charm::json->>'item_id')::bigint),
        (16, (e.artifact::json->>'item_id')::bigint),
        (17, (e.right_wrist::json->>'item_id')::bigint),
        (18, (e.left_wrist::json->>'item_id')::bigint),
        (19, (e.necklace::json->>'item_id')::bigint),
        (21, c.hair_item_id),
        (22, c.eyebrow_item_id),
        (24, c.scar_item_id),
        (25, c.face_painting_item_id),
        (26, c.body_painting_item_id),
        (27, c.body_item_id),
        (28, c.make_up_item_id),
        (30, c.inner_item_id),
        (31, c.badge_item_id),
        (32, c.epaulet_a_item_id),
        (33, c.epaulet_b_item_id),
        (34, c.lens_item_id),
        (54, c.avatar_head_item_id),
        (55, c.avatar_upper_item_id),
        (56, c.avatar_lower_item_id),
        (57, c.avatar_hand_item_id),
        (58, c.avatar_leg_item_id),
        (59, c.avatar_weapon_item_id),
        (60, c.avatar_rear_item_id),
        (61, c.avatar_tail_item_id),
        (62, c.avatar_sub_weapon_item_id),
        (63, c.spirit_item_id)
    ) AS w(part, item_id)
WHERE
    c.id = $1
    AND w.item_id IS NOT NULL
ORDER BY w.part;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the item when the char holds it @param {bigint} charId @param {bigint} itemId @returns {Promise<ItemsTable | null>} */
    async selectHeldItemAsync(charId, itemId) {
        const sql = `
SELECT
    i.id,
    i.category,
    i.val
FROM ${CHAR_HELD_ITEMS} ci
    JOIN items i ON i.id = ci.item_id
WHERE
    ci.char_id = $1
    AND ci.item_id = $2;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, itemId]);
        return rows.length === 0 ? null : { id: rows[0].id, category: rows[0].category, valJson: rows[0].val };
    }

    /** the char's held items that are in one of its sets, by id, each with its mask of the sets @param {bigint} charId @returns {Promise<SetItemTable[]>} */
    async selectSetItemsAsync(charId) {
        const sql = `
SELECT
    ci.item_id,
    bit_or(1 << s.set_tab) AS equipped_tab
FROM (
    SELECT
        equip_set_id,
        (row_number() OVER (ORDER BY sort_order) - 1)::int AS set_tab
    FROM chars_has_equip_sets
    WHERE
        char_id = $1
) s
    JOIN equip_sets e ON e.id = s.equip_set_id
    CROSS JOIN unnest(ARRAY[
        (e.right_hand::json->>'item_id')::bigint,
        (e.left_hand::json->>'item_id')::bigint,
        (e.sub_weapon::json->>'item_id')::bigint,
        (e.head::json->>'item_id')::bigint,
        (e.upper::json->>'item_id')::bigint,
        (e.lower::json->>'item_id')::bigint,
        (e.hand::json->>'item_id')::bigint,
        (e.leg::json->>'item_id')::bigint,
        (e.rhod::json->>'item_id')::bigint,
        (e.insignia::json->>'item_id')::bigint,
        (e.right_finger::json->>'item_id')::bigint,
        (e.left_finger::json->>'item_id')::bigint,
        (e.earring::json->>'item_id')::bigint,
        (e.belt::json->>'item_id')::bigint,
        (e.charm::json->>'item_id')::bigint,
        (e.artifact::json->>'item_id')::bigint,
        (e.right_wrist::json->>'item_id')::bigint,
        (e.left_wrist::json->>'item_id')::bigint,
        (e.necklace::json->>'item_id')::bigint
    ]) AS w(item_id)
    JOIN chars_has_items ci ON ci.item_id = w.item_id AND ci.char_id = $1
GROUP BY ci.item_id
ORDER BY ci.item_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the place of the char's item and of the char's item at (tab, slot) @param {bigint} charId @param {bigint} itemId @param {number} tabNo @param {number} slotIdx @returns {Promise<CharsHasItemsTable[]>} */
    async selectItemPlacesAsync(charId, itemId, tabNo, slotIdx) {
        const sql = `
SELECT
    item_id,
    char_id,
    tab_no,
    slot_idx
FROM chars_has_items
WHERE
    char_id = $1
    AND (item_id = $2 OR (tab_no = $3 AND slot_idx = $4));
`;
        const { rows } = await this._db.queryAsync(sql, [charId, itemId, tabNo, slotIdx]);
        return rows;
    }

    /** @param {Trans} trans @param {bigint} itemId @param {number} tabNo @param {number | null} slotIdx */
    async updateItemPlaceAsync(trans, itemId, tabNo, slotIdx) {
        const sql = `
UPDATE chars_has_items
SET
    tab_no = $2,
    slot_idx = $3
WHERE
    item_id = $1;
`;
        await trans.queryAsync(sql, [itemId, tabNo, slotIdx]);
    }

    /** the char's items of the classes by ascending id; equipped_tab stays out @param {bigint} charId @param {string[]} itemClasses @returns {Promise<InventoryRowTable[]>} */
    async selectHeldItemsOfClassesAsync(charId, itemClasses) {
        const sql = `
SELECT
    i.id,
    i.category,
    i.val,
    ci.tab_no,
    ci.slot_idx,
    c.class_id
FROM ${CHAR_HELD_ITEMS} ci
    JOIN items i ON i.id = ci.item_id
    JOIN chars c ON c.id = ci.char_id
WHERE
    ci.char_id = $1
    AND i.val::json->>'item_class_key' = ANY($2)
ORDER BY i.id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, itemClasses]);
        return rows.map(row => ({
            id: row.id,
            category: row.category,
            valJson: row.val,
            tab_no: row.tab_no,
            slot_idx: row.slot_idx,
            class_id: row.class_id,
        }));
    }

    /** the items of the account's shared storage by id @param {number} userId @returns {Promise<HeldItemTable[]>} */
    /** the items in a guild's box @param {bigint} guildId @returns {Promise<{ id: bigint, category: string, slot_idx: number, valJson: string }[]>} by slot */
    async selectGuildItemsAsync(guildId) {
        const sql = `
SELECT
    i.id,
    i.category,
    i.val,
    gi.slot_idx
FROM guilds_has_items gi
    JOIN items i ON i.id = gi.item_id
WHERE
    gi.guild_id = $1
ORDER BY gi.slot_idx;
`;
        const { rows } = await this._db.queryAsync(sql, [guildId]);
        return rows.map(row => ({ id: row.id, category: row.category, slot_idx: row.slot_idx, valJson: row.val }));
    }

    async selectSharedItemsAsync(userId) {
        const sql = `
SELECT
    i.id,
    i.category,
    i.val,
    ui.tab_no,
    ui.slot_idx
FROM users_has_items ui
    JOIN items i ON i.id = ui.item_id
WHERE
    ui.user_id = $1
    AND ui.tab_no <> $2
ORDER BY ui.item_id;
`;
        const { rows } = await this._db.queryAsync(sql, [userId, AccountGold.TAB_NO]);
        return rows.map(row => ({
            tab_no: row.tab_no,
            slot_idx: row.slot_idx,
            id: row.id,
            category: row.category,
            valJson: row.val,
        }));
    }

    /**
     * count pieces of an item used up in one statement: quantity - count, the item deleted at 0 (its chars_has_items or users_has_items
     * row with it) except the account gold, which stays at 0; bigint, as the account gold goes up to AccountGold.MAX
     * @param {Trans} trans @param {bigint} itemId @param {number} count
     * @returns {Promise<number>} the quantity left, -1 = no such item or fewer than count held (nothing written)
     */
    async updateConsumedItemAsync(trans, itemId, count) {
        const sql = `
WITH held AS (
    SELECT
        i.id,
        i.val::jsonb AS val,
        (i.val::jsonb ->> 'quantity')::bigint AS quantity,
        EXISTS (SELECT 1 FROM users_has_items ui WHERE ui.item_id = i.id AND ui.tab_no = $3) AS is_account_gold
    FROM items i
    WHERE i.id = $1
), kept AS (
    UPDATE items i
    SET val = jsonb_set(h.val, '{quantity}', to_jsonb(h.quantity - $2::bigint))::text
    FROM held h
    WHERE i.id = h.id AND (h.quantity > $2::bigint OR (h.quantity = $2::bigint AND h.is_account_gold))
    RETURNING h.quantity - $2::bigint AS quantity
), gone AS (
    DELETE FROM items i
    USING held h
    WHERE i.id = h.id AND h.quantity = $2::bigint AND NOT h.is_account_gold
    RETURNING 0 AS quantity
)
SELECT quantity FROM kept
UNION ALL
SELECT quantity FROM gone;
`;
        const { rows } = await trans.queryAsync(sql, [itemId, count, AccountGold.TAB_NO]);
        return rows.length === 0 ? -1 : Number(rows[0].quantity);
    }

    /** the ornament crystal the char wears @param {bigint} charId @returns {Promise<ItemsTable | null>} */
    async selectEquippedOrnamentItemAsync(charId) {
        const sql = `
SELECT
    i.id,
    i.category,
    i.val
FROM ornament_items o
    JOIN items i ON i.id = o.item_id
WHERE
    o.char_id = $1
    AND o.is_equipped;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows.length === 0 ? null : { id: rows[0].id, category: rows[0].category, valJson: rows[0].val };
    }

    /** the char's ornament crystals of one item class @param {bigint} charId @param {string} itemClassKey @returns {Promise<OrnamentItemsTable[]>} by item id */
    async selectOrnamentItemsOfClassAsync(charId, itemClassKey) {
        const sql = `
SELECT
    o.item_id,
    o.char_id,
    o.is_equipped
FROM ornament_items o
    JOIN items i ON i.id = o.item_id
WHERE
    o.char_id = $1
    AND i.val::json->>'item_class_key' = $2
ORDER BY o.item_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, itemClassKey]);
        return rows;
    }

    /** @param {Db | Trans} trans @param {OrnamentItemsTable} ornamentItem */
    async insertOrnamentItemAsync(trans, ornamentItem) {
        const sql = `
INSERT INTO ornament_items (
    item_id,
    char_id,
    is_equipped
)
VALUES ($1, $2, $3);
`;
        await trans.queryAsync(sql, [ornamentItem.item_id, ornamentItem.char_id, ornamentItem.is_equipped]);
    }

    /** @param {Trans} trans @param {bigint} charId */
    async updateOrnamentItemsUnequippedAsync(trans, charId) {
        const sql = `
UPDATE ornament_items
SET
    is_equipped = false
WHERE
    char_id = $1;
`;
        await trans.queryAsync(sql, [charId]);
    }

    /** @param {Trans} trans @param {bigint} itemId */
    async updateOrnamentItemEquippedAsync(trans, itemId) {
        const sql = `
UPDATE ornament_items
SET
    is_equipped = true
WHERE
    item_id = $1;
`;
        await trans.queryAsync(sql, [itemId]);
    }

    /** its chars_has_items row goes with it @param {Trans} trans @param {bigint} itemId */
    async deleteItemAsync(trans, itemId) {
        const sql = `
DELETE FROM items
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [itemId]);
    }

    /** the account's mall storage @param {number} userId @returns {Promise<UsersHasMallItemsTable[]>} by order number */
    async selectMallItemsAsync(userId) {
        const sql = `
SELECT
    order_no,
    user_id,
    product_no,
    item_class_key,
    quantity,
    price,
    payment_type,
    char_id,
    purchased_at
FROM users_has_mall_items
WHERE
    user_id = $1
ORDER BY order_no;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        return rows;
    }

    /** @param {Trans} trans @param {UsersHasMallItemsTable} mallItem order_no left undefined @returns {Promise<UsersHasMallItemsTable>} the stored row */
    async insertMallItemAsync(trans, mallItem) {
        const sql = `
INSERT INTO users_has_mall_items (
    user_id,
    product_no,
    item_class_key,
    quantity,
    price,
    payment_type,
    char_id,
    purchased_at
)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
RETURNING
    order_no,
    user_id,
    product_no,
    item_class_key,
    quantity,
    price,
    payment_type,
    char_id,
    purchased_at;
`;
        const { rows } = await trans.queryAsync(sql, [
            mallItem.user_id, mallItem.product_no, mallItem.item_class_key, mallItem.quantity, mallItem.price, mallItem.payment_type, mallItem.char_id, mallItem.purchased_at,
        ]);
        return rows[0];
    }

    /** a taken storage row @param {Trans} trans @param {number} userId @param {number} orderNo */
    async deleteMallItemAsync(trans, userId, orderNo) {
        const sql = `
DELETE FROM users_has_mall_items
WHERE
    user_id = $1
    AND order_no = $2;
`;
        await trans.queryAsync(sql, [userId, orderNo]);
    }
}
