import { Tag } from "./Tag.js";

// (the leader's client stops waiting for its userDS: the client clears the flag the srcds launcher set)
export class UserDsLaunchDone extends Tag {
    static GUID = "1BFC4DABD7B7327AAFC55FC33DEC922E";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this._u8(this.PRESENT));
    }
}
