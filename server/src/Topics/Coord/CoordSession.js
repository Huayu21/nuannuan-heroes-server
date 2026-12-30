export class CoordSession {
    static PHASE_AWAIT_PUBKEY = "awaitPubkey";
    static PHASE_AWAIT_ACCEPT = "awaitAccept";
    static PHASE_AWAIT_PING = "awaitPing";
    static PHASE_STEADY = "steady";
    static PHASE_CLOSED = "closed";
    static WRITE_CHUNK_BYTES = 65536;

    constructor(socket, { clockT0Ms, sn, logger }) {
        this.socket = socket;
        this.sn = sn;
        this.phase = CoordSession.PHASE_AWAIT_PUBKEY;
        this.clockT0Ms = clockT0Ms;
        this.plain = Buffer.alloc(0);
        this._logger = logger;
    }

    consume(data) {
        this.plain = this.plain.length === 0 ? Buffer.from(data) : Buffer.concat([this.plain, data]);
        return this.plain;
    }

    commitConsumed(byteCount) {
        this.plain = Buffer.from(this.plain.subarray(byteCount));
    }

    enterPhase(phase) {
        this.phase = phase;
    }

    send(plain, label) {
        for (let at = 0; at < plain.length; at += CoordSession.WRITE_CHUNK_BYTES) {
            this.socket.write(plain.subarray(at, Math.min(at + CoordSession.WRITE_CHUNK_BYTES, plain.length)));
        }
        this._logger.recordTcpOutput?.(`frame coord s2c ${label}`, plain);
    }
}
