import { Tag } from "./Tag.js";

// (the Hero's Path progress per season: each season reached, the index of its last step reached, cleared or not)
export class HeroPathSeasonProgress extends Tag {
    static GUID = "347645900BD8337B8DC9E931819B4117";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static KIND = 1;
    static CLEARED = 1;
    static NOT_CLEARED = 0;

    /**
     * on the route lane: [route][01][u32 kind] L([01][u32 season][u32 progressIndex][u32 cleared])
     * @param {{ season: number, progressIndex: number, isCleared: boolean }[]} seasons @returns {Buffer} the frame bytes
     */
    static serialRouted(seasons) {
        return this._frame(this.ROUTE_TAG, Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._u32(this.KIND),
            this._cp(seasons.length + 1),
            ...seasons.flatMap(each => [this._u8(this.PRESENT), this._u32(each.season), this._u32(each.progressIndex), this._u32(each.isCleared ? this.CLEARED : this.NOT_CLEARED)]),
        ]));
    }
}
