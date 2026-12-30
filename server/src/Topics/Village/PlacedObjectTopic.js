// Furniture the players placed, per village channel (runtime only, never written): objectId -> { ownerCharId, objectId, state }.
// Scope = the channel (a partition scope is unknown and not modelled).
export class PlacedObjectTopic {
    constructor() {
        this._placedByChannel = new Map();
        this._ownerLeaveByObject = new Map();
        this._sitByObject = new Map();
        this._sitObjectKeyBySitter = new Map();
        this._placedLocationByObject = new Map();
    }

    static objectKey(channel, objectId) {
        return `${channel}@${objectId}`;
    }

    placedInChannel(channel) {
        if (!this._placedByChannel.has(channel)) this._placedByChannel.set(channel, new Map());
        return this._placedByChannel.get(channel);
    }

    objectsOfChannel(channel) {
        return channel === null ? [] : [...this.placedInChannel(channel).values()];
    }

    /** @param {string} objectKey @returns {string | null} */
    placedLocationOf(objectKey) {
        return this._placedLocationByObject.get(objectKey) ?? null;
    }

    /** @param {string} objectKey @param {string | null} location */
    setPlacedLocation(objectKey, location) {
        this._placedLocationByObject.set(objectKey, location);
    }

    deletePlacedLocation(objectKey) {
        this._placedLocationByObject.delete(objectKey);
    }

    /** @param {string} objectKey @returns {{ ownerCharId: string, release: () => void } | null} */
    ownerLeaveOf(objectKey) {
        return this._ownerLeaveByObject.get(objectKey) ?? null;
    }

    /** @param {string} objectKey @param {{ ownerCharId: string, release: () => void }} ownerLeave */
    setOwnerLeave(objectKey, ownerLeave) {
        this._ownerLeaveByObject.set(objectKey, ownerLeave);
    }

    deleteOwnerLeave(objectKey) {
        this._ownerLeaveByObject.delete(objectKey);
    }

    /** @param {string} objectKey @returns {{ sitterCharId: string, stateBeforeSit: object, release: () => void } | null} */
    sitOf(objectKey) {
        return this._sitByObject.get(objectKey) ?? null;
    }

    /** @param {string} sitterCharId @returns {string | null} objectKey */
    sitObjectKeyOf(sitterCharId) {
        return this._sitObjectKeyBySitter.get(sitterCharId) ?? null;
    }

    /** @param {string} objectKey @param {{ sitterCharId: string, stateBeforeSit: object, release: () => void }} sit */
    setSit(objectKey, sit) {
        this._sitByObject.set(objectKey, sit);
        this._sitObjectKeyBySitter.set(sit.sitterCharId, objectKey);
    }

    deleteSit(objectKey) {
        const sit = this._sitByObject.get(objectKey);
        if (sit === undefined) return;
        this._sitByObject.delete(objectKey);
        if (this._sitObjectKeyBySitter.get(sit.sitterCharId) === objectKey) this._sitObjectKeyBySitter.delete(sit.sitterCharId);
    }
}
