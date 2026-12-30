/** @import { CharsHasTutorialGuidesTable } from "../../Repos/Char/Tables/CharsHasTutorialGuidesTable.js" */

// The char's tutorial-guide board (s2c 359): every game guide db3 lists (GuideTypeInfo.ID = the board's slot), each done unless
// the char's own row says otherwise (every guide open for every char), then any row of the char db3 does not list.
export class TutorialGuideBoard {
    static DONE_WITHOUT_ROW = true;

    /**
     * @param {number[]} guideIds GuideTypeInfo.ID @param {CharsHasTutorialGuidesTable[]} charRows the char's rows
     * @returns {{ guide_id: number, is_done: boolean }[]} by guide
     */
    static of(guideIds, charRows) {
        const doneById = new Map(charRows.map(row => [row.guide_id, row.is_done]));
        const ids = [...new Set([...guideIds, ...charRows.map(row => row.guide_id)])].toSorted((a, b) => a - b);
        return ids.map(id => ({ guide_id: id, is_done: doneById.get(id) ?? TutorialGuideBoard.DONE_WITHOUT_ROW }));
    }
}
