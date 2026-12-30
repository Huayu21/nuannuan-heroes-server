import { WorldWire } from "../../Wires/WorldWire.js";

export class NGuardBlackCipherAttestationUpload {
    static GUID = "0DF61BBDE34132289518F791FC3B457B";

    static readEnvelope(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("missing attestation envelope");
        const payloadSize = WorldWire.readCp(body, 17);
        const payloadBytes = Math.max(0, payloadSize.value - 1);
        const extraSize = WorldWire.readCp(body, payloadSize.end + payloadBytes + 4);
        const extraBytes = Math.max(0, extraSize.value - 1);
        if (extraSize.end + extraBytes + 8 !== body.length) throw new Error("invalid attestation envelope length");
        return { payloadBytes, extraBytes };
    }
}
