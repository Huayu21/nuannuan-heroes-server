import { LoginSession } from "./LoginSession.js";

export class NmcoTopic {
    constructor({ logger, runtime }) {
        this._logger = logger;
        this._runtime = runtime;
        this._sessionsBySn = new Map();
        this._regsSocketBySnSha256 = new Map();
        this._snByRegsSocket = new Map();
        this._snByNmcoSocket = new Map();
    }

    /** @param {string} sn @returns {LoginSession} */
    openSession(sn) {
        const openedSession = this._sessionsBySn.get(sn);
        if (openedSession !== undefined) return openedSession;
        const loginSession = new LoginSession(sn);
        this._sessionsBySn.set(sn, loginSession);
        loginSession.sessionHandles.keep(() => this._dropSession(loginSession));
        return loginSession;
    }

    closeSession(sn) {
        this._sessionsBySn.get(sn)?.sessionHandles.close();
    }

    /** @param {string} sn @param {() => void} cancel @returns {() => void} release */
    keepUntilSessionCloses(sn, cancel) {
        return this._sessionsBySn.get(sn).sessionHandles.keep(cancel);
    }

    _dropSession(loginSession) {
        const { sn } = loginSession;
        if (loginSession.regsSocket !== null) this.detachRegs(loginSession.regsSocket);
        if (loginSession.nmcoSocket !== null) this.detachNmco(loginSession.nmcoSocket);
        this._regsSocketBySnSha256.delete(this._runtime.sha256Hex(sn));
        this._sessionsBySn.delete(sn);
        this._logger.log(`state: sn=${sn} logout -> session cleared`);
    }

    // regs line argument = "<game>:<base64 sha256(sn)>"
    regs(regsArgument, regsSocket) {
        const sha256Hex = Buffer.from(regsArgument.split(":").pop(), "base64").toString("hex");
        this._regsSocketBySnSha256.set(sha256Hex, regsSocket);
    }

    detachRegs(regsSocket) {
        for (const [sha256Hex, socket] of this._regsSocketBySnSha256) if (socket === regsSocket) this._regsSocketBySnSha256.delete(sha256Hex);
        const sn = this._snByRegsSocket.get(regsSocket);
        this._snByRegsSocket.delete(regsSocket);
        const loginSession = sn === undefined ? undefined : this._sessionsBySn.get(sn);
        if (loginSession?.regsSocket === regsSocket) loginSession.regsSocket = null;
    }

    nmcoHello(sn, nmcoSocket) {
        const loginSession = this.openSession(sn);
        loginSession.nmcoSocket = nmcoSocket;
        this._snByNmcoSocket.set(nmcoSocket, sn);
        const regsSocket = this._regsSocketBySnSha256.get(this._runtime.sha256Hex(sn));
        if (regsSocket === undefined) return;
        loginSession.regsSocket = regsSocket;
        this._snByRegsSocket.set(regsSocket, sn);
    }

    detachNmco(nmcoSocket) {
        const sn = this._snByNmcoSocket.get(nmcoSocket);
        this._snByNmcoSocket.delete(nmcoSocket);
        const loginSession = sn === undefined ? undefined : this._sessionsBySn.get(sn);
        if (loginSession?.nmcoSocket === nmcoSocket) loginSession.nmcoSocket = null;
    }
}
