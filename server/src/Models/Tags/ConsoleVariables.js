import { Tag } from "./Tag.js";

// (the char's console variables by name, case-insensitive)
export class ConsoleVariables extends Tag {
    static GUID = "D1100717F17C342AB5A540533AFA6656";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {Record<string, number> | null} consoleVariable null = none @returns {Buffer} the frame bytes */
    static serial(tag, consoleVariable) {
        const variables = consoleVariable ?? {};
        const names = Object.keys(variables).toSorted((a, b) => {
            const [lowerA, lowerB] = [a.toLowerCase(), b.toLowerCase()];
            return lowerA < lowerB ? -1 : lowerA > lowerB ? 1 : 0;
        });
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(names.length + 1),
            ...names.flatMap(name => [this._str(name), this._i32(variables[name])]),
        ]));
    }
}
