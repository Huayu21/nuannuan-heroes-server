import { Tag } from "./Tag.js";

// (the party abandon wait notice: [presence][bool isHost][str uiKey][u32 timeout seconds]; the leader waits for the others, each other
// member is asked to leave with it)
export class PartyWaitNotice extends Tag {
    static GUID = "D02B08653920342E8BEA98B6F158FDE6";
    static PRESENT = 1;
    static IS_HOST = 1;
    static IS_PEER = 0;
    static HOST_WAIT_UI_KEY = "GameUI_Heroes_Host_WaitOtherPlayers";
    static PEER_LEAVE_WITH_HOST_UI_KEY = "GameUI_Heroes_Peer_LeaveWithHost";
    static TIMEOUT_SECONDS = 20;

    /** @param {number} tag the packet's wire code @param {number} isHost IS_HOST to the leader, IS_PEER to the others @returns {Buffer} the frame bytes */
    static serial(tag, isHost) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(isHost),
            this._str(isHost === this.IS_HOST ? this.HOST_WAIT_UI_KEY : this.PEER_LEAVE_WITH_HOST_UI_KEY),
            this._u32(this.TIMEOUT_SECONDS),
        ]));
    }
}
