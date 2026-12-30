import { Tag } from "./Tag.js";

// (an NPC dialog script: its commands in order)
export class NpcDialog extends Tag {
    static GUID = "631AF2181C0B3CCE9BB40D4C6E41871E";
    static PRESENT = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {[string, string, string][]} commands [command, arg1, arg2] in order
     * @param {string} dialogId the dialog's .NET ticks
     * @param {number} dialogCount 946 count since the world load
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, commands, dialogId, dialogCount) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(commands.length + 1),
            ...commands.flatMap(([command, arg1, arg2]) => [this._u8(this.PRESENT), this._str(command), this._str(arg1), this._str(arg2)]),
            this._u64(BigInt(dialogId)),
            this._u32(dialogCount),
        ]));
    }
}
