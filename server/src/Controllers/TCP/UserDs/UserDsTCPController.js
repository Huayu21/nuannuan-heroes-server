import { TCPController } from "../TCPController.js";
import { WorldWire } from "../../../Models/Wires/WorldWire.js";
import { PartyRequests } from "../../../Models/Party/PartyRequests.js";
import { UserDsRequests } from "../../../Models/Party/UserDsRequests.js";

class RelayConnection {
    constructor(cipher) {
        this.cipher = cipher;
        this.plain = Buffer.alloc(0);
        this.party = null;
        this.relay = null;
        this.isLoggedIn = false;
        this.chain = Promise.resolve();
    }
}

// :28018 userDS relay (BattleService.pushUserDs*): world keying and framing; the first c2s frame is the userDS login
export class UserDsTCPController extends TCPController {
    static REQUEST_HANDLERS = new Map([
        [UserDsRequests.TOKEN.READY, "_onReady"],
        [UserDsRequests.TOKEN.REGISTER_SERVER, "_onRegisterServerAsync"],
        [UserDsRequests.TOKEN.FIGHT_LOAD_2, "_onFightLoad2Async"],
        [UserDsRequests.TOKEN.HEARTBEAT, "_onHeartbeat"],
        [UserDsRequests.TOKEN.OWN_NAME_QUERY, "_onOwnNameQueryAsync"],
        [UserDsRequests.TOKEN.PET_LIST, "_onPetListAsync"],
        [UserDsRequests.TOKEN.BATTLE_RESULT, "_onBattleResultAsync"],
        [UserDsRequests.TOKEN.BATTLE_ANIMATION_REPORT, "_onBattleAnimationReport"],
        [UserDsRequests.TOKEN.BASKET_UPDATE, "_onBasketUpdate"],
        [UserDsRequests.TOKEN.QUICK_SLOT_USE, "_onQuickSlotUseAsync"],
        [UserDsRequests.TOKEN.REVIVE_ITEM_USE, "_onReviveItemUseAsync"],
    ]);

    constructor({ logger, runtime, battleService }) {
        super({ logger });
        this._runtime = runtime;
        this._battleService = battleService;
        this._connections = new Map();
        // every chain promise handed out by _enqueue (and the relay-closed continuation) until it settles
        this._chainPromises = new Set();
    }

    _trackChain(chain) {
        this._chainPromises.add(chain);
        const release = () => { this._chainPromises.delete(chain); };
        chain.then(release, release);
    }

    /** @returns {Promise[]} the relay task chains still running (graceful shutdown drain) */
    pendingWork() {
        return [...this._chainPromises];
    }

    onConnect(socket) {
        super.onConnect(socket);
        this.keepOnClose(socket, () => this._detach(socket));
        const connection = new RelayConnection(WorldWire.serverCipher(this._runtime.randomBytes(4).readUInt32BE(0)));
        this._connections.set(socket, connection);
        socket.write(connection.cipher.keying);
        this._logger.recordTcpOutput?.("frame userDS s2c keying", connection.cipher.keying);
        connection.relay = { write: (frames) => this._write(socket, frames), end: () => socket.end() };
        const attached = this._battleService.pushUserDsConnect(socket.remoteAddress, connection.relay);
        if (attached === null) return;
        connection.party = attached.party;
        this.keepOnClose(socket, attached.releasePartyIdCancel);
    }

    onData(socket, data) {
        super.onData(socket, data);
        const connection = this._connections.get(socket);
        if (connection === undefined) return;
        try {
            connection.plain = Buffer.concat([connection.plain, connection.cipher.decrypt(data)]);
            for (;;) {
                if (!connection.isLoggedIn) {
                    const login = UserDsRequests.login2(connection.plain);
                    if (login === null) break;
                    const raw = connection.plain.subarray(0, login.frameLen);
                    connection.plain = connection.plain.subarray(login.frameLen);
                    connection.isLoggedIn = true;
                    this._enqueue(socket, "login", raw, () => this._loginAsync(connection, login.entityId));
                    continue;
                }
                const frame = WorldWire.peekClientTagFrame(connection.plain, 0);
                if (frame === null) break;
                connection.plain = connection.plain.subarray(frame.frameLen);
                this._enqueue(socket, `tag=${frame.tag} guid=${WorldWire.requestToken(frame.body)}`, frame.body, () => this._dispatchAsync(connection, frame.body));
            }
        } catch (error) {
            this._logger.logError("userDS relay c2s decode failed", error, connection.plain);
            connection.plain = Buffer.alloc(0);
        }
    }

    async _loginAsync(connection, entityId) {
        if (connection.party === null) return this._logger.log(`userDS relay <- login of entity ${entityId} without a ship -> no answer`);
        return this._battleService.pushUserDsLogin(connection.party, entityId);
    }

    async _dispatchAsync(connection, body) {
        const { party } = connection;
        const battle = this._battleService;
        if (party === null || party.userDs === null) return battle.logRelayQuestion(party, body);
        const handlerName = UserDsTCPController.REQUEST_HANDLERS.get(WorldWire.requestToken(body));
        if (handlerName !== undefined) return await this[handlerName].call(this, party, body);
        return battle.logRelayQuestion(party, body);
    }

    _onReady(party, body) {
        return this._battleService.pushUserDsReady(party);
    }

    async _onRegisterServerAsync(party, body) {
        return await this._battleService.pushUserDsRegisterServerAsync(party, PartyRequests.registerServer2(body));
    }

    async _onFightLoad2Async(party, body) {
        return await this._battleService.pushUserDsFightLoad2Async(party);
    }

    _onHeartbeat(party, body) {
        return this._battleService.pushUserDsHeartbeat(party);
    }

    async _onOwnNameQueryAsync(party, body) {
        const name = WorldWire.ownNameQueryName(body);
        return name === null ? this._battleService.logRelayQuestion(party, body) : await this._battleService.pushUserDsOwnNameRecordAsync(party, name);
    }

    async _onPetListAsync(party, body) {
        return await this._battleService.pushUserDsPetListAsync(party);
    }

    async _onBattleResultAsync(party, body) {
        return await this._battleService.pushUserDsBattleResultAsync(party, UserDsRequests.memberIndex2(body));
    }

    _onBattleAnimationReport(party, body) {
        return this._battleService.pushUserDsBattleAnimationReport(party, body);
    }

    _onBasketUpdate(party, body) {
        return this._battleService.pushUserDsBasketUpdate(party, UserDsRequests.memberIndex2(body));
    }

    async _onQuickSlotUseAsync(party, body) {
        return await this._battleService.pushUserDsQuickSlotUseAsync(party, UserDsRequests.quickSlotUse2(body));
    }

    async _onReviveItemUseAsync(party, body) {
        return await this._battleService.pushUserDsReviveItemUseAsync(party, UserDsRequests.reviveItemUse2(body));
    }

    _enqueue(socket, request, input, answerAsync) {
        const connection = this._connections.get(socket);
        connection.chain = connection.chain
            .then(() => this._traceTcp(`frame userDS c2s ${request}`, input, async () => {
                try {
                    return await answerAsync();
                } catch (error) {
                    this._logger.logError("userDS relay task failed", error);
                }
            }));
        this._trackChain(connection.chain);
    }

    _write(socket, frames) {
        const connection = this._connections.get(socket);
        if (connection === undefined || socket.destroyed || socket.writableEnded) return;
        for (const frame of frames) {
            socket.write(connection.cipher.encrypt(frame));
            this._logger.recordTcpOutput?.("frame userDS s2c", frame);
        }
    }

    _detach(socket) {
        const connection = this._connections.get(socket);
        if (connection === undefined) return;
        this._connections.delete(socket);
        this._trackChain(connection.chain.then(() => {
            if (connection.party === null) return;
            this._battleService.handleUserDsRelayClosed(connection.party, connection.relay);
            this._logger.log(`userDS relay of party ${connection.party.partyId} closed`);
        }));
    }
}
