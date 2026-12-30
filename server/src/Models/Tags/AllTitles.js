import { TitleTag } from "./TitleTag.js";
/** @import { CharsHasTitlesTable } from "../../Repos/Char/Tables/CharsHasTitlesTable.js" */
/** @import { TitleTable } from "../../Repos/Db3/Tables/TitleTable.js" */
/** @import { UsersHasTitlesTable } from "../../Repos/User/Tables/UsersHasTitlesTable.js" */

// (the account's titles, all acquired, then the char's own)
export class AllTitles extends TitleTag {
    static GUID = "3C66F98FB58C349D92421639FBFC189E";

    /**
     * @param {number} tag the packet's wire code
     * @param {UsersHasTitlesTable[]} accountTitles
     * @param {CharsHasTitlesTable[]} charTitles
     * @param {TitleTable[]} goals the titles with a goal
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, accountTitles, charTitles, goals) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(accountTitles.length + 1),
            ...accountTitles.map(title => this._record({ ...title, title_state: this.ACQUIRED, goal_count: null }, this._goalIdOf(title, goals))),
            this._cp(charTitles.length + 1),
            ...charTitles.map(title => this._record(title, this._goalIdOf(title, goals))),
        ]));
    }
}
