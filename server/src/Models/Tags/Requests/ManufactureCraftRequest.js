import { WorldWire } from "../../Wires/WorldWire.js";

// [token][01][str recipeKey][u8 unknown1][cp crafts + 1] crafts x ([cp stacks + 1] stacks x ([u64 itemUid][u32 pieces]))[cp rolls + 1] rolls x [u8]:
// one manufacture craft of recipeKey, one stack list per crafted unit
export class ManufactureCraftRequest {
    static GUID = "E471FB1788FB34D890F05B45CD0052D8";
    static STACK_BYTES = 12;

    /**
     * @param {Buffer} body
     * @returns {{ recipeKey: string, unknown1: number, crafts: { uid: bigint, pieces: number }[][], rolls: number[] } | null} null = not that grammar
     */
    static read(body) {
        if (body.length < 18 || body[16] !== 1) return null;
        try {
            const recipe = WorldWire.readStr(body, 17);
            if (recipe.text === null) return null;
            const unknown1 = body.readUInt8(recipe.end);
            const craftCount = WorldWire.readCp(body, recipe.end + 1);
            if (craftCount.value === 0) return null;
            let at = craftCount.end;
            const crafts = [];
            for (let craft = 0; craft < craftCount.value - 1; craft += 1) {
                const stackCount = WorldWire.readCp(body, at);
                if (stackCount.value === 0) return null;
                at = stackCount.end;
                const stacks = [];
                for (let stack = 0; stack < stackCount.value - 1; stack += 1) {
                    stacks.push({ uid: body.readBigUInt64BE(at), pieces: body.readUInt32BE(at + 8) });
                    at += ManufactureCraftRequest.STACK_BYTES;
                }
                crafts.push(stacks);
            }
            const rollCount = WorldWire.readCp(body, at);
            if (rollCount.value === 0) return null;
            at = rollCount.end;
            const rolls = [];
            for (let roll = 0; roll < rollCount.value - 1; roll += 1) rolls.push(body.readUInt8(at + roll));
            at += rolls.length;
            if (at !== body.length) return null;
            return { recipeKey: recipe.text, unknown1, crafts, rolls };
        } catch {
            return null;
        }
    }
}
