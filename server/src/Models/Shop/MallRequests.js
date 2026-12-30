import { MallStorageListRequest } from "../Tags/Requests/MallStorageListRequest.js";
import { MallStorageTakeRequest } from "../Tags/Requests/MallStorageTakeRequest.js";
import { WishListRequest } from "../Tags/Requests/WishListRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// World c2s asks of the in-game cash shop (mall): the storage list poll, a storage take, the wish list load
export class MallRequests {
    static TOKEN = Object.freeze({
        STORAGE_LIST: MallStorageListRequest.GUID,
        STORAGE_TAKE: MallStorageTakeRequest.GUID,
        WISH_LIST: WishListRequest.GUID,
    });
    static STORAGE_LIST_BYTES = 17;
    static STORAGE_TAKE_BYTES = 27;
    static WISH_LIST_BYTES = 25;

    /** [token][01] @param {Buffer} body */
    static storageList2(body) {
        if (body.length !== MallRequests.STORAGE_LIST_BYTES) throw new Error(`mall storage list: ${body.length} bytes`);
        if (!WorldWire.readPresence(body, 16)) throw new Error("mall storage list: no request");
    }

    /** [token][01][u32 orderNo][u32 productNo][u16 count] @param {Buffer} body @returns {{ orderNo: number, productNo: number }} the storage row */
    static storageTake2(body) {
        if (body.length !== MallRequests.STORAGE_TAKE_BYTES) throw new Error(`mall storage take: ${body.length} bytes`);
        if (!WorldWire.readPresence(body, 16)) throw new Error("mall storage take: no request");
        return { orderNo: body.readUInt32BE(17), productNo: body.readUInt32BE(21) };
    }

    /** [token][01][u64 word] @param {Buffer} body @returns {bigint} the word the answer echoes */
    static wishList2(body) {
        if (body.length !== MallRequests.WISH_LIST_BYTES) throw new Error(`wish list: ${body.length} bytes`);
        if (!WorldWire.readPresence(body, 16)) throw new Error("wish list: no request");
        return body.readBigUInt64BE(17);
    }
}
