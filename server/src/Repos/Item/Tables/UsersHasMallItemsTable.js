// one row of users_has_mall_items
export class UsersHasMallItemsTable {
    /** @type {number} */ order_no;
    /** @type {number} */ user_id;
    /** @type {number} */ product_no;
    /** @type {string} */ item_class_key;
    /** @type {number} */ quantity;
    /** @type {number} */ price;
    /** @type {number} */ payment_type;
    /** @type {bigint | null} */ char_id;
    /** @type {bigint} */ purchased_at;
}
