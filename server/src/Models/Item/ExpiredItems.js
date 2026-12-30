// an item past its expiry: items.val expires_at (unix ms) at or before now; no expires_at = never
export class ExpiredItems {
    /** @param {{ expires_at?: number | null }} val items.val @param {number} now unix ms @returns {boolean} */
    static isExpired(val, now) {
        return val.expires_at !== undefined && val.expires_at !== null && Number(val.expires_at) <= now;
    }
}
