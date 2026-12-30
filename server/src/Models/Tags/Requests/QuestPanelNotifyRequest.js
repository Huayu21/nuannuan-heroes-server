// (a quest-panel notify: [token][01][u32 word])
export class QuestPanelNotifyRequest {
    static GUID = "D6BE0DC38A98370CB848360C1AC7491D";
    static LENGTH = 21;
    static PRESENT = 1;

    /** @param {Buffer} body @returns {{ word: number } | null} null = not that grammar */
    static read(body) {
        if (body.length !== this.LENGTH || body[16] !== this.PRESENT) return null;
        return { word: body.readUInt32BE(17) };
    }
}
