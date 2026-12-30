import { DSCommandMessage } from "../../Models/Tags/Requests/DSCommandMessage.js";
import { DSHostConnectionEstablish } from "../../Models/Tags/Requests/DSHostConnectionEstablish.js";
import { DSHostConnectionQuery } from "../../Models/Tags/Requests/DSHostConnectionQuery.js";
import { FeatureTableUpstream } from "../../Models/Tags/Requests/FeatureTableUpstream.js";
import { PingMessage } from "../../Models/Tags/Requests/PingMessage.js";
import { PongMessage } from "../../Models/Tags/Requests/PongMessage.js";
import { PvpCommandMessage } from "../../Models/Tags/Requests/PvpCommandMessage.js";
import { PvpGameHostedMessage } from "../../Models/Tags/Requests/PvpGameHostedMessage.js";
import { PvpMemberInfoMessage } from "../../Models/Tags/Requests/PvpMemberInfoMessage.js";
import { PvpReportMessage } from "../../Models/Tags/Requests/PvpReportMessage.js";
import { RegisterServerMessage } from "../../Models/Tags/Requests/RegisterServerMessage.js";
// One PVP dedicated-server (srcds_x64) session:
// spawn -> channel-B callback -> Query/Establish bind ->
// Ping/Pong keep-alive -> kill the process tree it started.
// The server rule "no default parameter values" applies: options must be complete
// ({ ...PvpDedicatedServerSession.DEFAULT_OPTIONS, logger, ... }), stopAsync / sendMessage / sendPvpGameHosted take every
// argument, the encoder salt is passed explicitly.
// srcds arguments include DSAuxParams / DSAuxParamsEx; channel B port range
// DSServicePort..+11. (without DSAuxParams)
// Codec = Models/Pvp/Ds/ChannelBCodec.js.
import { EventEmitter } from "node:events";
import { spawn, execFile, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:net";
import { setPriority, constants as osConstants } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import {
    ChannelBDecoder, ChannelBEncoder, decodeMessage, encodeMessage, genericFrame, parseGenericFrame,
} from "../../Models/Pvp/Ds/ChannelBCodec.js";

const execFileAsync = promisify(execFile);

// srcds_x64.exe identity this session is written for
export const EXPECTED_SRCDS_IDENTITY = Object.freeze({
    sha256: "302f97bf8604c25c38e1c35f490885732276f679d804f67f05ce3a1f3bf925bb",
    size: 1748464,
});

// x64 channel-B TypeGUIDs (wire order):
// DSHostConnectionQuery  -> srcds answers DSHostConnectionEstablish{-owner_dsid};
// PingMessage{tag}       -> srcds answers PongMessage{same tag};
// DSCommandMessage       both directions;
// FeatureTableUpstream   first upstream frame, 34 (id,value) rows (SyncFeatureMatrix).
export const KNOWN_TYPE_GUIDS = Object.freeze({
    DSHostConnectionQuery: DSHostConnectionQuery.GUID.toLowerCase(),
    DSHostConnectionEstablish: DSHostConnectionEstablish.GUID.toLowerCase(),
    PingMessage: PingMessage.GUID.toLowerCase(),
    PongMessage: PongMessage.GUID.toLowerCase(),
    DSCommandMessage: DSCommandMessage.GUID.toLowerCase(),
    FeatureTableUpstream: FeatureTableUpstream.GUID.toLowerCase(),
    PvpGameHostedMessage: PvpGameHostedMessage.GUID.toLowerCase(),
    RegisterServerMessage: RegisterServerMessage.GUID.toLowerCase(),
    PvpCommandMessage: PvpCommandMessage.GUID.toLowerCase(),
    PvpReportMessage: PvpReportMessage.GUID.toLowerCase(),
    PvpMemberInfoMessage: PvpMemberInfoMessage.GUID.toLowerCase(),
});

const GUID_NAMES = Object.freeze(Object.fromEntries(Object.entries(KNOWN_TYPE_GUIDS).map(([name, guid]) => [guid, name])));

// DS / PvP enums; array index = wire value
export const DS_COMMAND_TYPE = Object.freeze([
    "ClientCmd", "StopDS", "ServerStarted", "StartFailTimer", "BlockEntering", "CheatOn", "CheatOff", "ReportFps",
]);
export const PVP_COMMAND_TYPE = Object.freeze([
    "StartGame", "AbortGame", "EndGame", "AllPlayerReady", "StartRound", "EndRound",
    "RegisteredPlayerQueue", "RegisteredPlayerGame", "UnregisteredPlayerQueue", "UnregisteredPlayerGame",
    "StateChanged", "ArenaStartingPlayerInfo", "ArenaEndGame",
]);
export const PVP_REPORT_TYPE = Object.freeze([
    "Hosted", "TeamChange", "RequestStart", "Score", "Kill", "Abusing", "Revive", "GodKill", "Win", "Draw",
]);

const DEFAULTS = Object.freeze({
    executableName: "srcds_x64.exe",
    callbackHost: "127.0.0.1",       // -connectip is always 127.0.0.1
    callbackPort: 27018,             // ServiceCoreSettings.DSServicePort
    callbackPortRetries: 11,         // retries port+1 while port - DSServicePort <= 10 -> DSServicePort..+11
    battlePortBase: 26000,           // ServiceCoreSettings.DSPort; -port = DSPort + PortIndex
    dsId: 0,                         // -owner_dsid; srcds echoes it raw in Establish
    portIndex: 0,
    isGiantRaid: true,               // a PvP srcds always gets +is_giant_raid 1
    dsAuxParams: "",                 // ServiceCoreSettings.DSAuxParams, format slot {3}; PvpDsLauncher passes its value
    dsAuxParamsEx: "",               // FeatureMatrix DSAuxParamsEx, appended after a space when non-empty
    handshakeWindowMs: 30000,        // 30000 (Establish arrives ~15s after connect)
    disconnectGraceMs: 5000,         // 5000 after a channel-B disconnect
    callbackTimeoutMs: 60000,        // module policy
    readinessTimeoutMs: 60000,       // module policy
    pingIntervalMs: 30000,           // Ping cadence 30000
    missedPongLimit: 10,             // LastPongID + 10 < PingID -> terminate
    upstreamSilenceLimitMs: 300000,  // fallback when Pong stops but the socket stays open
    stopWaitMs: 10000,
    gracefulQuitCommand: null,       // e.g. "quit" = DSCommandMessage{ClientCmd,"quit"} before the kill; default kill only
    gameHosted: null,                // { teamId, tag, config } -> PvpGameHosted right after bind
    logFrameHex: false,              // log every channel-B payload in full hex, both directions
    logger: null,                    // (line) => void; required
    signal: null,                    // AbortSignal | null
});

const EXIT_CODE_CRASH_MIN = 100;     // exit codes 100..110 counted as crash
const EXIT_CODE_CRASH_MAX = 110;

export function buildSrcdsArguments({ callbackHost, callbackPort, battlePort, dsAuxParams, isGiantRaid, ownerPid, dsId, dsAuxParamsEx }) {
    // command-line format, token order preserved:
    // -console -connectip {0} -connectport {1} -port {2} {3} +is_giant_raid {4} -nohltv -owner_pid {5} -owner_dsid {6}
    // + " " + FeatureMatrix DSAuxParamsEx when its length > 0
    return [
        "-console",
        "-connectip", callbackHost,
        "-connectport", String(callbackPort),
        "-port", String(battlePort),
        ...commandLineTokens(dsAuxParams),
        "+is_giant_raid", isGiantRaid ? "1" : "0",
        "-nohltv",
        "-owner_pid", String(ownerPid),
        "-owner_dsid", String(dsId),
        ...commandLineTokens(dsAuxParamsEx),
    ];
}

// a setting string goes into one Windows command line, so srcds sees it split on whitespace; valid while the setting has
// no quotes
function commandLineTokens(setting) {
    return setting.split(/\s+/).filter(Boolean);
}

function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms).unref?.());
}

async function isUdpPortBoundBy(port, pid) {
    const { stdout } = await execFileAsync("netstat", ["-ano", "-p", "UDP"], { windowsHide: true });
    return stdout.split(/\r?\n/).map((line) => line.trim().split(/\s+/))
        .some((cols) => cols[0] === "UDP" && cols[1]?.endsWith(`:${port}`) && Number(cols.at(-1)) === pid);
}

async function listProcesses() {
    const script = "Get-CimInstance Win32_Process | ForEach-Object { '{0},{1},{2}' -f $_.ProcessId,$_.ParentProcessId,$_.Name }";
    const { stdout } = await execFileAsync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], { windowsHide: true });
    return stdout.split(/\r?\n/).filter(Boolean).map((line) => {
        const [pid, parentPid, ...name] = line.split(",");
        return { pid: Number(pid), parentPid: Number(parentPid), name: name.join(",") };
    });
}

function descendantsOf(processes, rootPid) {
    const found = [];
    const frontier = [rootPid];
    while (frontier.length) {
        const parent = frontier.pop();
        for (const p of processes) {
            if (p.parentPid === parent && p.pid !== rootPid && !found.some((f) => f.pid === p.pid)) {
                found.push(p);
                frontier.push(p.pid);
            }
        }
    }
    return found;
}

// the image-name filter keeps a recycled PID of another program out of reach
function killProcessTree(pid, imageName) {
    const filter = imageName ? ["/FI", `IMAGENAME eq ${imageName}`] : [];
    spawnSync("taskkill", ["/PID", String(pid), ...filter, "/T", "/F"], { stdio: "ignore", windowsHide: true });
}

export class PvpDedicatedServerSession extends EventEmitter {
    static DEFAULT_OPTIONS = DEFAULTS;

    constructor(host, gameDirectory, options) {
        super();
        if (!host) throw new Error("host (address advertised to clients as DSIP) is required");
        if (!gameDirectory) throw new Error("gameDirectory (srcds content root, cwd of the spawn) is required");
        const missing = Object.keys(DEFAULTS).filter((key) => !Object.hasOwn(options, key));
        if (missing.length) throw new Error(`options missing ${missing.join(", ")} (spread PvpDedicatedServerSession.DEFAULT_OPTIONS)`);
        if (typeof options.logger !== "function") throw new Error("options.logger is required");
        this.host = host;
        this.gameDirectory = gameDirectory;
        this.options = options;
        this._log = this.options.logger;
        this._state = "idle";
        this._server = null;
        this._child = null;
        this._peer = null;
        this._descendants = [];
        this._timers = new Set();
        this._exitGuard = null;
        this._stopPromise = null;
        this._resolveEnded = null;
        this._pingId = 0;
        this._lastPongTag = 0;
        this._lastUpstreamAt = 0;
        this._result = {
            identity: null, callbackPort: null, battlePort: null, arguments: null, pid: null,
            boundAt: null, establishedDsId: null, readyAt: null, salt: null,
            upstreamFrames: 0, upstreamByGuid: {}, pingsSent: 0, lastPongTag: 0,
            gameHostedAt: null, registerServer: null, registerServerAt: null, pvpReports: [],
            lastFps: null, stopReason: null, exitCode: null, crashed: false,
            killedTree: [], residue: [], startedAt: null, endedAt: null,
        };
    }

    get state() { return this._state; }

    get battleEndpoint() {
        return this._result.battlePort === null ? null : { host: this.host, port: this._result.battlePort };
    }

    get pid() { return this._result.pid; }

    async executeAsync() {
        if (this._state !== "idle") throw new Error(`executeAsync called in state ${this._state}`);
        this._result.startedAt = new Date().toISOString();
        const ended = new Promise((resolve) => { this._resolveEnded = resolve; });
        try {
            this._result.identity = await this._verifyIdentityAsync();
            this._result.callbackPort = await this._listenAsync();
            this._launch();
        } catch (err) {
            this._log(`PVPDS start failed: ${err.message}`);
            await this.stopAsync(`start failed: ${err.message}`);
        }
        const signal = this.options.signal;
        if (signal) {
            if (signal.aborted) this.stopAsync("aborted");
            else signal.addEventListener("abort", () => this.stopAsync("aborted"), { once: true });
        }
        return ended;
    }

    // the only close switch (stop, then kill the process)
    stopAsync(reason) {
        if (!this._stopPromise) this._stopPromise = this._teardownAsync(reason);
        return this._stopPromise;
    }

    // DSCommandMessage{CommandType, Command}; ClientCmd(0) carries a console line (cheat toggle)
    sendDsCommand(commandType, command) {
        return this.sendMessage(KNOWN_TYPE_GUIDS.DSCommandMessage,
            encodeMessage("DSCommandMessage", { CommandType: commandType, Command: command }),
            `DSCommandMessage{${DS_COMMAND_TYPE[commandType] ?? commandType},${JSON.stringify(command)}}`);
    }

    // PvpCommandMessage{CommandInt, Arg}
    sendPvpCommand(commandInt, arg) {
        return this.sendMessage(KNOWN_TYPE_GUIDS.PvpCommandMessage,
            encodeMessage("PvpCommandMessage", { CommandInt: commandInt, Arg: arg }),
            `PvpCommandMessage{${PVP_COMMAND_TYPE[commandInt] ?? commandInt},${JSON.stringify(arg)}}`);
    }

    // PvpMemberInfoMessage{GameJoinMemberInfo, TeamID} (sent before the member's 864)
    sendPvpMemberInfo(payload, description) {
        return this.sendMessage(KNOWN_TYPE_GUIDS.PvpMemberInfoMessage, payload, `PvpMemberInfoMessage{${description}}`);
    }

    // DSService sends HostInfo = null, TeamID = PvpTeamID.Invalid, Tag = -1 for a DS host
    sendPvpGameHosted({ teamId, tag, config }) {
        const sent = this.sendMessage(KNOWN_TYPE_GUIDS.PvpGameHostedMessage,
            encodeMessage("PvpGameHostedMessage", { HostInfo: null, TeamID: teamId, Tag: tag, Config: config }),
            `PvpGameHostedMessage{HostInfo=null,TeamID=${teamId},Tag=${tag},Config=${JSON.stringify(config)}}`);
        if (sent) this._result.gameHostedAt = new Date().toISOString();
        return sent;
    }

    sendMessage(typeGuidHex, payload, description) {
        if (!this._peer || this._state === "ended") {
            this._log(`PVPDS send skipped (no bound channel B): ${description}`);
            return false;
        }
        return this._write(this._peer, typeGuidHex, payload, description);
    }

    _write(peer, typeGuidHex, payload, description) {
        if (peer.socket.destroyed) return false;
        peer.socket.write(peer.encoder.encode([genericFrame(typeGuidHex, payload)]));
        this._log(`PVPDS -> srcds ${description}${this.options.logFrameHex ? ` guid=${typeGuidHex} payload(${payload.length}B)=${payload.toString("hex")}` : ""}`);
        return true;
    }

    // ---------------------------------------------------------------- launch

    async _verifyIdentityAsync() {
        const path = join(this.gameDirectory, this.options.executableName);
        if (!existsSync(path)) throw new Error(`srcds executable missing: ${path}`);
        const size = statSync(path).size;
        const sha256 = await new Promise((resolve, reject) => {
            const hash = createHash("sha256");
            createReadStream(path).on("data", (d) => hash.update(d)).on("end", () => resolve(hash.digest("hex"))).on("error", reject);
        });
        const matches = sha256 === EXPECTED_SRCDS_IDENTITY.sha256 && size === EXPECTED_SRCDS_IDENTITY.size;
        this._log(`PVPDS identity ${path} ${size}B sha256[:16]=${sha256.slice(0, 16)} ${matches ? "== expected build" : "!= expected build (different srcds_x64.exe)"}`);
        return { path, size, sha256, matchesExpectedBuild: matches };
    }

    async _listenAsync() {
        const { callbackHost, callbackPort, callbackPortRetries } = this.options;
        for (let port = callbackPort; port <= callbackPort + callbackPortRetries; port += 1) {
            const server = createServer((socket) => this._acceptPeer(socket));
            const bound = await new Promise((resolve) => {
                server.once("error", () => resolve(false));
                server.listen(port, callbackHost, () => resolve(true));
            });
            if (bound) {
                this._server = server;
                this._state = "listening";
                this._log(`PVPDS channel B listening on ${callbackHost}:${port}`);
                return port;
            }
            this._log(`PVPDS ${callbackHost}:${port} busy, trying next`);
        }
        throw new Error(`no free channel B port in ${callbackPort}..${callbackPort + callbackPortRetries}`);
    }

    _launch() {
        const o = this.options;
        const battlePort = o.battlePortBase + o.portIndex;
        const args = buildSrcdsArguments({
            callbackHost: o.callbackHost, callbackPort: this._result.callbackPort, battlePort,
            dsAuxParams: o.dsAuxParams, isGiantRaid: o.isGiantRaid, ownerPid: process.pid, dsId: o.dsId, dsAuxParamsEx: o.dsAuxParamsEx,
        });
        const executable = join(this.gameDirectory, o.executableName);
        this._result.battlePort = battlePort;
        this._result.arguments = args;
        // DSRedirectConsole = False: console not captured
        const child = spawn(executable, args, { cwd: this.gameDirectory, stdio: "ignore", windowsHide: true });
        this._child = child;
        child.on("error", (err) => {
            this._log(`PVPDS spawn error: ${err.message}`);
            this.stopAsync(`spawn error: ${err.message}`);
        });
        if (!child.pid) return;
        this._result.pid = child.pid;
        this._state = "launched";
        try { setPriority(child.pid, osConstants.priority.PRIORITY_ABOVE_NORMAL); } catch { /* AboveNormal is best effort */ }
        // node exiting normally (process.exit / empty loop) never reaches teardown; a hard kill is covered by -owner_pid
        this._exitGuard = () => this._killStartedTreeSync();
        process.once("exit", this._exitGuard);
        child.on("exit", (code) => this._onProcessExit(code));
        this._log(`PVPDS spawned pid=${child.pid}: ${executable} ${args.join(" ")} (cwd=${this.gameDirectory})`);
        this.emit("launched", { pid: child.pid, arguments: args });
        this._schedule(o.callbackTimeoutMs, () => {
            if (!this._peer) this.stopAsync(`no channel B bind within ${o.callbackTimeoutMs}ms`);
        });
        this._watchReadinessAsync();
    }

    // ready = srcds bound its UDP battle port (clients connect there); x64 sends no RegisterServerMessage without
    // PvpGameHosted, so that message is not the ready signal.
    async _watchReadinessAsync() {
        const deadline = Date.now() + this.options.readinessTimeoutMs;
        while (Date.now() < deadline && this._isRunning()) {
            try {
                if (await isUdpPortBoundBy(this._result.battlePort, this._result.pid)) {
                    this._result.readyAt = new Date().toISOString();
                    this._log(`PVPDS ready: srcds pid=${this._result.pid} bound UDP ${this._result.battlePort}; battle endpoint ${this.host}:${this._result.battlePort}`);
                    await this._snapshotDescendantsAsync();
                    this.emit("ready", { battleEndpoint: this.battleEndpoint });
                    return;
                }
            } catch (err) {
                this._log(`PVPDS readiness probe failed: ${err.message}`);
            }
            await delay(1000);
        }
        if (this._isRunning()) this._log(`PVPDS readiness: UDP ${this._result.battlePort} not bound within ${this.options.readinessTimeoutMs}ms`);
    }

    async _snapshotDescendantsAsync() {
        try {
            const processes = await listProcesses();
            for (const d of descendantsOf(processes, this._result.pid)) {
                if (!this._descendants.some((k) => k.pid === d.pid)) this._descendants.push(d);
            }
            if (this._descendants.length) this._log(`PVPDS srcds children: ${this._descendants.map((d) => `${d.name}(${d.pid})`).join(", ")}`);
        } catch (err) {
            this._log(`PVPDS process snapshot failed: ${err.message}`);
        }
    }

    // ---------------------------------------------------------------- channel B

    // DSService order: accept -> send DSHostConnectionQuery -> bind on DSHostConnectionEstablish{DSID}
    _acceptPeer(socket) {
        const peer = { socket, decoder: new ChannelBDecoder(), encoder: new ChannelBEncoder(ChannelBEncoder.randomSalt()) };
        this._log(`PVPDS channel B connection from ${socket.remoteAddress}:${socket.remotePort}`);
        socket.on("error", (err) => this._log(`PVPDS channel B socket error: ${err.message}`));
        socket.on("data", (chunk) => {
            let frames;
            try {
                frames = peer.decoder.feed(chunk);
            } catch (err) {
                this._log(`PVPDS channel B decode error (${err.message}); dropping connection`);
                socket.destroy();
                return;
            }
            for (const frame of frames) {
                if (this._peer === peer) this._onUpstreamFrame(frame);
                else this._onHandshakeFrame(peer, frame);
            }
        });
        socket.on("close", () => this._onPeerClose(peer));
        this._schedule(this.options.handshakeWindowMs, () => {
            if (this._peer !== peer && !socket.destroyed) {
                this._log(`PVPDS no Establish within ${this.options.handshakeWindowMs}ms; dropping connection`);
                socket.destroy();
            }
        });
        this._write(peer, KNOWN_TYPE_GUIDS.DSHostConnectionQuery, Buffer.alloc(0), "DSHostConnectionQuery");
    }

    _onHandshakeFrame(peer, frame) {
        const generic = parseGenericFrame(frame);
        if (generic?.typeGuid !== KNOWN_TYPE_GUIDS.DSHostConnectionEstablish) {
            this._log(`PVPDS <- srcds before Establish: ${generic ? (GUID_NAMES[generic.typeGuid] ?? generic.typeGuid) : `cat=${frame.category}`} (ignored)`);
            return;
        }
        const establish = decodeMessage("DSHostConnectionEstablish", generic.payload);
        this._log(`PVPDS <- srcds DSHostConnectionEstablish{DSID=${establish?.DSID}}`);
        if (!establish || establish.DSID !== this.options.dsId) {
            this._log(`PVPDS Establish DSID != ${this.options.dsId}; dropping connection`);
            peer.socket.destroy();
            return;
        }
        if (this._peer || !this._isRunning()) return;
        this._peer = peer;
        this._lastUpstreamAt = Date.now();
        this._state = "bound";
        this._result.boundAt = new Date().toISOString();
        this._result.establishedDsId = establish.DSID;
        this._result.salt = peer.decoder.salt;
        this._log(`PVPDS channel B bound: srcds pid=${this._result.pid} dsid=${establish.DSID} salt=0x${peer.decoder.salt.toString(16)}`);
        this.emit("bound", { pid: this._result.pid, dsId: establish.DSID, salt: peer.decoder.salt });
        this._snapshotDescendantsAsync();
        this._scheduleKeepAlive();
        if (this.options.gameHosted) this.sendPvpGameHosted(this.options.gameHosted);
    }

    // Ping(++PingID) every 30s; LastPongID + missedPongLimit < PingID -> terminate
    _scheduleKeepAlive() {
        this._schedule(this.options.pingIntervalMs, () => {
            if (!this._isRunning() || !this._peer) return;
            if (this._pingId - this._lastPongTag > this.options.missedPongLimit) {
                this.stopAsync(`missed Pong: PingID=${this._pingId} LastPong=${this._lastPongTag}`);
                return;
            }
            if (Date.now() - this._lastUpstreamAt > this.options.upstreamSilenceLimitMs) {
                this.stopAsync(`channel B silent for ${this.options.upstreamSilenceLimitMs}ms`);
                return;
            }
            this._pingId += 1;
            this._result.pingsSent = this._pingId;
            this._write(this._peer, KNOWN_TYPE_GUIDS.PingMessage, encodeMessage("PingMessage", { Tag: this._pingId }), `PingMessage{${this._pingId}}`);
            this._scheduleKeepAlive();
        });
    }

    _onUpstreamFrame(frame) {
        this._lastUpstreamAt = Date.now();
        this._result.upstreamFrames += 1;
        const generic = parseGenericFrame(frame);
        if (!generic) {
            this._log(`PVPDS <- srcds cat=${frame.category} len=${frame.body.length} (non-generic) ${frame.body.subarray(0, 48).toString("hex")}`);
            this.emit("frame", { frame });
            return;
        }
        const counts = this._result.upstreamByGuid;
        counts[generic.typeGuid] = (counts[generic.typeGuid] ?? 0) + 1;
        const name = GUID_NAMES[generic.typeGuid] ?? "unknown";
        if (this.options.logFrameHex) this._log(`PVPDS <- srcds raw ${name} guid=${generic.typeGuid} payload(${generic.payload.length}B)=${generic.payload.toString("hex")}`);
        if (name === "RegisterServerMessage") {
            const message = decodeMessage("RegisterServerMessage", generic.payload);
            if (message) {
                this._result.registerServer ??= message.TheInfo;
                this._result.registerServerAt ??= new Date().toISOString();
                this._log(`PVPDS <- srcds RegisterServerMessage{TheInfo=${JSON.stringify(message.TheInfo)}}`);
                this.emit("registerServer", message.TheInfo);
                return;
            }
        }
        if (name === "PvpReportMessage") {
            const message = decodeMessage("PvpReportMessage", generic.payload);
            if (message) {
                this._result.pvpReports.push({ at: new Date().toISOString(), ...message });
                this._log(`PVPDS <- srcds PvpReportMessage{${PVP_REPORT_TYPE[message.EventInt] ?? message.EventInt},${message.Subject}->${message.Object},${JSON.stringify(message.Arg)}}`);
                this.emit("pvpReport", message);
                return;
            }
        }
        if (name === "PongMessage") {
            const pong = decodeMessage("PongMessage", generic.payload);
            if (pong) {
                this._lastPongTag = Math.max(this._lastPongTag, pong.Tag);
                this._result.lastPongTag = this._lastPongTag;
                this._log(`PVPDS <- srcds PongMessage{${pong.Tag}}`);
                return;
            }
        }
        if (name === "DSCommandMessage") {
            const message = decodeMessage("DSCommandMessage", generic.payload);
            if (message) {
                if (message.CommandType === DS_COMMAND_TYPE.indexOf("ReportFps")) this._result.lastFps = message.Command;
                this._log(`PVPDS <- srcds DSCommandMessage{${DS_COMMAND_TYPE[message.CommandType] ?? message.CommandType},${JSON.stringify(message.Command)}}`);
                this.emit("dsCommand", message);
                return;
            }
        }
        this._log(`PVPDS <- srcds ${name} guid=${generic.typeGuid} payload=${generic.payload.length}B ${generic.payload.subarray(0, 32).toString("hex")}`);
        this.emit("message", { typeGuid: generic.typeGuid, name, payload: generic.payload });
    }

    _onPeerClose(peer) {
        if (this._peer !== peer) return;
        this._peer = null;
        if (!this._isRunning() || this._state === "stopping") return;
        this._log(`PVPDS channel B closed; ${this.options.disconnectGraceMs}ms grace then terminate`);
        this._schedule(this.options.disconnectGraceMs, () => {
            if (!this._peer) this.stopAsync("channel B closed");
        });
    }

    // ---------------------------------------------------------------- teardown

    _onProcessExit(code) {
        this._result.exitCode = code;
        this._result.crashed = code !== null && code >= EXIT_CODE_CRASH_MIN && code <= EXIT_CODE_CRASH_MAX;
        this._log(`PVPDS srcds pid=${this._result.pid} exited code=${code}${this._result.crashed ? " (crash band 100-110)" : ""}`);
        this.stopAsync(this._result.stopReason ?? "srcds exited");
    }

    _isRunning() {
        return this._isRunningProcess() && this._state !== "ended";
    }

    _isRunningProcess() {
        return this._child !== null && this._child.pid !== undefined && this._child.exitCode === null && this._child.signalCode === null;
    }

    _killStartedTreeSync() {
        if (this._isRunningProcess()) killProcessTree(this._child.pid, this.options.executableName);
        for (const d of this._descendants) killProcessTree(d.pid, d.name);
    }

    async _teardownAsync(reason) {
        this._state = "stopping";
        this._result.stopReason ??= reason;
        this._log(`PVPDS stopping (${reason})`);
        for (const timer of this._timers) clearTimeout(timer);
        this._timers.clear();
        if (this._isRunningProcess()) {
            await this._snapshotDescendantsAsync();
            if (this.options.gracefulQuitCommand && this._peer) {
                this.sendDsCommand(DS_COMMAND_TYPE.indexOf("ClientCmd"), this.options.gracefulQuitCommand);
                await this._waitForExitAsync(this.options.stopWaitMs);
            }
            if (this._isRunningProcess()) {
                this._log(`PVPDS killing process tree pid=${this._child.pid}`);
                this._result.killedTree = [{ pid: this._child.pid, name: this.options.executableName }, ...this._descendants];
            }
        }
        this._killStartedTreeSync();
        await this._waitForExitAsync(this.options.stopWaitMs);
        await this._collectResidueAsync();
        if (this._peer) this._peer.socket.destroy();
        this._peer = null;
        if (this._server) await new Promise((resolve) => this._server.close(() => resolve()));
        this._server = null;
        if (this._exitGuard) process.removeListener("exit", this._exitGuard);
        this._exitGuard = null;
        this._state = "ended";
        this._result.endedAt = new Date().toISOString();
        this._log(`PVPDS ended: ${JSON.stringify({ stopReason: this._result.stopReason, exitCode: this._result.exitCode, residue: this._result.residue })}`);
        this.emit("ended", this._result);
        this._resolveEnded?.(this._result);
        return this._result;
    }

    _waitForExitAsync(timeoutMs) {
        if (!this._isRunningProcess()) return Promise.resolve();
        return new Promise((resolve) => {
            const timer = setTimeout(resolve, timeoutMs);
            this._child.once("exit", () => { clearTimeout(timer); resolve(); });
        });
    }

    async _collectResidueAsync() {
        if (this._isRunningProcess()) this._result.residue.push({ pid: this._child.pid, name: this.options.executableName });
        if (this._descendants.length === 0) return;
        try {
            await delay(500);
            const after = await listProcesses();
            this._result.residue.push(...this._descendants.filter((d) => after.some((p) => p.pid === d.pid && p.name === d.name)));
        } catch (err) {
            this._log(`PVPDS residue check failed: ${err.message}`);
        }
    }

    _schedule(ms, fn) {
        const timer = setTimeout(() => { this._timers.delete(timer); fn(); }, ms);
        this._timers.add(timer);
        return timer;
    }
}
