// A char deleted on the character select: chars.deleting_at = when the first delete froze it (it stays listed, its
// deletion can be canceled); a delete of a frozen char soft-deletes it (chars.deleted_at, the row kept), it leaves the roster.
export class CharDeletion {
    /** @param {bigint | null | undefined} deletingAt unix ms */
    static isDeleting(deletingAt) {
        return deletingAt !== null && deletingAt !== undefined;
    }
}
