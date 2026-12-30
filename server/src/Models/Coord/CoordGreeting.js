import { TagLayout } from "../Tags/TagLayout.js";

// Wire: type 4 [u8 clientLogEnabled] NetSettings [u8][u32][f64][u8][u32][u8][u32][u8][u8][u8][u8][u32][u8]
export class CoordGreeting {
    static littleEndian = true;

    // the :27005 net settings greeting (ProudNet message 4)
    static GREETING = Object.freeze({
        "frame.magicHex": "1357", "frame.messageTypeByte": 4, clientLogEnabledByte: 0, fallbackMethodByte: 0, messageMaxLengthU32: 65536,
        defaultTimeoutSecF64: 60, directP2PStartConditionByte: 0, overSendSuspectingThresholdBytesU32: 15360, enableNagleAlgorithmByte: 1,
        encryptedMessageKeyLengthBitsU32: 40, unknownNetSettingsFlag20Byte: 0, unknownNetSettingsFlag21Byte: 0, unknownNetSettingsFlag22Byte: 1,
        unknownNetSettingsFlag23Byte: 1, clientLogLineCountU32: 0, unknownNetSettingsFlag28Byte: 0,
    });

    static layout = TagLayout.proudNetFrame(0x04, null, [
        "clientLogEnabledByte",
        "fallbackMethodByte",
        "messageMaxLengthU32",
        "defaultTimeoutSecF64",
        "directP2PStartConditionByte",
        "overSendSuspectingThresholdBytesU32",
        "enableNagleAlgorithmByte",
        "encryptedMessageKeyLengthBitsU32",
        "unknownNetSettingsFlag20Byte",
        "unknownNetSettingsFlag21Byte",
        "unknownNetSettingsFlag22Byte",
        "unknownNetSettingsFlag23Byte",
        "clientLogLineCountU32",
        "unknownNetSettingsFlag28Byte",
    ]);

    constructor(data) {
        TagLayout.assertObject(data, "CoordGreeting");
        Object.assign(this, data);
    }

    static deserialize(input) {
        return new CoordGreeting(TagLayout.read(CoordGreeting, input));
    }

    static serialize(data) {
        return new CoordGreeting(data).serialize();
    }

    static withDerivedLengths(data) {
        return TagLayout.withDerivedLengths(CoordGreeting, data);
    }

    serialize() {
        return TagLayout.write(CoordGreeting, this);
    }
}
