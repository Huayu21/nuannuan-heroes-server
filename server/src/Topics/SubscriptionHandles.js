export class SubscriptionHandles {
    constructor() {
        this._unsubscribes = [];
        this._isClosed = false;
    }

    get isClosed() {
        return this._isClosed;
    }

    /** @param {() => void} unsubscribe @returns {() => void} release: forget the unsubscribe without running it */
    keep(unsubscribe) {
        if (this._isClosed) {
            unsubscribe();
            return () => {};
        }
        const kept = () => unsubscribe();
        this._unsubscribes.push(kept);
        return () => {
            const index = this._unsubscribes.indexOf(kept);
            if (index !== -1) this._unsubscribes.splice(index, 1);
        };
    }

    close() {
        if (this._isClosed) return;
        this._isClosed = true;
        const unsubscribesLastFirst = this._unsubscribes.reverse();
        this._unsubscribes = [];
        const errors = [];
        for (const unsubscribe of unsubscribesLastFirst) {
            try {
                unsubscribe();
            } catch (error) {
                errors.push(error);
            }
        }
        if (errors.length === 1) throw errors[0];
        if (errors.length > 1) throw new AggregateError(errors, `${errors.length} unsubscribes failed`);
    }
}
