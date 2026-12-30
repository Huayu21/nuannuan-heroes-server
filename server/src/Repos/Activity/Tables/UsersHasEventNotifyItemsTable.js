// one row of users_has_event_notify_items in an activity schema: how many of a db3 EventNotifyV2ItemInfo item an account acquired
export class UsersHasEventNotifyItemsTable {
    /** @type {number} */ user_id;
    /** @type {number} db3 EventNotifyV2ItemInfo.EventItemID */ event_item_id;
    /** @type {number} */ acquired_count;
}
