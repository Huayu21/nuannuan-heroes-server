import { Tag } from "./Tag.js";

// (where a PvP registration stands: state, how the client shows it, a text key with its parameters)
export class PvpRegisterResult extends Tag {
    static GUID = "28F805D08D5539FB9F84D5DAAD96F3ED";
    static PRESENT = 1;
    static WAIT = 1;
    static CANCELED = 3;
    static WAITING_HOST = "GameUI_Heroes_PvpJoin_WaitingHost";
    static WHOIS_COMPLETE = "GameUI_Heroes_PvpJoin_WhoisComplete";
    static WAITING_EMPTY_SPACE = "GameUI_Heroes_PvpJoin_WaitingEmptySpace";
    static INVALID_PVP_MODE = "GameUI_Heroes_PvpJoinFail_InvalidPvpMode";
    static INVALID_CHANNEL = "GameUI_Heroes_PvpJoinFail_InvalidChannel";
    static DODGED = "GameUI_Heroes_PvpJoinFail_Dodged";
    static START_GAME_FAILED = "GameUI_Heroes_PvpJoinFail_StartGameFailed";

    /**
     * @param {number} tag the packet's wire code
     * @param {string} pvpMode
     * @param {number} state WAIT or CANCELED
     * @param {boolean} usePendingDialog
     * @param {boolean} startWaitingTimer
     * @param {string} format the text key
     * @param {string[]} parameters
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, pvpMode, state, usePendingDialog, startWaitingTimer, format, parameters) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(pvpMode),
            this._u8(usePendingDialog ? 1 : 0),
            this._u8(startWaitingTimer ? 1 : 0),
            this._u32(state),
            this._u8(this.PRESENT),
            this._str(format),
            this._cp(parameters.length + 1),
            ...parameters.map(parameter => this._str(parameter)),
        ]));
    }
}
