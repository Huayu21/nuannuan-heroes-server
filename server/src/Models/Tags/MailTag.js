import { ItemAttributes } from "../Item/ItemAttributes.js";
import { ItemRows } from "../Item/ItemRows.js";
import { Tag } from "./Tag.js";

// what the mailbox packets share: a mail's sender and its attachments
export class MailTag extends Tag {
    static PRESENT = 1;
    static TAKE_RESULT_UNKNOWN = 0;
    static NO_EXPIRY = 0xFFFFFFFF;
    static NO_TICKS = 0xFFFFFFFFFFFFFFFFn;
    static NOT_TAKEN = 1;
    static TAKEN = 2;
    static NO_ITEM_ID = 0n;
    static NO_COLOUR = 0xFFFFFFFF;
    static NO_SECOND_COLOUR = -1;
    static NO_DURABILITY = 0;

    // the result of a take: 200 and 856
    static _takeResult(tag, mailId, result) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(mailId), this._u8(result), this._u32(this.TAKE_RESULT_UNKNOWN)]));
    }

    // the name of the char that sent it ("" = none)
    static _sender({ senderCharName }) {
        return senderCharName ?? "";
    }

    static _attachment(item, mail, now, itemId) {
        const { val } = ItemRows.fromRow(item);
        const colours = val.color_sets?.[val.color_set_idx ?? 0] ?? [];
        const expires = val.expires_at === undefined || val.expires_at === null ? null : ItemAttributes.ticksOfUnixMs(Number(val.expires_at));
        const left = expires === null ? null : expires - ItemAttributes.ticksOfUnixMs(now);
        return Buffer.concat([
            this._u64(item.id),
            this._u64(itemId),
            this._str(ItemAttributes.classWithExpiry(val)),
            this._u32(val.quantity ?? 1),
            this._u8(mail.is_received ? 1 : 0),
            ...[0, 1, 2].map(index => this._u32((colours[index] ?? this.NO_COLOUR) >>> 0)),
            this._i32(this.NO_SECOND_COLOUR),
            this._i32(this.NO_SECOND_COLOUR),
            this._i32(this.NO_SECOND_COLOUR),
            this._u32(this.NO_DURABILITY),
            this._u32(this.NO_DURABILITY),
            this._u8(val.is_bound ? 1 : 0),
            this._u8(expires === null ? 0 : 1),
            this._u64(left === null ? this.NO_TICKS : left > 0n ? left : 0n),
            this._u64(expires ?? this.NO_TICKS),
        ]);
    }
}
