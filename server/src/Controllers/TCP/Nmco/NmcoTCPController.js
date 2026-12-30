import { TCPController } from "../TCPController.js";
import { NmcoFlow } from "../../../Models/Wires/NmcoFlow.js";

export class NmcoTCPController extends TCPController {
    static FRAME_HANDLERS = new Map([
        [NmcoFlow.TYPE_HELLO, "_onHello"],
        [NmcoFlow.TYPE_SIGN_IN, "_onSignInAsync"],
        [NmcoFlow.TYPE_LOGOUT, "_logout"],
    ]);

    constructor({ logger, nmcoTopic, userService, drainClientAsync = null, onClientExit = null }) {
        super({ logger });
        this._nmcoTopic = nmcoTopic;
        this._userService = userService;
        this._drainClientAsync = drainClientAsync;
        this._onClientExit = onClientExit;
        this._pending = new Map();
        this._chains = new Map();
        // every chain promise handed out by onData until it settles (a closed socket drops its _chains entry first)
        this._chainPromises = new Set();
    }

    onConnect(socket) {
        super.onConnect(socket);
        this._pending.set(socket, Buffer.alloc(0));
        this.keepOnClose(socket, () => this._detach(socket));
    }

    onData(socket, data) {
        const buffer = Buffer.concat([this._pending.get(socket), data]);
        let offset = 0;
        let length;
        while ((length = NmcoFlow.frameLength(buffer, offset)) !== null) {
            const wire = Buffer.from(buffer.subarray(offset, offset + length));
            offset += length;
            this._chains.set(socket, (this._chains.get(socket) ?? Promise.resolve())
                .then(() => this._traceTcp(`frame nmco c2s type=${NmcoFlow.frameType(wire)}`, wire, async () => {
                    try {
                        return await this._dispatchAsync(socket, wire);
                    } catch (error) {
                        this._logger.logError("nmco frame failed", error);
                    }
                })));
            this._trackChain(this._chains.get(socket));
        }
        this._pending.set(socket, Buffer.from(buffer.subarray(offset)));
    }

    _trackChain(chain) {
        this._chainPromises.add(chain);
        const release = () => { this._chainPromises.delete(chain); };
        chain.then(release, release);
    }

    /** @returns {Promise[]} the frame chains still running (graceful shutdown drain) */
    pendingWork() {
        return [...this._chainPromises];
    }

    async _dispatchAsync(socket, wire) {
        const handlerName = NmcoTCPController.FRAME_HANDLERS.get(NmcoFlow.frameType(wire));
        if (handlerName !== undefined) return await this[handlerName].call(this, socket, wire);
        return this._logger.logError(`nmco <- unknown type${NmcoFlow.frameType(wire)} ${wire.length}B -> no reply`);
    }

    _onHello(socket, wire) {
        return this._userService.answerHello(socket, wire);
    }

    async _onSignInAsync(socket, wire) {
        return await this._userService.answerSignInAsync(socket, wire);
    }

    // the client logs out: answer first (type54), let the world connection finish the frames it already sent (the last
    // settings uploads run while the session still names the char), then drop the session and report the client exit
    async _logout(socket, wire) {
        const sn = this._userService.answerLogout(socket, wire);
        if (this._drainClientAsync !== null) {
            try {
                await this._drainClientAsync(sn);
            } catch (error) {
                this._logger.logError(`nmco logout drain of sn=${sn} failed`, error);
            }
        }
        this._nmcoTopic.closeSession(sn);
        if (this._onClientExit !== null) this._onClientExit(sn, "client logout");
    }

    _detach(socket) {
        this._pending.delete(socket);
        this._chains.delete(socket);
        this._nmcoTopic.detachNmco(socket);
    }
}
