import { BuffTicket } from "./BuffTicket.js";
/** @import { EmotionTable } from "../../Repos/Db3/Tables/EmotionTable.js" */
/** @import { EmptyAmpleTable } from "../../Repos/Db3/Tables/EmptyAmpleTable.js" */

// an item used on another item (UseContainerItem): what the used item's class does, and the empty ample a coloured ample clears to
export class ItemOnItemUse {
    static VARIANT = Object.freeze({ EMOTION: "emotion", TELEPORT: "teleport", DYE_CLEAR: "dye clear", DYE_RANDOM_EMPTY: "dye random empty", OUTFIT_SLOT: "outfit slot", UNBIND: "unbind", BUFF_TICKET: "buff ticket" });
    // the class prefix the client's announce consumer reads as a teleport scroll
    static TELEPORT_SCROLL_PREFIX = "teleport_scroll_";
    // the class prefix of the outfit slot tickets (造型儲存欄位擴充券): one more outfit slot per piece, as the dressing room adds one (owner ruling 2026-12-15)
    static OUTFIT_SLOT_TICKET_PREFIX = "dressroom_dress_slot_add";
    static OUTFIT_SLOTS_PER_TICKET = 1;
    // the class prefix of the unbind potions (解除綁定藥水): used on an item, its bound state ends (owner ruling 2026-12-15)
    static UNBIND_POTION_PREFIX = "anti_binding_potion";
    // the empty dye ampoules whose use on no item rolls a random colour (the _select_ ones take a chosen colour instead; verified 2027-01-02:
    // the client answers DyeAmpleColoured with its sound and needs the DyeAmpleColoured + UpsertItems pair with the piece used and the coloured one given)
    static RANDOM_EMPTY_DYE_PREFIXES = Object.freeze([
        "dye_empty_avatar_avatarcolor", "dye_empty_event_avatarcolor", "dye_empty_cash", "dye_empty_event_cash", "dye_empty_cash_gift",
    ]);
    static DYE_CLEAR_KEY = "GameUI_Heroes_Dye_Clear_Success";
    static DYE_CLEAR_EXTRACTS_PER_USE = 4;
    // GAMEUI_HEROES_USEITEMDIALOG_EMOTIONEXPRESSION_SUCCESS "Learned {0:item:}" in the wire's mixed case (assumption: the 53-char key)
    static EMOTION_LEARNED_KEY = "GameUI_Heroes_UseItemDialog_EmotionExpression_Success";
    static NO_TARGET = 0xFFFFFFFFFFFFFFFFn;
    static ANY_BIND_TYPE = -1;
    static BOUND_TYPE = 1;
    static UNBOUND_TYPE = 0;

    /**
     * an emotion's required item learns it; a teleport scroll announces alone; an outfit slot ticket adds outfit slots; an unbind
     * potion on an item unbinds it; a buff ticket (BuffTicket) on no item grants its status effect; a random empty dye ampoule on
     * no item rolls its colour (DYE_RANDOM_EMPTY); on a coloured ample the used item clears it
     * @param {boolean} hasTarget the use names a held target item
     * @param {string} usedClass @param {EmotionTable[]} emotions @param {EmptyAmpleTable | null} targetEmptyAmple
     * @returns {string | null} VARIANT, null = none of them
     */
    static variantOf(usedClass, emotions, targetEmptyAmple, hasTarget) {
        if (emotions.some(row => row.required_item_class_key === usedClass)) return this.VARIANT.EMOTION;
        if (usedClass.startsWith(this.TELEPORT_SCROLL_PREFIX)) return this.VARIANT.TELEPORT;
        if (usedClass.startsWith(this.OUTFIT_SLOT_TICKET_PREFIX)) return this.VARIANT.OUTFIT_SLOT;
        if (hasTarget && usedClass.startsWith(this.UNBIND_POTION_PREFIX)) return this.VARIANT.UNBIND;
        if (!hasTarget && BuffTicket.of(usedClass) !== null) return this.VARIANT.BUFF_TICKET;
        if (!hasTarget && this.isRandomEmptyDye(usedClass)) return this.VARIANT.DYE_RANDOM_EMPTY;
        if (targetEmptyAmple !== null) return this.VARIANT.DYE_CLEAR;
        return null;
    }

    /** @param {string} itemClass @returns {boolean} true = an empty dye ampoule whose use on no item rolls a random colour */
    static isRandomEmptyDye(itemClass) {
        return this.RANDOM_EMPTY_DYE_PREFIXES.some(prefix => itemClass.startsWith(prefix));
    }

    /**
     * the ChangeToEmptyAmpleInfo row of a coloured ample: its class and its bind type (-1 = either)
     * @param {EmptyAmpleTable[]} rows @param {string} itemClass @param {boolean} isBound
     * @returns {EmptyAmpleTable | null}
     */
    static emptyAmpleOf(rows, itemClass, isBound) {
        const bindType = isBound ? this.BOUND_TYPE : this.UNBOUND_TYPE;
        return rows.find(row => row.color_ample_item_class === itemClass && (row.color_ample_bind_type === bindType || row.color_ample_bind_type === this.ANY_BIND_TYPE)) ?? null;
    }
}
