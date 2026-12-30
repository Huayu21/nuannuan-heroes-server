// one ConsumableClassInfo row of a boot-language ConsumableGroupInfo group: a quick slot holding the group's item class uses the
// item class of the row
export class ConsumableClassTable {
    /** @type {number} */ group_id;
    /** @type {string} */ group_item_class_key;
    /** @type {string} */ item_class_key;
}
