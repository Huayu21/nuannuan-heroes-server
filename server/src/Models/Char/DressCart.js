/** @typedef {{ product_key: string, unknown_flag: boolean, serialization: string }} DressCartRow */
/** @typedef {{ indices: number[], nextIndex: number }} DressCartIndices the session's cart index of each stored row, in row order */

// the dress-room cart: rows kept in the order added; the client names a row by a cart index the server gives, renumbered from 0
// at each login, then only counting up (a removed row's index is not given again)
export class DressCart {
    static NEW_ROW = 0xFFFFFFFF;
    // a new dress room's empty cart, and its favourite colours before any is saved
    static EMPTY = Object.freeze([]);
    static NO_FAVORITE_COLOURS = Object.freeze([]);

    /** the indices of a login: 0 .. n-1 @param {DressCartRow[]} rows @returns {DressCartIndices} */
    static freshIndices(rows) {
        return { indices: rows.map((row, position) => position), nextIndex: rows.length };
    }

    /** @param {DressCartRow[]} rows @param {DressCartIndices} cart @returns {{ cartIndex: number, row: DressCartRow }[]} */
    static entriesOf(rows, cart) {
        return rows.map((row, position) => ({ cartIndex: cart.indices[position], row }));
    }

    /**
     * NEW_ROW: the row added with the next index; a held index: that row replaced; any other index: null
     * @param {DressCartRow[]} rows @param {DressCartIndices} cart @param {number} cartIndex @param {DressCartRow} row
     * @returns {{ rows: DressCartRow[], cart: DressCartIndices, cartIndex: number, isNewRow: boolean } | null}
     */
    static add(rows, cart, cartIndex, row) {
        if (cartIndex === DressCart.NEW_ROW) {
            return { rows: [...rows, row], cart: { indices: [...cart.indices, cart.nextIndex], nextIndex: cart.nextIndex + 1 }, cartIndex: cart.nextIndex, isNewRow: true };
        }
        const position = cart.indices.indexOf(cartIndex);
        if (position === -1) return null;
        return { rows: rows.map((held, at) => (at === position ? row : held)), cart, cartIndex, isNewRow: false };
    }

    /**
     * @param {DressCartRow[]} rows @param {DressCartIndices} cart @param {number} cartIndex
     * @returns {{ rows: DressCartRow[], cart: DressCartIndices } | null} null = no row of that index
     */
    static remove(rows, cart, cartIndex) {
        const position = cart.indices.indexOf(cartIndex);
        if (position === -1) return null;
        return {
            rows: rows.filter((held, at) => at !== position),
            cart: { indices: cart.indices.filter((held, at) => at !== position), nextIndex: cart.nextIndex },
        };
    }
}
