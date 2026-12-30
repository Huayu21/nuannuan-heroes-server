import { WorldWire } from "../../Wires/WorldWire.js";

// [token][01][str craftShopKey][u32 recipeOrder][u32 craftCount][cp crafts + 1] crafts x ([cp stacks + 1] stacks x ([u64 itemUid][u32 pieces])):
// craftCount crafts of the recipe at recipeOrder of the craft shop's list, one stack list per crafted unit
export class CraftShopCraftRequest {
    static GUID = "7B039EEAB9163FE3A4DB6F0B5A5AEC1E";
    static STACK_BYTES = 12;

    /**
     * @param {Buffer} body
     * @returns {{ craftShopKey: string, recipeOrder: number, craftCount: number, crafts: { uid: bigint, pieces: number }[][] } | null} null = not that grammar
     */
    static read(body) {
        if (body.length < 18 || body[16] !== 1) return null;
        try {
            const shop = WorldWire.readStr(body, 17);
            if (shop.text === null) return null;
            const recipeOrder = body.readUInt32BE(shop.end);
            const craftCount = body.readUInt32BE(shop.end + 4);
            const listCount = WorldWire.readCp(body, shop.end + 8);
            if (listCount.value === 0) return null;
            let at = listCount.end;
            const crafts = [];
            for (let craft = 0; craft < listCount.value - 1; craft += 1) {
                const stackCount = WorldWire.readCp(body, at);
                if (stackCount.value === 0) return null;
                at = stackCount.end;
                const stacks = [];
                for (let stack = 0; stack < stackCount.value - 1; stack += 1) {
                    stacks.push({ uid: body.readBigUInt64BE(at), pieces: body.readUInt32BE(at + 8) });
                    at += CraftShopCraftRequest.STACK_BYTES;
                }
                crafts.push(stacks);
            }
            if (at !== body.length) return null;
            return { craftShopKey: shop.text, recipeOrder, craftCount, crafts };
        } catch {
            return null;
        }
    }
}
