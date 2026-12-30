import url from "node:url";
import path from "node:path";
import net from "node:net";

import { PgliteDbServer } from "./src/PgliteDbServer.js";

const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)));
const [dbPortArgument, dbDirectoryArgument] = process.argv.slice(2);
const DB_PORT = Number(dbPortArgument);
if (!dbPortArgument || !Number.isInteger(DB_PORT) || DB_PORT < 1 || DB_PORT > 65535) {
    console.error("usage: node pglite.js <port> [<dataFolder>]   (no dataFolder = in-memory, nothing persists)");
    process.exit(1);
}
const dataDir = dbDirectoryArgument ? path.join(root, dbDirectoryArgument) : "memory://";
const DB_MAX_CONNECTIONS = 20;

const inUse = await new Promise(resolve => {
    const probe = net.createServer();
    probe.once("error", () => resolve(true));
    probe.listen(DB_PORT, "127.0.0.1", () => probe.close(() => resolve(false)));
});
if (inUse) {
    console.log(`pglite is already serving on 127.0.0.1:${DB_PORT}`);
    process.exit(0);
}

let server;
try {
    server = await PgliteDbServer.startAsync({ dataDir, host: "127.0.0.1", port: DB_PORT, maxConnections: DB_MAX_CONNECTIONS });
} catch (error) {
    if (error.code === "EADDRINUSE") console.log(`pglite is already serving on 127.0.0.1:${DB_PORT}`);
    else console.error(error);
    process.exit(error.code === "EADDRINUSE" ? 0 : 1);
}
console.log(`pglite ${server.connectionString} (up to ${DB_MAX_CONNECTIONS} connections)`);
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
    process.on(signal, async () => { try { await server.stopAsync(); } catch { /* closing anyway */ } process.exit(0); });
}
