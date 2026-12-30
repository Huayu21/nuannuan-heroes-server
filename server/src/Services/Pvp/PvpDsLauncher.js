import { PvpDedicatedServerSession } from "./PvpDedicatedServerSession.js";

/*
 * Makes one srcds session per arena channel. The session (PvpDedicatedServerSession):
 * spawn with the PvP srcds arguments, channel B on 127.0.0.1:27018 (+1..+11 when busy), Query/Establish bind on dsId,
 * PvpGameHosted right after the bind, RegisterServer upward, Ping/Pong keep-alive, kill of its own process tree.
 *
 * host = the address the client is told (864 DSIP); srcds binds UDP 0.0.0.0:(26000 + portIndex), one port per
 * channel (26000-26002).
 */
export class PvpDsLauncher {
    // ServiceCoreSettings.DSAuxParams
    static DS_AUX_PARAMS = "-allowdebug -dev -nonmco -lang zh-tw-x-gm";
    // FeatureMatrix DSAuxParamsEx (appended when non-empty) = this server's own feature list
    // (FeatureSwitches): "-console_out_file" =
    // SyncFeatureMatrixMessage.
    static DS_AUX_PARAMS_EX = "-console_out_file";

    // gameDirectory = the game folder with srcds_x64.exe (the optional second start argument; null = no srcds can start, no PvP)
    constructor({ logger, gameDirectory }) {
        this._logger = logger;
        this._gameDirectory = gameDirectory;
    }

    // without a game folder no srcds can start (the session refuses to be made)
    get canLaunch() {
        return Boolean(this._gameDirectory);
    }

    // session events used by PvpService: "registerServer" (TheInfo), "pvpReport", "ended" (result)
    createSession({ host, dsId, portIndex, gameHosted }) {
        return new PvpDedicatedServerSession(host, this._gameDirectory, {
            ...PvpDedicatedServerSession.DEFAULT_OPTIONS,
            dsId,
            portIndex,
            dsAuxParams: PvpDsLauncher.DS_AUX_PARAMS,
            dsAuxParamsEx: PvpDsLauncher.DS_AUX_PARAMS_EX,
            gameHosted,
            logger: (line) => this._logger.log(line),
        });
    }
}
