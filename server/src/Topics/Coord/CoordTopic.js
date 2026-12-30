import { CoordSession } from "./CoordSession.js";

export class CoordTopic {
    constructor({ logger, worldTopic }) {
        this._logger = logger;
        this._worldTopic = worldTopic;
        this._sessionBySocket = new Map();
    }

    /** @returns {CoordSession} */
    openLeg(socket, clockT0Ms) {
        const candidates = this._worldTopic.expeditionSnsAtAddress(socket.remoteAddress);
        const sn = candidates.length === 1 ? candidates[0] : null;
        const session = new CoordSession(socket, { clockT0Ms, sn, logger: this._logger });
        this._sessionBySocket.set(socket, session);
        this._logger.log(`state: coord leg ${socket.remoteAddress}:${socket.remotePort} -> sn=${sn ?? "unbound"}`);
        return session;
    }

    /** @returns {CoordSession | null} */
    session(socket) {
        return this._sessionBySocket.get(socket) ?? null;
    }

    closeLeg(socket) {
        this._sessionBySocket.delete(socket);
    }

    /** @param {object[]} entities @param {(entity: object) => { plain: Buffer, label: string }} sendOf */
    sendEntities(entities, sendOf) {
        for (const entity of entities) {
            const { plain, label } = sendOf(entity);
            const session = this.session(entity.socket);
            if (session === null) {
                this._logger.log(`coord -> ${label} dropped (leg gone)`);
                continue;
            }
            session.send(plain, label);
        }
    }
}
