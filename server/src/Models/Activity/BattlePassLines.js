/** @import { BattlePassLineTable } from "../../Repos/Db3/Tables/BattlePassLineTable.js" */
/** @import { EventBattlePassHistoriesTable } from "../../Repos/Event/Tables/EventBattlePassHistoriesTable.js" */

/*
 * The lines an account opened in a battle pass and the level claimed on each, from its event_battle_pass.histories of the pass: opened =
 * the free line (db3 BattlePassV2LineInfo LineType 0) and the lines with an open_line history; a line's claimed level = the max amount of
 * its claim_line histories, NO_CLAIMED_LEVEL without one.
 */
export class BattlePassLines {
    static FREE_LINE_TYPE = 0;
    static NO_CLAIMED_LEVEL = 0;
    static OPEN_LINE = "open_line";
    static CLAIM_LINE = "claim_line";

    /**
     * @param {BattlePassLineTable[]} passLines the pass's db3 lines, by line @param {EventBattlePassHistoriesTable[]} histories the account's histories of the pass
     * @returns {{ line_id: number, claimed_level: number }[]} by line
     */
    static openedLinesOf(passLines, histories) {
        const openedLineIds = BattlePassLines.openedLineIdsOf(histories);
        const claimedLevelByLine = BattlePassLines.claimedLevelByLineOf(histories);
        return passLines.filter(line => line.line_type === BattlePassLines.FREE_LINE_TYPE || openedLineIds.has(line.line_id)).map(line => ({
            line_id: line.line_id,
            claimed_level: claimedLevelByLine.has(line.line_id) ? claimedLevelByLine.get(line.line_id) : BattlePassLines.NO_CLAIMED_LEVEL,
        }));
    }

    /** @param {EventBattlePassHistoriesTable[]} histories @returns {Set<number>} the lines with an open_line history */
    static openedLineIdsOf(histories) {
        return new Set(histories.filter(history => history.action === BattlePassLines.OPEN_LINE).map(history => history.target_id));
    }

    /** claimed level = max amount of the line's claim_line histories @param {EventBattlePassHistoriesTable[]} histories @returns {Map<number, number>} by line */
    static claimedLevelByLineOf(histories) {
        return new Map([...Map.groupBy(histories.filter(history => history.action === BattlePassLines.CLAIM_LINE), history => history.target_id)]
            .map(([lineId, claims]) => [lineId, Math.max(...claims.map(claim => claim.amount))]));
    }
}
