import { Tag } from "./Tag.js";

// (a hero path tab's list, on the route lane: [01][u32 kind][cp count+1]([01][u32 id])×n — sent as it is for its group)
export class HeroPathTabList extends Tag {
    static GUID = "4DA0FD8265303663AD3C1144E47F9440";
    static ROUTE = Buffer.from(this.GUID, "hex");

    /** @param {number} tag the packet's wire code @param {Buffer} listBody the list after the route @returns {Buffer} the frame bytes */
    static serial(tag, listBody) {
        return this._frame(tag, Buffer.concat([this.ROUTE, listBody]));
    }
}
