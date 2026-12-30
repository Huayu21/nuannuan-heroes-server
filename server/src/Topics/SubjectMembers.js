import { SubjectKeys } from "./SubjectKeys.js";

export class SubjectMembers {
    constructor({ logger, topicStore }) {
        this._logger = logger;
        this._topicStore = topicStore;
        this._membersBySubject = new Map();
    }

    /** @param {string} subjectKey @returns {string[]} in join order */
    membersOf(subjectKey) {
        return [...(this._membersBySubject.get(subjectKey) ?? [])];
    }

    /** @param {string} subjectKey @param {string} memberId */
    join(subjectKey, memberId) {
        if (!this._membersBySubject.has(subjectKey)) this._membersBySubject.set(subjectKey, new Set());
        this._membersBySubject.get(subjectKey).add(memberId);
        this.recordJoin(subjectKey, memberId);
    }

    /** @param {string} subjectKey @param {string} memberId */
    leave(subjectKey, memberId) {
        const members = this._membersBySubject.get(subjectKey);
        if (members === undefined || !members.delete(memberId)) return;
        if (members.size === 0) this._membersBySubject.delete(subjectKey);
        this.recordLeave(subjectKey, memberId);
    }

    /** @param {string} subjectKey @param {string} memberId */
    recordJoin(subjectKey, memberId) {
        this._write(this._topicStore.sadd(SubjectKeys.members(subjectKey), memberId), `join ${subjectKey}`);
    }

    /** @param {string} subjectKey @param {string} memberId */
    recordLeave(subjectKey, memberId) {
        this._write(this._topicStore.srem(SubjectKeys.members(subjectKey), memberId), `leave ${subjectKey}`);
    }

    /** @param {string} key @param {string} value */
    recordValue(key, value) {
        this._write(this._topicStore.set(key, value), `set ${key}`);
    }

    /** @param {string} key */
    recordDelete(key) {
        this._write(this._topicStore.del(key), `del ${key}`);
    }

    _write(write, label) {
        write.catch((error) => this._logger.logError(`topic store write (${label}) failed`, error));
    }
}
