/*
 * The leaders' userDS relay legs on :28018 (runtime only, never written), keyed by party id:
 *   relays  : partyId -> relay { write(frames), end() }   the started ship's tunnel on the relay
 *   waiting : partyIds of started ships whose tunnel is not on the relay, in start order
 */
export class UserDsTopic {
    constructor() {
        this._relayByPartyId = new Map();
        this._waitingPartyIds = new Set();
    }

    /** @param {string} partyId */
    shipStarted(partyId) {
        this._relayByPartyId.delete(String(partyId));
        this._waitingPartyIds.add(String(partyId));
    }

    /** @param {string} partyId */
    endParty(partyId) {
        this._relayByPartyId.delete(String(partyId));
        this._waitingPartyIds.delete(String(partyId));
    }

    /** @returns {string[]} */
    waitingPartyIds() {
        return [...this._waitingPartyIds];
    }

    /** @param {string} partyId @param {{ write: (frames: Buffer[]) => void, end: () => void }} relay */
    attachRelay(partyId, relay) {
        this._relayByPartyId.set(String(partyId), relay);
        this._waitingPartyIds.delete(String(partyId));
    }

    /** @param {string} partyId @returns {{ write: (frames: Buffer[]) => void, end: () => void } | null} */
    relayOf(partyId) {
        return this._relayByPartyId.has(String(partyId)) ? this._relayByPartyId.get(String(partyId)) : null;
    }

    /** @param {string} partyId @returns {boolean} */
    hasRelay(partyId) {
        return this._relayByPartyId.has(String(partyId));
    }

    /** the relay of a party goes on under another party id (the leader's side of a split party) @param {string} fromPartyId @param {string} toPartyId */
    moveRelay(fromPartyId, toPartyId) {
        if (this._relayByPartyId.has(String(fromPartyId))) this._relayByPartyId.set(String(toPartyId), this._relayByPartyId.get(String(fromPartyId)));
        if (this._waitingPartyIds.has(String(fromPartyId))) this._waitingPartyIds.add(String(toPartyId));
        this.endParty(fromPartyId);
    }

    /** @param {string} partyId @param {object} relay @returns {boolean} whether it was the party's relay */
    endRelay(partyId, relay) {
        if (this.relayOf(partyId) !== relay) return false;
        this._relayByPartyId.delete(String(partyId));
        return true;
    }

    /** @param {string} partyId @param {object} relay */
    relayClosed(partyId, relay) {
        if (this.endRelay(partyId, relay)) this._waitingPartyIds.add(String(partyId));
    }
}
