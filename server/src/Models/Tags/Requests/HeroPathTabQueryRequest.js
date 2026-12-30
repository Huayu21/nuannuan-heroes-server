// (a hero path tab's list asked: [token][01][u32 group])
export class HeroPathTabQueryRequest {
    static GUID = "0E5540062A743CC19D4BDE89DDB37C92";
    static LENGTH = 21;
    static PRESENT = 1;

    /** @param {Buffer} body @returns {{ group: number } | null} null = not that grammar */
    static read(body) {
        if (body.length !== this.LENGTH || body[16] !== this.PRESENT) return null;
        return { group: body.readUInt32BE(17) };
    }
}
