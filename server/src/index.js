import url from "node:url";
import path from "node:path";
import fs from "node:fs";

import { Program } from "./Program.js";
import { Logger } from "./Logger.js";
import { Runtime } from "./Runtime.js";
import { Db } from "./Repos/Db/Db.js";

// P1-15: the monotonic origin of the boot timings (boot: <stage> <ms>ms lines and the total)
const bootStart = performance.now();

function fail(message) {
    console.error(message);
    process.exit(1);
}
// everything that defines the instance is a command-line argument, stated explicitly by the caller: the language (the
// per-language db3 rows = the data dialect), the LAN IP the clients are told, the database connection string, the
// game folder for PvP (empty = no PvP), and the game-data file the boot builds. The launcher passes all five.
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
// the optional trailing "debug" argument turns on the DEBUG lane: every world/village frame as one structured line
// (direction, sn, per-socket sequence, paired ask, tag, guid, body length)
const argv = process.argv.slice(2);
const debug = argv.at(-1) === "debug";
const [language, bootHost, connectionString, gameFolder] = debug ? argv.slice(0, -1) : argv;
if (!Program.LANGUAGES.includes(language) || !bootHost || !connectionString || gameFolder === undefined) fail('usage: node src/index.js <en|cn|tw|kr> <serverHost> <connectionString> <gameFolder|""> [debug]   (empty gameFolder = no PvP; the trailing debug = the DEBUG frame lane)');
// the certificate files live in the server folder (README, Install step 2)
const pfxPath = path.join(root, Program.CERT_PFX_FILE);
const certificatePemPath = path.join(root, Program.CERT_PEM_FILE);
for (const file of [pfxPath, certificatePemPath]) {
    if (!fs.existsSync(file)) fail(`missing ${file}: create it first (README.md, Install step 2)`);
}

const logger = new Logger(path.join(root, ".log"), { debug });
const connectStart = performance.now();
const db = Db.connect(connectionString, { maxConnections: 1, logger });
db.onConnectionError((error) => logger.logError("database connection lost", error));
logger.log(`database: ${connectionString.replace(/\/\/[^@]*@/, "//***@")}`);
logger.log(`boot: database connect ${(performance.now() - connectStart).toFixed(1)}ms`);
globalThis.program = await Program.createAsync({ logger, runtime: new Runtime(bootHost), db, certificatePemPath, gameDirectory: gameFolder || null, language, bootStart });
await program.startAsync({ pfxPath, passphrase: Program.CERT_PFX_PASSPHRASE });
