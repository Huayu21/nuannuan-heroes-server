import { EQUIP_PART_NAMES } from "../Char/PartNames.js";

/*
 * Equipment changes of one character. The tables hold the worn equipment, the item places, the sets and their names
 * (CharService writes them and reads them back onto the plain core: character.equipment {part name: itemId},
 * item.equippedTab (bit mask of the equipment sets the item belongs to: set n = 1 << n), item.bag {bag, position}).
 * This state (on the session, made again at every world load) holds what the tables do not: the equipmentSetTabs
 * list as the sender's .NET Dictionary; selectedSet and tabNames are set from the tables at every use. Each set's quick
 * slot bar is equip_sets.quick_slots.
 */

const hasMask = (item) => item.equippedTab !== undefined && item.equippedTab !== null;

export class EquipmentSetState {
    // dictionarySlots: [itemId | null] insertion slots of the sender's dictionary; freeSlots: freed slot indexes, most recent last
    constructor({ dictionarySlots, freeSlots, selectedSet, tabNames }) {
        this.dictionarySlots = dictionarySlots;
        this.freeSlots = freeSlots;
        this.selectedSet = selectedSet;
        this.tabNames = tabNames;
    }

    // loginSetTabOrder = the equipmentSetTabs item ids the client got at world load; then any other masked item
    // (every masked item is in the dictionary); tabs = the world-load (selected tab, names)
    static atLogin(plainCore, { loginSetTabOrder, selectedSet, tabNames }) {
        const masked = plainCore.character.itemIds.map(String).filter((itemId) => hasMask(plainCore.items[itemId]));
        const order = [...loginSetTabOrder.map(String).filter((itemId) => masked.includes(itemId)), ...masked.filter((itemId) => !loginSetTabOrder.map(String).includes(itemId))];
        return new EquipmentSetState({
            dictionarySlots: order, freeSlots: [], selectedSet, tabNames: [...tabNames],
        });
    }

    // the same from the tables: the worn set items first, then the char's other set items
    /**
     * the session's state, started at the first use, in step with the set items
     * @param {{ equipmentSetState: EquipmentSetState | null }} session
     * @param {object[]} worn
     * @param {object[]} setItems
     * @returns {EquipmentSetState}
     */
    static inStep2(session, worn, setItems) {
        session.equipmentSetState ??= EquipmentSetState.atLogin2(worn, setItems);
        session.equipmentSetState.syncDictionary2(setItems);
        return session.equipmentSetState;
    }

    static atLogin2(worn, setItems) {
        const masked = setItems.map(row => String(row.item_id));
        const wornFirst = [...new Set(worn.filter(row => row.equipped_tab !== null).map(row => String(row.item_id)))].filter(itemId => masked.includes(itemId));
        return new EquipmentSetState({ dictionarySlots: [...wornFirst, ...masked.filter(itemId => !wornFirst.includes(itemId))], freeSlots: [], selectedSet: null, tabNames: [] });
    }

    // syncDictionary from the char's set items by id
    syncDictionary2(setItems) {
        const masked = setItems.map(row => String(row.item_id));
        for (const itemId of this.dictionaryList()) if (!masked.includes(itemId)) this._removeFromDictionary(itemId);
        for (const itemId of masked) this._addToDictionary(itemId);
    }

    // the set items in the dictionary's order
    listed2(setItems) {
        return this.dictionaryList().map(itemId => setItems.find(row => String(row.item_id) === itemId));
    }

    // what a set switch changes, from the worn rows before and after: every item whose worn state changes, in equip part order
    static setChange2(wornBefore, worn) {
        const itemByPart = rows => new Map(rows.map(row => [row.part, row.item_id]));
        const [before, after] = [itemByPart(wornBefore), itemByPart(worn)];
        const leaving = wornBefore.filter(row => after.get(row.part) !== row.item_id);
        const joining = worn.filter(row => before.get(row.part) !== row.item_id);
        const partOf = new Map([...leaving, ...joining].map(row => [row.item_id, row.part]));
        return { changedItemIds: [...partOf.keys()].sort((a, b) => partOf.get(a) - partOf.get(b)), hasLeaving: leaving.length > 0 };
    }

    // keeps the dictionary to the items that carry a set mask (the tables decide the masks): drops the others, adds the new ones
    syncDictionary(plainCore) {
        for (const itemId of this.dictionaryList()) if (!hasMask(plainCore.items[itemId] ?? {})) this._removeFromDictionary(itemId);
        for (const itemId of plainCore.character.itemIds.map(String)) if (hasMask(plainCore.items[itemId] ?? {})) this._addToDictionary(itemId);
    }

    dictionaryList() {
        return this.dictionarySlots.filter((itemId) => itemId !== null);
    }

    // .NET Dictionary enumeration order: a removed entry frees its slot, the next insert takes the most recently freed slot
    _removeFromDictionary(itemId) {
        const index = this.dictionarySlots.indexOf(itemId);
        if (index < 0) return;
        this.dictionarySlots[index] = null;
        this.freeSlots.push(index);
    }

    _addToDictionary(itemId) {
        if (this.dictionarySlots.includes(itemId)) return;
        if (this.freeSlots.length > 0) this.dictionarySlots[this.freeSlots.pop()] = itemId;
        else this.dictionarySlots.push(itemId);
    }

    // after the tables took the new set (plainCore already holds its equipment and its quick slot bar). Returns
    // { fromSet, leaving [[part, id]], changedItemIds (equip part order) }.
    selectedEquipmentSet(plainCore, toSet, equipmentBefore) {
        const fromSet = this.selectedSet;
        const { equipment } = plainCore.character;
        const leaving = Object.entries(equipmentBefore).filter(([partName, itemId]) => equipment[partName] !== itemId);
        const joining = Object.entries(equipment).filter(([partName, itemId]) => equipmentBefore[partName] !== itemId);
        this.selectedSet = toSet;
        // rows of every item whose worn state changes, in equip part order
        const partNumber = Object.fromEntries(Object.entries(EQUIP_PART_NAMES).map(([number, name]) => [name, Number(number)]));
        const partOf = Object.fromEntries([...leaving, ...joining].map(([partName, itemId]) => [itemId, partNumber[partName]]));
        const changedItemIds = [...new Set([...leaving, ...joining].map(([, itemId]) => itemId))].sort((a, b) => partOf[a] - partOf[b]);
        return { fromSet, leaving, changedItemIds };
    }

    /** a set name holds no white space @param {string} name @returns {boolean} */
    static isSetName(name) {
        return !/\s/.test(name);
    }

    // one shortcut sits in one slot of the bar: setting it elsewhere empties its old slot (a drag = two requests:
    // target, then source); "" clears. Returns { shortcut (as the bar keeps it), bar (the whole new bar) }.
    static withQuickSlot(bar, { shortcut: sentShortcut, slotIndex }) {
        const shortcut = EquipmentSetState.barShortcutOf(sentShortcut);
        const next = { ...bar };
        if (shortcut !== "") for (const [slot, other] of Object.entries(next)) if (other === shortcut && Number(slot) !== slotIndex) next[slot] = "";
        next[slotIndex] = shortcut;
        return { shortcut, bar: next };
    }

    /*
     * A skill dragged from the skill window arrives as the UI item id "<skill>@-1" (e.g. "skill_lumielle_sp1@-1"):
     * "@<id>" names the owning mate instance ("skill_mate_epona@<mateInstanceId>") and
     * -1 = no owner (SkillDialog.addBaseSkillItem's last argument). The bar keeps such a skill under its plain name: the client's
     * own SkillDialog "SkillRegister" handler cuts "@..." off every non-"skill_mate_" skill before it sets a quick slot, and the
     * bar refresh splits "@" only for skill_mate_ / skill_relationship_ / pet_info, looking any
     * other "skill_" shortcut up by the whole string.
     */
    static barShortcutOf(sentShortcut) {
        const ownerless = /^(skill_.+)@-1$/.exec(sentShortcut);
        return ownerless !== null && !sentShortcut.startsWith("skill_mate_") ? ownerless[1] : sentShortcut;
    }
}
