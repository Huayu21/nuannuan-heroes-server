/** @import { CharsHasStorylinesTable } from "../../Repos/Char/Tables/CharsHasStorylinesTable.js" */
/** @import { HeroPathProgressTable } from "../../Repos/Db3/Tables/HeroPathProgressTable.js" */

export class HeroPathModel {
    static MAIN_STORY = 1;
    static HERO = 2;
    static NO_WEAPON = -1;
    /** @type {CharsHasStorylinesTable} the storyline the hero path starts */
    static HERO_STORYLINE = Object.freeze({ storyline_key: "HeroPath_V1", phase: "A", story_state: 1, goal_text_key: null });

    /** @param {number} path @returns {boolean} */
    static isHero(path) {
        return path === HeroPathModel.HERO;
    }

    static PICK_LEVEL = 1;

    /**
     * the path pick is offered only to a new char fresh from the prologue (still at PICK_LEVEL) that never walked the hero path: no row
     * of its storyline, open or completed (a completed row = the path ended or the main story picked)
     * @param {CharsHasStorylinesTable[]} openStorylines the char's storylines not completed @param {{ storyline_key: string }[]} completedStorylines
     * @param {number} charLevel
     * @returns {boolean}
     */
    static isPickOffered(openStorylines, completedStorylines, charLevel) {
        return charLevel === HeroPathModel.PICK_LEVEL
            && ![...openStorylines, ...completedStorylines].some(row => row.storyline_key === HeroPathModel.HERO_STORYLINE.storyline_key);
    }

    /** the progress a path starts at: the hero path's first, none for the main story @param {number} path @param {HeroPathProgressTable[]} progresses by season, then index */
    static startProgresses(path, progresses) {
        return HeroPathModel.isHero(path) ? progresses.slice(0, 1) : [];
    }
}
