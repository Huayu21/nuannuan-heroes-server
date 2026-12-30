// one zh-TW VocationSkillInfo row
export class VocationSkillTable {
    /** @type {string} */ skill_key;
    /** @type {string} the vocation the skill belongs to, as db3 spells it (Paladin, DarkKnight) */ vocation_class;
    /** @type {boolean} given when the vocation is picked */ is_auto_give;
}
