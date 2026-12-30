import { Tag } from "./Tag.js";

export class MallWindowAck extends Tag {
    static GUID = "1724E4EDF9A33F79B20678ECBF148748";
    static ACK_BODY = Buffer.from("010000000100000000", "hex");
    // kind 3 with no wait: the client opens its emotion expression dialog
    static EMOTION_EXPRESSION_BODY = Buffer.from("010000000300000000", "hex");

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this.ACK_BODY);
    }

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialEmotionExpression(tag) {
        return this._frame(tag, this.EMOTION_EXPRESSION_BODY);
    }
}
