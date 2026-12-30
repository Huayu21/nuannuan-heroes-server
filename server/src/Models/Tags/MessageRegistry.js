import { Tag } from "./Tag.js";
/** @typedef {{ message_no: number, message_guid: string }} RegistryEntry */

// (the message registry: packet number -> GUID, sent to a village connection at once)
export class MessageRegistry extends Tag {
    static SENTINEL = Buffer.alloc(16, 0xFF);

    /** @param {number} tag the packet's wire code @param {readonly RegistryEntry[]} messages @returns {Buffer} the frame bytes */
    static serial(tag, messages) {
        return this._frame(tag, this._registry(messages));
    }

    /** the world connection's form: no zero head @param {number} tag the packet's wire code @param {readonly RegistryEntry[]} messages @returns {Buffer} the frame bytes */
    static serialWorld(tag, messages) {
        const body = this._registry(messages);
        return Buffer.concat([this._cp(tag), this._cp(body.length), body]);
    }

    static _registry(messages) {
        return Buffer.concat([
            this.SENTINEL,
            this._cp(messages.length + 1),
            ...messages.flatMap(message => [this._u32(message.message_no), Buffer.from(message.message_guid, "hex")]),
        ]);
    }
}
