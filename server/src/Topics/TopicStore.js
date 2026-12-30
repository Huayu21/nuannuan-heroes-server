export class TopicStore {
    static TYPE = Object.freeze({ STRING: "string", HASH: "hash", SET: "set" });

    constructor() {
        this._entries = new Map();
    }

    /** @param {string} key @returns {Promise<string | null>} */
    async get(key) {
        return this._entryOf(key, TopicStore.TYPE.STRING)?.value ?? null;
    }

    /** @param {string} key @param {string} value @returns {Promise<void>} */
    async set(key, value) {
        TopicStore._requireText(key, "key");
        TopicStore._requireText(value, "value");
        this._entries.set(key, { type: TopicStore.TYPE.STRING, value });
    }

    /** @param {...string} keys @returns {Promise<number>} deleted key count */
    async del(...keys) {
        let deletedCount = 0;
        for (const key of keys) if (this._entries.delete(key)) deletedCount += 1;
        return deletedCount;
    }

    /** @param {string} prefix @returns {Promise<string[]>} */
    async keysWithPrefix(prefix) {
        TopicStore._requireText(prefix, "prefix");
        return [...this._entries.keys()].filter(key => key.startsWith(prefix));
    }

    /** @param {string} key @param {string} field @returns {Promise<string | null>} */
    async hget(key, field) {
        return this._entryOf(key, TopicStore.TYPE.HASH)?.value.get(field) ?? null;
    }

    /** @param {string} key @param {string} field @param {string} value @returns {Promise<number>} 1 = a new field, 0 = an updated field */
    async hset(key, field, value) {
        TopicStore._requireText(field, "field");
        TopicStore._requireText(value, "value");
        const fields = this._entryOrNew(key, TopicStore.TYPE.HASH, () => new Map()).value;
        const isNewField = !fields.has(field);
        fields.set(field, value);
        return isNewField ? 1 : 0;
    }

    /** @param {string} key @param {...string} fields @returns {Promise<number>} deleted field count */
    async hdel(key, ...fields) {
        const entry = this._entryOf(key, TopicStore.TYPE.HASH);
        if (entry === null) return 0;
        let deletedCount = 0;
        for (const field of fields) if (entry.value.delete(field)) deletedCount += 1;
        if (entry.value.size === 0) this._entries.delete(key);
        return deletedCount;
    }

    /** @param {string} key @returns {Promise<Object<string, string>>} */
    async hgetall(key) {
        const entry = this._entryOf(key, TopicStore.TYPE.HASH);
        return entry === null ? {} : Object.fromEntries(entry.value);
    }

    /** @param {string} key @param {...string} members @returns {Promise<number>} added member count */
    async sadd(key, ...members) {
        for (const member of members) TopicStore._requireText(member, "member");
        const set = this._entryOrNew(key, TopicStore.TYPE.SET, () => new Set()).value;
        let addedCount = 0;
        for (const member of members) {
            if (set.has(member)) continue;
            set.add(member);
            addedCount += 1;
        }
        return addedCount;
    }

    /** @param {string} key @param {...string} members @returns {Promise<number>} removed member count */
    async srem(key, ...members) {
        const entry = this._entryOf(key, TopicStore.TYPE.SET);
        if (entry === null) return 0;
        let removedCount = 0;
        for (const member of members) if (entry.value.delete(member)) removedCount += 1;
        if (entry.value.size === 0) this._entries.delete(key);
        return removedCount;
    }

    /** @param {string} key @returns {Promise<string[]>} */
    async smembers(key) {
        const entry = this._entryOf(key, TopicStore.TYPE.SET);
        return entry === null ? [] : [...entry.value];
    }

    /** @param {string} key @param {string} member @returns {Promise<boolean>} */
    async sismember(key, member) {
        return this._entryOf(key, TopicStore.TYPE.SET)?.value.has(member) ?? false;
    }

    /** @param {string} key @returns {Promise<number>} */
    async scard(key) {
        return this._entryOf(key, TopicStore.TYPE.SET)?.value.size ?? 0;
    }

    _entryOf(key, type) {
        TopicStore._requireText(key, "key");
        const entry = this._entries.get(key);
        if (entry === undefined) return null;
        if (entry.type !== type) throw new TypeError(`WRONGTYPE key ${key} holds a ${entry.type}, not a ${type}`);
        return entry;
    }

    _entryOrNew(key, type, newValue) {
        const entry = this._entryOf(key, type);
        if (entry !== null) return entry;
        const created = { type, value: newValue() };
        this._entries.set(key, created);
        return created;
    }

    static _requireText(value, what) {
        if (typeof value !== "string") throw new TypeError(`store ${what} must be a string, got ${typeof value}`);
    }
}
