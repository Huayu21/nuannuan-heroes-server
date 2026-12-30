import { TCPController } from "../TCPController.js";

export class CoordTCPController extends TCPController {
    constructor({ logger, coordService }) {
        super({ logger });
        this._coordService = coordService;
    }

    onConnect(socket) {
        super.onConnect(socket);
        this.keepOnClose(socket, () => this._coordService.handleClosed(socket));
        const releaseSessionCancel = this._coordService.answerConnect(socket);
        if (releaseSessionCancel !== null) this.keepOnClose(socket, releaseSessionCancel);
    }

    onData(socket, data) {
        this._coordService.answerData(socket, data);
    }
}
