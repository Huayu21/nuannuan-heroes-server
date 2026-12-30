import { usesMagicAttack } from "../Rules/StatRules.js";

// a before b: higher score first, then lower char id
const compareEntries = (a, b) => (b.score - a.score) || (a.charId < b.charId ? -1 : a.charId > b.charId ? 1 : 0);

/*
 * One stat ranking in memory: at most `capacity` entries { charId, score } in rank order (score desc, then charId asc), the
 * head / tail scores and charId -> position. Every method is synchronous, so concurrent requests cannot interleave inside
 * an update.
 */
export class StatRanking {
    static CAPACITY = 1000;
    static STAT_TYPE = Object.freeze({ ATTACK: 0, MAGIC_ATTACK: 1 });

    // 416 / 418 stat type of a class: 0 = ATK classes, 1 = MATK classes
    static statTypeOf(classId) {
        return usesMagicAttack(classId) ? StatRanking.STAT_TYPE.MAGIC_ATTACK : StatRanking.STAT_TYPE.ATTACK;
    }

    constructor(capacity) {
        this._capacity = capacity;
        /** @type {{ charId: bigint, score: number }[]} */
        this._entries = [];
        /** @type {Map<bigint, number>} */
        this._positionOf = new Map();
        this._headScore = null;
        this._tailScore = null;
    }

    get capacity() {
        return this._capacity;
    }

    get size() {
        return this._entries.length;
    }

    get isFull() {
        return this._entries.length >= this._capacity;
    }

    get headScore() {
        return this._headScore;
    }

    get tailScore() {
        return this._tailScore;
    }

    /** every entry at once (replaces the ranking) @param {{ charId: bigint, score: number }[]} entries */
    rebuild(entries) {
        this._entries = entries.map(({ charId, score }) => ({ charId, score })).sort(compareEntries).slice(0, this._capacity);
        this._positionOf = new Map(this._entries.map((entry, position) => [entry.charId, position]));
        this._keepEnds();
    }

    /**
     * the char's new score: its old entry leaves, the new one goes in by binary search; the entry past the capacity drops. A
     * full ranking rejects a score below the tail at once
     * @param {bigint} charId @param {number} score
     * @returns {number} the char's rank (1-based), -1 = not ranked
     */
    update(charId, score) {
        const old = this._take(charId);
        const entry = { charId, score };
        if (this.isFull && (score < this._tailScore || compareEntries(entry, this._entries.at(-1)) > 0)) {
            if (old !== -1) this._reindex(old, this._entries.length - 1);
            this._keepEnds();
            return -1;
        }
        const position = this._insertPosition(entry);
        this._entries.splice(position, 0, entry);
        if (this._entries.length > this._capacity) this._positionOf.delete(this._entries.pop().charId);
        const last = this._entries.length - 1;
        if (old === -1) this._reindex(position, last);
        else this._reindex(Math.min(old, position), Math.min(Math.max(old, position), last));
        this._keepEnds();
        return position + 1;
    }

    /** the char leaves the ranking @param {bigint} charId @returns {boolean} it was ranked */
    remove(charId) {
        const old = this._take(charId);
        if (old === -1) return false;
        this._reindex(old, this._entries.length - 1);
        this._keepEnds();
        return true;
    }

    /** @param {bigint} charId @returns {number} the rank (1-based), -1 = not ranked */
    rankOf(charId) {
        const position = this._positionOf.get(charId);
        return position === undefined ? -1 : position + 1;
    }

    /** the entries of ranks from .. from + count - 1 (1-based) @returns {{ rank: number, charId: bigint, score: number }[]} */
    range(from, count) {
        if (from < 1 || count < 1) return [];
        return this._entries.slice(from - 1, from - 1 + count).map((entry, index) => ({ rank: from + index, ...entry }));
    }

    /** page (1-based) of rowCount rows */
    page(page, rowCount) {
        return page < 1 ? [] : this.range((page - 1) * rowCount + 1, rowCount);
    }

    // removes the char's entry without reindexing; returns its old position, -1 = not ranked
    _take(charId) {
        const old = this._positionOf.get(charId);
        if (old === undefined) return -1;
        this._entries.splice(old, 1);
        this._positionOf.delete(charId);
        return old;
    }

    // the first position whose entry ranks after the new one
    _insertPosition(entry) {
        let low = 0;
        let high = this._entries.length;
        while (low < high) {
            const middle = (low + high) >>> 1;
            if (compareEntries(this._entries[middle], entry) < 0) low = middle + 1;
            else high = middle;
        }
        return low;
    }

    _reindex(from, to) {
        for (let position = from; position <= to; position += 1) this._positionOf.set(this._entries[position].charId, position);
    }

    _keepEnds() {
        this._headScore = this._entries[0]?.score ?? null;
        this._tailScore = this._entries.at(-1)?.score ?? null;
    }
}
