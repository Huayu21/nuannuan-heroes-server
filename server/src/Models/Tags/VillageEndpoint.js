import { Tag } from "./Tag.js";

// (where the village leg connects)
export class VillageEndpoint extends Tag {
    static GUID = "96D968B0A2423A83AFE812EB8C7AF8FC";
    static PRESENT = 1;
    static PORT = 27003;
    static LEFT_CHANNEL = 0xFFFFFFFFFFFFFFFDn;
    static NO_HOST = "";
    static NO_PORT = 0;
    static NO_CREDENTIAL = 0;
    static DEFAULT_CHANNEL = 134;
    // credential = a fresh random positive 31-bit value per 800, kept on the session
    static CREDENTIAL_LIMIT = 0x80000000;

    /**
     * @param {number} tag the packet's wire code
     * @param {number | string | bigint} channel
     * @param {string} host
     * @param {number} port
     * @param {number} credential
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, channel, host, port, credential) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(BigInt(channel)),
            this._str(host),
            this._u32(port),
            this._u32(credential),
        ]));
    }
}
