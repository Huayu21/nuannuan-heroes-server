import { SubscriptionHandles } from "../SubscriptionHandles.js";

export class LoginSession {
    constructor(sn) {
        this.sn = sn;
        this.regsSocket = null;
        this.nmcoSocket = null;
        this.sessionHandles = new SubscriptionHandles();
    }
}
