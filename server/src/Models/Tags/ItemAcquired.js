import { Tag } from "./Tag.js";

// (a char got a dropped item)
export class ItemAcquired extends Tag {
    static GUID = "1EF91EE500A43D36987E031B7DF6CF85";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    // an interaction reward's item: the values after the count, sent as they are
    static REWARD_DROP_SOURCE = 0;
    static REWARD_DELIVERY_RESULT = 0;
    static REWARD_NOTICE = Object.freeze({ n0: 0, n1: 0, showMessage: 1 });
    static REWARD_EVENT_DROP = Object.freeze({ current: 0, limit: 0, periodMinutes: 0, properQuest: 0, flag: 0 });

    /**
     * @param {number} tag the packet's wire code
     * @param {{ itemClass: string, count: number, dropSource: number, deliveryResult: number, notice: object, eventDrop: object }} drop
     * @param {string} charName the looter
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, drop, charName) {
        return this._frame(tag, this._body(drop, charName));
    }

    /** an interaction reward's item, on the route lane @param {number} tag the packet's wire code @param {{ itemClass: string, count: number }} item @param {string} charName @returns {Buffer} the frame bytes */
    static serialInteractionReward(tag, { itemClass, count }, charName) {
        const drop = { itemClass, count, dropSource: this.REWARD_DROP_SOURCE, deliveryResult: this.REWARD_DELIVERY_RESULT, notice: this.REWARD_NOTICE, eventDrop: this.REWARD_EVENT_DROP };
        return this._frame(tag, Buffer.concat([this.ROUTE, this._body(drop, charName)]));
    }

    static _body({ itemClass, count, dropSource, deliveryResult, notice, eventDrop }, charName) {
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._str(charName),
            this._str(itemClass),
            this._u32(count),
            this._u32(dropSource),
            this._u32(deliveryResult),
            this._u8(this.PRESENT),
            this._u8(notice.n0),
            this._u8(notice.n1),
            this._u8(notice.showMessage),
            this._u8(this.PRESENT),
            this._u32(eventDrop.current),
            this._i32(eventDrop.limit),
            this._i32(eventDrop.periodMinutes),
            this._u8(eventDrop.properQuest),
            this._u8(eventDrop.flag),
        ]);
    }
}
