import { Tag } from "./Tag.js";

// (the signboards of every town location: the NPCs and the storylines they show)
export class TownSignboards extends Tag {
    static GUID = "440BB1637E053DDDB37828E57D1BEED6";
    static PRESENT = 1;
    static NO_VALUE = 0;

    /** @param {number} tag the packet's wire code @param {[string, [string, string, [string, number][]][]][]} locations [location, [[npc, feature, [[storyLineId, flag], ...]], ...]] @returns {Buffer} the frame bytes */
    static serial(tag, locations) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(locations.length + 1),
            ...locations.flatMap(([location, signboards]) => [
                this._u8(this.PRESENT),
                this._str(location),
                this._cp(signboards.length + 1),
                ...signboards.flatMap(([npc, feature, storyLines]) => [
                    this._u8(this.PRESENT),
                    this._str(npc),
                    this._str(feature),
                    this._cp(storyLines.length + 1),
                    ...storyLines.flatMap(([storyLineId, flag]) => [this._u8(this.PRESENT), this._str(storyLineId), this._u8(flag), this._cp(this.NO_VALUE)]),
                ]),
            ]),
        ]));
    }
}
