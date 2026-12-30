import { CustomizePurchaseRequest } from "../Tags/Requests/CustomizePurchaseRequest.js";
/** @import { CustomizePurchase } from "../Tags/Requests/CustomizePurchaseRequest.js" */

export class CustomizeRequests {
    static TOKEN = Object.freeze({
        PURCHASE: CustomizePurchaseRequest.GUID,
    });

    /** a customize purchase (CustomizePurchaseRequest.deserialize) @param {Buffer} body @returns {CustomizePurchase} */
    static purchase2(body) {
        return CustomizePurchaseRequest.deserialize(body);
    }
}
