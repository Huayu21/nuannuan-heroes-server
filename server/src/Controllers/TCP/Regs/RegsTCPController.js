import { TCPController } from "../TCPController.js";

// :8913 line protocol: "regs:<game>:<base64 sha256(sn)>\n" -> "regs\n"; "ping\n" -> "pong\n".
export class RegsTCPController extends TCPController {
    static REPLY_REGS = Buffer.from("regs\n", "ascii");
    static REPLY_PONG = Buffer.from("pong\n", "ascii");
    static REGS_PREFIX = "regs:";
    static PING = "ping";

    constructor({ logger, nmcoTopic }) {
        super({ logger });
        this._nmcoTopic = nmcoTopic;
        this._pending = new Map();
    }

    onConnect(socket) {
        super.onConnect(socket);
        this._pending.set(socket, Buffer.alloc(0));
        this.keepOnClose(socket, () => this._detach(socket));
    }

    onData(socket, data) {
        const chunk = Buffer.concat([this._pending.get(socket), data]);
        let lineStart = 0;
        let newline;
        while ((newline = chunk.indexOf(0x0A, lineStart)) !== -1) {
            const bytes = chunk.subarray(lineStart, newline + 1);
            this._traceTcp("frame regs c2s", bytes, () => this._answerLine(socket, bytes.toString("ascii", 0, bytes.length - 1)));
            lineStart = newline + 1;
        }
        this._pending.set(socket, Buffer.from(chunk.subarray(lineStart)));
    }

    _answerLine(socket, line) {
        if (line.startsWith(RegsTCPController.REGS_PREFIX)) {
            this._nmcoTopic.regs(line.substring(RegsTCPController.REGS_PREFIX.length), socket);
            socket.write(RegsTCPController.REPLY_REGS);
            this._logger.recordTcpOutput?.("frame regs s2c", RegsTCPController.REPLY_REGS);
            this._logger.log(`regs <- regs line -> regs`);
            return;
        }
        if (line === RegsTCPController.PING) {
            socket.write(RegsTCPController.REPLY_PONG);
            this._logger.recordTcpOutput?.("frame regs s2c", RegsTCPController.REPLY_PONG);
            return;
        }
        this._logger.logError(`regs <- unknown line ${line.length}B -> no reply`);
    }

    _detach(socket) {
        this._pending.delete(socket);
        this._nmcoTopic.detachRegs(socket);
    }
}
