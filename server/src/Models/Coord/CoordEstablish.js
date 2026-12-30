import { TagLayout } from "../Tags/TagLayout.js";

// Wire: type 0x0A [u32 clientHostId][16-byte serverInstanceGuid][scalar n]([u64 ownerCharacterId][u32 ownerNexonSn]) [ipv4][u16 port]
export class CoordEstablish {
    static littleEndian = true;

    static layout = TagLayout.proudNetFrame(0x0a, null, [
        "clientHostIdU32",
        { field: "serverInstanceGuidHex", bytes: 16 },
        { sized: "replyFromServer.lengthScalar", fields: [
            "replyFromServer.ownerCharacterIdU64",
            "replyFromServer.ownerNexonSnU32",
        ] },
        "clientPublicIpV4",
        "clientPublicPortU16",
    ]);

    constructor(data) {
        TagLayout.assertObject(data, "CoordEstablish");
        Object.assign(this, data);
    }

    static deserialize(input) {
        return new CoordEstablish(TagLayout.read(CoordEstablish, input));
    }

    static serialize(data) {
        return new CoordEstablish(data).serialize();
    }

    static withDerivedLengths(data) {
        return TagLayout.withDerivedLengths(CoordEstablish, data);
    }

    serialize() {
        return TagLayout.write(CoordEstablish, this);
    }
}
