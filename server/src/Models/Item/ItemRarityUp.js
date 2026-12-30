import { ItemRarityUpRequest } from "../Tags/Requests/ItemRarityUpRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";
/** @import { ItemRarityUpTable } from "../../Repos/Db3/Tables/ItemRarityUpTable.js" */
/** @import { ItemRarityUpMaterialTable } from "../../Repos/Db3/Tables/ItemRarityUpMaterialTable.js" */

// An item's rarity up (owner ruling 2026-12-07): the item becomes the ItemRarityUpInfo row's result class, every other
// part of it kept, the row's materials taken once.
export class ItemRarityUp {
    static TOKEN = Object.freeze({ RARITY_UP: ItemRarityUpRequest.GUID });

    /** [token][01][u64BE target][u32BE rarity up id][lst(u64BE uid, u32BE count)] @param {Buffer} body @returns {{ targetUid: bigint, rarityUpId: number, materials: { uid: bigint, count: number }[] }} */
    static readRarityUp(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("item rarity up: no request");
        const materialCount = WorldWire.readCp(body, 29);
        let cursor = materialCount.end;
        const materials = [];
        for (let n = 0; n < materialCount.value - 1; n += 1) {
            materials.push({ uid: body.readBigUInt64BE(cursor), count: body.readUInt32BE(cursor + 8) });
            cursor += 12;
        }
        if (cursor !== body.length) throw new Error(`item rarity up: ${body.length} bytes, read ${cursor}`);
        return { targetUid: body.readBigUInt64BE(17), rarityUpId: body.readUInt32BE(25), materials };
    }

    /**
     * the rarity up of the item by the asked row: the row must raise the item's class
     * @param {object} val items.val @param {number} rarityUpId @param {ItemRarityUpTable[]} rarityUps @param {ItemRarityUpMaterialTable[]} materials
     * @returns {{ refusal: string } | { refusal: null, val: object, costs: Map<string, number> }}
     */
    static planOf(val, rarityUpId, rarityUps, materials) {
        const rarityUp = rarityUps.find(row => row.rarity_up_id === rarityUpId) ?? null;
        if (rarityUp === null) return { refusal: `no rarity up ${rarityUpId}` };
        if (rarityUp.base_item_class_key !== val.item_class_key) return { refusal: `rarity up ${rarityUpId} raises ${rarityUp.base_item_class_key}, not ${val.item_class_key}` };
        const costs = new Map();
        for (const material of materials.filter(row => row.rarity_up_material_id === rarityUp.rarity_up_material_id)) {
            costs.set(material.item_class_key, (costs.get(material.item_class_key) ?? 0) + material.quantity);
        }
        return { refusal: null, val: { ...val, item_class_key: rarityUp.result_item_class_key }, costs };
    }
}
