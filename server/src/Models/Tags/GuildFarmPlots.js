import { Tag } from "./Tag.js";

// (the plots of the guild farm)
export class GuildFarmPlots extends Tag {
    static GUID = "EC2FC01C0B2830F6BD835D0E02C9A3A2";
    static PRESENT = 1;
    static VALUE_LO = 0;

    /** @param {number} tag the packet's wire code @param {{ plot_id: number, plot_type: number, plot_state: number, secondsLeft: number }[]} plots the plots as shown @returns {Buffer} the frame bytes */
    static serial(tag, plots) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(plots.length + 1),
            ...plots.flatMap(plot => [this._u32(plot.plot_id), this._u8(this.PRESENT), this._u32(plot.plot_type), this._u32(plot.plot_state), this._u32(plot.secondsLeft), this._u32(this.VALUE_LO)]),
        ]));
    }
}
