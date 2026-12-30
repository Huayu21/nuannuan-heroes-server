import { Tag } from "./Tag.js";

// (the session's clock and settings: no region, no user care, country TW)
export class SessionSettings extends Tag {
    static GUID = "961F2E0631033EA5908632E03066A857";
    static PRESENT = 1;
    static REGION_ID = 0;
    static IS_LIMITED_USER = 0;
    static FACEBOOK_TOKEN = "";
    static USER_CARE_USER_TYPE = 0xFFFFFFFF;
    static USER_CARE_ITEM_KIND = 0xFFFFFFFF;
    static MAP_STATE_INFO = 0;
    static TRADE_RESTRICT = 0;
    static COUNTRY = "TW";

    /** @param {number} tag the packet's wire code @param {number} serverUnix unix seconds @returns {Buffer} the frame bytes */
    static serial(tag, serverUnix) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(this.REGION_ID),
            this._u32(serverUnix),
            this._u32(this.IS_LIMITED_USER),
            this._str(this.FACEBOOK_TOKEN),
            this._u32(this.USER_CARE_USER_TYPE),
            this._u32(this.USER_CARE_ITEM_KIND),
            this._u8(this.MAP_STATE_INFO),
            this._u8(this.TRADE_RESTRICT),
            this._str(this.COUNTRY),
        ]));
    }
}
