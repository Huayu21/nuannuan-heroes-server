import { WalletDepositRequest } from "../Tags/Requests/WalletDepositRequest.js";
import { WalletWithdrawRequest } from "../Tags/Requests/WalletWithdrawRequest.js";
// World c2s wallet asks (payload after the 16-byte token): moving fund between the prepaid cash
// pool and the in-wallet balance answered by 1271 + a 1055 wallet toast (presence byte,
// then one htonll store of the amount; the body is 25 B).
export class WalletRequests {
    static TOKEN = Object.freeze({
        DEPOSIT: WalletDepositRequest.GUID, // 1269
        WITHDRAW: WalletWithdrawRequest.GUID, // 1270
    });

    /** [token][01][u64 amount] @param {Buffer} body @returns {bigint} the amount to move */
    static amount2(body) {
        if (body.length !== 25) throw new Error(`wallet ask: ${body.length} bytes`);
        return body.readBigUInt64BE(17);
    }
}
