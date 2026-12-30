import { Tag } from "./Tag.js";

// (one guild farm plot after a harvest or a watering)
export class GuildFarmPlot extends Tag {
    static GUID = "C22355060F6233439B62B5C0659B1857";
    static PRESENT = 1;
    static VALUE_LO = 0;

    /** @param {number} tag the packet's wire code @param {{ plot_id: number, plot_type: number, plot_state: number, secondsLeft: number }} plot the plot as shown @returns {Buffer} the frame bytes */
    static serial(tag, plot) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(plot.plot_id),
            this._u8(this.PRESENT),
            this._u32(plot.plot_type),
            this._u32(plot.plot_state),
            this._u32(plot.secondsLeft),
            this._u32(this.VALUE_LO),
        ]));
    }
}
