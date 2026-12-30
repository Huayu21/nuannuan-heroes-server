import { SubscriptionHandles } from "../../Topics/SubscriptionHandles.js";

export class TCPController {
    constructor({ logger }) {
        this._logger = logger;
        this._connectionHandles = new Map();
    }

    listen() {
        return {
            onConnect: this.onConnect.bind(this),
            onData: this.onData.bind(this),
            onEnd: this.onEnd.bind(this),
            onError: this.onError.bind(this),
            onClose: this.onClose.bind(this),
        };
    }

    onConnect(socket) {
        this._logger.log(`TCP connected: ${this._describe(socket)}`);
        this._connectionHandles.set(socket, new SubscriptionHandles());
    }

    onData() {}

    onEnd(socket) {
        this.closeConnection(socket);
    }

    onError(socket, error) {
        this._logger.logError(`TCP error: ${this._describe(socket)}`, error);
        this.closeConnection(socket);
    }

    onClose(socket, hadError) {
        this._logger.log(`TCP close: ${this._describe(socket)}, hadError: ${hadError}`);
        this.closeConnection(socket);
    }

    /** @returns {() => void} release */
    keepOnClose(socket, unsubscribe) {
        return this._connectionHandles.get(socket).keep(unsubscribe);
    }

    closeConnection(socket) {
        const handles = this._connectionHandles.get(socket);
        if (handles === undefined) return;
        this._connectionHandles.delete(socket);
        handles.close();
    }

    _describe(socket) {
        return `${socket.remoteAddress}:${socket.remotePort} -> ${socket.localAddress}:${socket.localPort}`;
    }

    _traceTcp(label, input, action) {
        return this._logger.traceTcp ? this._logger.traceTcp(label, input, action) : action();
    }
}
