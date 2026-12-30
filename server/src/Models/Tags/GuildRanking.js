import { Tag } from "./Tag.js";

// (the boards of the guild house ranking statue)
export class GuildRanking extends Tag {
    static GUID = "6B5EC41ED8EC3B5D8AC1004E58A82D4B";
    static PRESENT = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {{ boardNo: number, entries: { rank: number, charName: string, score: bigint }[] }[]} boards
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, boards) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(boards.length + 1),
            ...boards.flatMap(board => [
                this._u32(board.boardNo),
                this._cp(board.entries.length + 1),
                ...board.entries.flatMap(entry => [this._u8(this.PRESENT), this._u32(entry.rank), this._str(entry.charName), this._u64(entry.score)]),
            ]),
        ]));
    }
}
