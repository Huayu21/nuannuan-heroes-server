import { HeroPathModel } from "../Story/HeroPathModel.js";
import { Tag } from "./Tag.js";

export class HeroPath extends Tag {
    static GUID = "4A66D5F938D43734964B9269BCF3703B";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static KIND = 1;
    static STATE = 2;
    static VALUE = 1;
    static STEP = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this.ROUTE, this._u8(this.PRESENT), this._u32(this.KIND), this._u32(this.STATE), this._u32(this.VALUE), this._u32(this.STEP), this._cp(this.EMPTY_LIST), this._cp(this.EMPTY_LIST)]));
    }

    static WALKING_STEP = 0;
    static FINISHED = 1;

    /**
     * the hero path state of a char walking the path: the tab ids it has passed, then one record per finished season
     * @param {number} tag the packet's wire code @param {number[]} passedTabIds @param {{ season: number, lastProgressIndex: number }[]} finishedSeasons
     * @returns {Buffer} the frame bytes
     */
    static serialWalking(tag, passedTabIds, finishedSeasons) {
        return this._frame(tag, Buffer.concat([
            this.ROUTE, this._u8(this.PRESENT), this._u32(this.KIND), this._u32(this.STATE), this._u32(this.VALUE), this._u32(this.WALKING_STEP),
            this._cp(passedTabIds.length + 1),
            ...passedTabIds.flatMap(tabId => [this._u8(this.PRESENT), this._u32(tabId)]),
            this._cp(finishedSeasons.length + 1),
            ...finishedSeasons.flatMap(({ season, lastProgressIndex }) => [this._u8(this.PRESENT), this._u32(season), this._u32(lastProgressIndex), this._u32(this.FINISHED)]),
        ]));
    }

    // The paths a new char picks after the prologue: the main story or the hero path with its weapon (null = not picked yet)
    static Model = HeroPathModel;
}
