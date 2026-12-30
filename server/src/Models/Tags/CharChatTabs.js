import { Tag } from "./Tag.js";

// (the char's chat tabs as it uploaded them)
export class CharChatTabs extends Tag {
    static GUID = "BF2669FD42753FA2A9B3DA7847327A05";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {{ channel_type: number, target_id: number | string, tab_name: string, tab_subject: string, general_no: number }[] | null} tabs null = never uploaded @returns {Buffer} the frame bytes */
    static serial(tag, tabs) {
        const list = tabs ?? [];
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(list.length + 1),
            ...list.flatMap(tab => [
                this._u8(this.PRESENT),
                this._u32(tab.channel_type),
                this._u64(BigInt(tab.target_id)),
                this._str(tab.tab_name),
                this._str(tab.tab_subject),
                this._u16(tab.general_no),
            ]),
        ]));
    }
}
