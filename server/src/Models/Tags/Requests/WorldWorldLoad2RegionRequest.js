export class WorldWorldLoad2RegionRequest {
    static GUID = "D222E832231E3529B983E191C2DE85A2";
    static LENGTH = 21;

    static readZoneId(body) {
        return body.readUInt32BE(17);
    }
}
