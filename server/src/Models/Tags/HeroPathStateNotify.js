import { Tag } from "./Tag.js";

// (the hero path's completion state: a completion value set ends the season departures, the state refreshes the sailing dialog)
export class HeroPathStateNotify extends Tag {
    static GUID = "0A3726A0A4CF3B30889A618B9FC4F83D";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static COMPLETED = 1;
    static SAILING_REFRESH_STATE = 1;

    /** @param {number} tag the packet's wire code @param {number} completionValue @param {number} state @returns {Buffer} the frame bytes */
    static serial(tag, completionValue, state) {
        return this._frame(tag, Buffer.concat([this.ROUTE, this._u8(this.PRESENT), this._u32(completionValue), this._u32(state)]));
    }
}
