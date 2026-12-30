import net from "node:net";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

export class PgliteDbServer {
    /**
     * a fixed port is checked free before the data folder is opened: a taken one rejects with its EADDRINUSE and opens nothing
     * @param {{ dataDir: string, host: string, port: number, maxConnections: number }} options @returns {Promise<PgliteDbServer>}
     */
    static async startAsync({ dataDir, host, port, maxConnections }) {
        if (port !== 0) await PgliteDbServer._assertPortFreeAsync(host, port);
        const pglite = await PGlite.create(dataDir);
        const socketServer = new PGLiteSocketServer({ db: pglite, host, port, maxConnections });
        await socketServer.start();
        return new PgliteDbServer(pglite, socketServer);
    }

    // listen and close at once: a taken port rejects with the listen error (code EADDRINUSE)
    static _assertPortFreeAsync(host, port) {
        return new Promise((resolve, reject) => {
            const probe = net.createServer();
            probe.once("error", reject);
            probe.listen(port, host, () => probe.close(() => resolve()));
        });
    }

    constructor(pglite, socketServer) {
        this._pglite = pglite;
        this._socketServer = socketServer;
    }

    /** @param {(client: { clientAddress: string, clientPort: number }) => void} listener a client connected */
    onConnection(listener) {
        this._socketServer.addEventListener("connection", event => listener(event.detail));
    }

    get connectionString() {
        return `postgres://postgres@${this._socketServer.getServerConn()}/postgres`;
    }

    async stopAsync() {
        await this._socketServer.stop();
        await this._pglite.close();
    }
}
