import { PartyExpeditionChoiceRequest } from "../Tags/Requests/PartyExpeditionChoiceRequest.js";
import { PartyLeaveRequest } from "../Tags/Requests/PartyLeaveRequest.js";
import { PartyReloadArrivalRequest } from "../Tags/Requests/PartyReloadArrivalRequest.js";
import { PartyReloadQuestRecordsRequest } from "../Tags/Requests/PartyReloadQuestRecordsRequest.js";
import { PartyReloadRecordRequest } from "../Tags/Requests/PartyReloadRecordRequest.js";
import { PartyUseReviveItemRequest } from "../Tags/Requests/PartyUseReviveItemRequest.js";
import { WorldReviveRequest } from "../Tags/Requests/WorldReviveRequest.js";
import { RegisterServerMessage } from "../Tags/Requests/RegisterServerMessage.js";
import { UserDsBasketUpdateRequest } from "../Tags/Requests/UserDsBasketUpdateRequest.js";
import { UserDsBattleResultRequest } from "../Tags/Requests/UserDsBattleResultRequest.js";
import { UserDsFightLoad2Request } from "../Tags/Requests/UserDsFightLoad2Request.js";
import { UserDsOwnNameQueryRequest } from "../Tags/Requests/UserDsOwnNameQueryRequest.js";
import { UserDsPetListRequest } from "../Tags/Requests/UserDsPetListRequest.js";
import { UserDsQuickSlotUseRequest } from "../Tags/Requests/UserDsQuickSlotUseRequest.js";
import { WorldActionPointsQueryRequest } from "../Tags/Requests/WorldActionPointsQueryRequest.js";
import { WorldBackToCharSelectRequest } from "../Tags/Requests/WorldBackToCharSelectRequest.js";
import { WorldBackToCharacterSelectRequest } from "../Tags/Requests/WorldBackToCharacterSelectRequest.js";
import { WorldCashShopCatalogRequest } from "../Tags/Requests/WorldCashShopCatalogRequest.js";
import { WorldCharacterSearchRequest } from "../Tags/Requests/WorldCharacterSearchRequest.js";
import { WorldClientEventReportRequest } from "../Tags/Requests/WorldClientEventReportRequest.js";
import { WorldDialogueEndRequest } from "../Tags/Requests/WorldDialogueEndRequest.js";
import { WorldDossierViewRequest } from "../Tags/Requests/WorldDossierViewRequest.js";
import { CraftCommissionListRequest } from "../Tags/Requests/CraftCommissionListRequest.js";
import { WorldCraftCommissionOrderRequest } from "../Tags/Requests/WorldCraftCommissionOrderRequest.js";
import { WorldExpeditionJoinRequest } from "../Tags/Requests/WorldExpeditionJoinRequest.js";
import { WorldExpeditionRejoinRequest } from "../Tags/Requests/WorldExpeditionRejoinRequest.js";
import { WorldIdleAckRequest } from "../Tags/Requests/WorldIdleAckRequest.js";
import { WorldLeaveInnRequest } from "../Tags/Requests/WorldLeaveInnRequest.js";
import { WorldMallWindowOpenRequest } from "../Tags/Requests/WorldMallWindowOpenRequest.js";
import { WorldQuestBoardRequest } from "../Tags/Requests/WorldQuestBoardRequest.js";
import { WorldQuestJournalRequest } from "../Tags/Requests/WorldQuestJournalRequest.js";
import { WorldQuickQuestListRequest } from "../Tags/Requests/WorldQuickQuestListRequest.js";
import { WorldQuickSlotBindRequest } from "../Tags/Requests/WorldQuickSlotBindRequest.js";
import { WorldQuickSlotMoveRequest } from "../Tags/Requests/WorldQuickSlotMoveRequest.js";
import { WorldQuickSlotRefreshRequest } from "../Tags/Requests/WorldQuickSlotRefreshRequest.js";
import { WorldRankingMemberEquipmentRequest } from "../Tags/Requests/WorldRankingMemberEquipmentRequest.js";
import { WorldRankingPageRequest } from "../Tags/Requests/WorldRankingPageRequest.js";
import { WorldRepairCostQueryRequest } from "../Tags/Requests/WorldRepairCostQueryRequest.js";
import { WorldRepairItemsRequest } from "../Tags/Requests/WorldRepairItemsRequest.js";
import { WorldSettlementUploadRequest } from "../Tags/Requests/WorldSettlementUploadRequest.js";
import { WorldShopCatalogRequest } from "../Tags/Requests/WorldShopCatalogRequest.js";
import { WorldStatusEffectsQueryRequest } from "../Tags/Requests/WorldStatusEffectsQueryRequest.js";
import { WorldTitleColourRequest } from "../Tags/Requests/WorldTitleColourRequest.js";
import { WorldTitleProgressRequest } from "../Tags/Requests/WorldTitleProgressRequest.js";
import { WorldUiOpRequest } from "../Tags/Requests/WorldUiOpRequest.js";
import { WorldVillageEnterRequest } from "../Tags/Requests/WorldVillageEnterRequest.js";
import { WorldVillageEntryAckRequest } from "../Tags/Requests/WorldVillageEntryAckRequest.js";
import { WorldVillageEntryRequest } from "../Tags/Requests/WorldVillageEntryRequest.js";
import { WorldWorldLoad1Request } from "../Tags/Requests/WorldWorldLoad1Request.js";
import { WorldWorldLoad4Request } from "../Tags/Requests/WorldWorldLoad4Request.js";
import { WorldWorldLoad5Request } from "../Tags/Requests/WorldWorldLoad5Request.js";
import { WorldWorldLoadRequestRequest } from "../Tags/Requests/WorldWorldLoadRequestRequest.js";
import { TitleEcho } from "../Tags/TitleEcho.js";
import { WornPattern } from "../Tags/WornPattern.js";
import { WorldPatternFavoritesRequest } from "../Tags/Requests/WorldPatternFavoritesRequest.js";
import { WorldPhotoPresetSaveRequest } from "../Tags/Requests/WorldPhotoPresetSaveRequest.js";
import { WorldTransformRequest } from "../Tags/Requests/WorldTransformRequest.js";
import { WorldTransformEndRequest } from "../Tags/Requests/WorldTransformEndRequest.js";
export class WorldWire {
    static KEYING_BYTES = 8;
    static _M32 = 0x100000000;
    static _BLOCK_WORDS = 256;
    static _HALF_WORDS = 128;
    static _INITIAL_COUNTER = 0x100;
    static _SEED_MULTIPLIER = 0x14D;
    static _GOLDEN_GAMMA = 0x9E3779B9;
    static LOGIN_ENVELOPE_TAG = 0x00;
    static LOGIN_PASSPORT_MARKER = "NP12:tw:";
    static LOGIN_PASSPORT_SCAN_BYTES = 40;

    static _encodeCp(value) {
        if (value < 0 || value > 0x10FFFF) throw new RangeError(`cp out of range: ${value}`);
        if (value < 0x80) return Buffer.from([value]);
        if (value < 0x800) return Buffer.from([0xC0 | (value >> 6), 0x80 | (value & 0x3F)]);
        if (value < 0x10000) return Buffer.from([0xE0 | (value >> 12), 0x80 | ((value >> 6) & 0x3F), 0x80 | (value & 0x3F)]);
        return Buffer.from([0xF0 | (value >> 18), 0x80 | ((value >> 12) & 0x3F), 0x80 | ((value >> 6) & 0x3F), 0x80 | (value & 0x3F)]);
    }

    static _decodeCp(buf, offset) {
        const b0 = buf[offset];
        if (b0 === undefined) throw new RangeError(`cp read past end at ${offset}`);
        if (b0 < 0x80) return { value: b0, size: 1 };
        if ((b0 & 0xE0) === 0xC0) return { value: ((b0 & 0x1F) << 6) | (buf[offset + 1] & 0x3F), size: 2 };
        if ((b0 & 0xF0) === 0xF0) {
            return {
                value: ((b0 & 0x07) << 18) | ((buf[offset + 1] & 0x3F) << 12) | ((buf[offset + 2] & 0x3F) << 6) | (buf[offset + 3] & 0x3F),
                size: 4,
            };
        }
        return { value: ((b0 & 0x0F) << 12) | ((buf[offset + 1] & 0x3F) << 6) | (buf[offset + 2] & 0x3F), size: 3 };
    }

    static peekCp(buf, offset) {
        if (offset === undefined) throw new Error("offset is a caller parameter");
        if (offset >= buf.length) return null;
        const b0 = buf[offset];
        const size = b0 < 0x80 ? 1 : (b0 & 0xE0) === 0xC0 ? 2 : (b0 & 0xF0) === 0xF0 ? 4 : 3;
        if (offset + size > buf.length) return null;
        return WorldWire._decodeCp(buf, offset);
    }

    /** a cp in a request body, refused past the end or when not canonical @param {Buffer} body @param {number} at @returns {{ value: number, end: number }} */
    static readCp(body, at) {
        const cp = WorldWire.peekCp(body, at);
        if (cp === null) throw new RangeError(`cp past the body at ${at}`);
        const end = at + cp.size;
        if (!WorldWire._encodeCp(cp.value).equals(body.subarray(at, end))) throw new Error(`noncanonical cp at ${at}`);
        return { value: cp.value, end };
    }

    /** [cp utf8 length + 1] utf8, cp 0 = null; refused past the end or when not valid utf8 @param {Buffer} body @param {number} at @returns {{ text: string | null, end: number }} */
    static readStr(body, at) {
        const { value, end: start } = WorldWire.readCp(body, at);
        if (value === 0) return { text: null, end: start };
        const end = start + value - 1;
        if (end > body.length) throw new RangeError(`string past the body at ${start}`);
        const bytes = body.subarray(start, end);
        const text = bytes.toString("utf8");
        if (!Buffer.from(text, "utf8").equals(bytes)) throw new Error(`invalid utf8 at ${start}`);
        return { text, end };
    }

    /** [token][01][u64 itemId], the level potion use and apply alike @param {Buffer} body @returns {bigint} */
    static levelPotionItemId(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 25) throw new Error(`level potion: ${body.length - 25} trailing bytes`);
        return body.readBigUInt64BE(17);
    }

    /** a presence byte: 0 or 1 @param {Buffer} body @param {number} at @returns {boolean} */
    static readPresence(body, at) {
        const flag = body[at];
        if (flag !== 0 && flag !== 1) throw new Error(`presence byte ${flag} at ${at}`);
        return flag === 1;
    }

    static peekClientTagFrame(buf, offset) {
        if (offset === undefined) throw new Error("offset is a caller parameter");
        if (buf.length - offset < 8) return null;
        const head = buf.subarray(offset, offset + 8);
        if (!head.every((b) => b === 0)) throw new Error(`bad c2s envelope zeros at ${offset}`);
        const tag = WorldWire.peekCp(buf, offset + 8);
        if (tag === null) return null;
        const len = WorldWire.peekCp(buf, offset + 8 + tag.size);
        if (len === null) return null;
        const bodyAt = offset + 8 + tag.size + len.size;
        const end = bodyAt + len.value;
        if (end > buf.length) return null;
        return { tag: tag.value, body: buf.subarray(bodyAt, end), frameLen: end - offset };
    }

    static packTagFrame(tag, body) {
        return Buffer.concat([Buffer.alloc(8), WorldWire._encodeCp(tag), WorldWire._encodeCp(body.length), body]);
    }

    // the log head of a whole tag frame (both directions); throws when the header does not read - the caller decides
    static frameHead(frame) {
        const tag = WorldWire.readCp(frame, 8);
        const len = WorldWire.readCp(frame, tag.end);
        const guid = frame.subarray(len.end, len.end + 16);
        return { tag: tag.value, guid: guid.length === 16 ? guid.toString("hex").toUpperCase() : null, bodyLength: len.value };
    }

    static parseLoginBlob(data, offset) {
        if (offset === undefined) throw new Error("offset is a caller parameter");
        if (data.length - offset < 2) return null;
        if (data[offset] !== WorldWire.LOGIN_ENVELOPE_TAG) {
            throw new Error(`login blob envelope must start 0x00 at c2s ${offset}, got 0x${data[offset].toString(16)}`);
        }
        const length = WorldWire.peekCp(data, offset + 1);
        if (length === null) return null;
        const end = offset + 1 + length.size + length.value;
        if (end > data.length) return null;
        const blob = data.subarray(offset, end);
        const markerAt = blob.indexOf(Buffer.from(WorldWire.LOGIN_PASSPORT_MARKER, "ascii"));
        if (markerAt < 0) return null;
        const passport = blob.subarray(markerAt, Math.min(markerAt + WorldWire.LOGIN_PASSPORT_SCAN_BYTES, blob.length)).toString("ascii");
        const nexonSn = WorldWire.nexonSnFromPassport(passport);
        return { total: end - offset, end, passport, nexonSn };
    }

    static nexonSnFromPassport(passport) {
        const nexonSn = passport.split(":")[3];
        return /^\d+$/.test(nexonSn ?? "") ? nexonSn : null;
    }

    static _u32(value) {
        return value >>> 0;
    }

    static _shl(value, bits) {
        return (value << bits) >>> 0;
    }

    static _xor(a, b) {
        return (a ^ b) >>> 0;
    }

    static makeKeying(s2cSeed) {
        if (s2cSeed === undefined) throw new Error("s2cSeed is a caller parameter");
        const keying = Buffer.alloc(WorldWire.KEYING_BYTES, 0x00);
        keying.writeUInt32BE(s2cSeed, 4);
        return keying;
    }

    static c2sSeedFromKeying(keying) {
        if (keying === undefined || keying.length !== WorldWire.KEYING_BYTES) throw new Error(`c2s world keying must be 8B, got ${keying?.length}`);
        return keying.readUInt16BE(6);
    }

    static _isaacMix(a, b, c, d, e, f, g, h) {
        const a1 = WorldWire._xor(a, WorldWire._shl(b, 11));
        const d1 = WorldWire._u32(d + a1);
        const b1 = WorldWire._xor(WorldWire._u32(b + c), c >>> 2);
        const e1 = WorldWire._u32(e + b1);
        const c1 = WorldWire._xor(WorldWire._u32(c + d1), WorldWire._shl(d1, 8));
        const f1 = WorldWire._u32(f + c1);
        const d2 = WorldWire._xor(WorldWire._u32(d1 + e1), e1 >>> 16);
        const g1 = WorldWire._u32(g + d2);
        const e2 = WorldWire._xor(WorldWire._u32(e1 + f1), WorldWire._shl(f1, 10));
        const h1 = WorldWire._u32(h + e2);
        const f2 = WorldWire._xor(WorldWire._u32(f1 + g1), g1 >>> 4);
        const a2 = WorldWire._u32(a1 + f2);
        const g2 = WorldWire._xor(WorldWire._u32(g1 + h1), WorldWire._shl(h1, 8));
        const b2 = WorldWire._u32(b1 + g2);
        const h2 = WorldWire._xor(WorldWire._u32(h1 + a2), a2 >>> 9);
        const c2 = WorldWire._u32(c1 + h2);
        const a3 = WorldWire._u32(a2 + b2);
        return [a3, b2, c2, d2, e2, f2, g2, h2];
    }

    static _isaacSeededRsl(seed) {
        const v = WorldWire._u32(seed * WorldWire._SEED_MULTIPLIER);
        const rsl = new Array(WorldWire._BLOCK_WORDS).fill(0);
        rsl[0] = v;
        rsl[v % 64] = v;
        return rsl;
    }

    static _isaacInitMem(rsl) {
        const gamma = WorldWire._GOLDEN_GAMMA;
        let [a, b, c, d, e, f, g, h] = [gamma, gamma, gamma, gamma, gamma, gamma, gamma, gamma];
        for (let round = 0; round < 4; round += 1) {
            [a, b, c, d, e, f, g, h] = WorldWire._isaacMix(a, b, c, d, e, f, g, h);
        }
        const mem = new Array(WorldWire._BLOCK_WORDS).fill(0);
        for (let j = 0; j < WorldWire._BLOCK_WORDS; j += 8) {
            a = WorldWire._u32(a + rsl[j]);
            b = WorldWire._u32(b + rsl[j + 1]);
            c = WorldWire._u32(c + rsl[j + 2]);
            d = WorldWire._u32(d + rsl[j + 3]);
            e = WorldWire._u32(e + rsl[j + 4]);
            f = WorldWire._u32(f + rsl[j + 5]);
            g = WorldWire._u32(g + rsl[j + 6]);
            h = WorldWire._u32(h + rsl[j + 7]);
            [a, b, c, d, e, f, g, h] = WorldWire._isaacMix(a, b, c, d, e, f, g, h);
            mem.splice(j, 8, a, b, c, d, e, f, g, h);
        }
        for (let k = 0; k < WorldWire._BLOCK_WORDS; k += 8) {
            a = WorldWire._u32(a + mem[k]);
            b = WorldWire._u32(b + mem[k + 1]);
            c = WorldWire._u32(c + mem[k + 2]);
            d = WorldWire._u32(d + mem[k + 3]);
            e = WorldWire._u32(e + mem[k + 4]);
            f = WorldWire._u32(f + mem[k + 5]);
            g = WorldWire._u32(g + mem[k + 6]);
            h = WorldWire._u32(h + mem[k + 7]);
            [a, b, c, d, e, f, g, h] = WorldWire._isaacMix(a, b, c, d, e, f, g, h);
            mem.splice(k, 8, a, b, c, d, e, f, g, h);
        }
        return mem;
    }

    static _isaacEvolve(src, dest, index, chainConstant, addend) {
        const previous = src[index];
        const updated = WorldWire._u32(src[(previous >>> 2) & 0xFF] + addend + chainConstant);
        src[index] = updated;
        dest[index] = WorldWire._u32(previous + src[(updated >>> 10) & 0xFF]);
    }

    static _isaacChainShl13(value) {
        return WorldWire._xor(WorldWire._shl(value, 13), value);
    }

    static _isaacChainShr6(value) {
        return WorldWire._xor(value >>> 6, value);
    }

    static _isaacChainShl2(value) {
        return WorldWire._xor(WorldWire._shl(value, 2), value);
    }

    static _isaacChainShr16(value) {
        return WorldWire._xor(value >>> 16, value);
    }

    static _isaacMixHalf(src, dest, firstWord, chain, firstAddend, messageAt) {
        for (let word = firstWord; word < firstWord + WorldWire._HALF_WORDS; word += 4) {
            const fc = WorldWire._u32(WorldWire._isaacChainShl13(chain) + messageAt(word, 0));
            WorldWire._isaacEvolve(src, dest, word, fc, word === 0 ? firstAddend : dest[word - 1]);
            chain = WorldWire._u32(WorldWire._isaacChainShr6(fc) + messageAt(word, 1));
            const sc = WorldWire._u32(WorldWire._isaacChainShl2(chain) + messageAt(word, 2));
            WorldWire._isaacEvolve(src, dest, word + 1, chain, dest[word]);
            WorldWire._isaacEvolve(src, dest, word + 2, sc, dest[word + 1]);
            chain = WorldWire._u32(WorldWire._isaacChainShr16(sc) + messageAt(word, 3));
            WorldWire._isaacEvolve(src, dest, word + 3, chain, dest[word + 2]);
        }
        return chain;
    }

    static _isaacRefill(state) {
        state.blockctr = WorldWire._u32(state.blockctr + 1);
        const blockConstant = WorldWire._u32(state.blockctr + state.seed2);
        let chain = WorldWire._isaacMixHalf(state.src, state.dest, 0, state.seed1, blockConstant,
            (word, step) => state.src[WorldWire._HALF_WORDS + word + step]);
        chain = WorldWire._isaacMixHalf(state.src, state.dest, WorldWire._HALF_WORDS, chain, blockConstant,
            (word, step) => state.src[word - WorldWire._HALF_WORDS + step]);
        state.seed1 = chain;
        state.seed2 = state.dest[WorldWire._BLOCK_WORDS - 1];
        return state;
    }

    static _keystreamInit(seed) {
        const src = WorldWire._isaacInitMem(WorldWire._isaacSeededRsl(seed));
        const state = { src, dest: new Array(WorldWire._BLOCK_WORDS).fill(0), seed1: 0, seed2: 0, blockctr: 0, counter: WorldWire._INITIAL_COUNTER };
        WorldWire._isaacRefill(state);
        state.counter = WorldWire._INITIAL_COUNTER;
        return state;
    }

    // Continuous keystream: block bytes are dest[255..0] low bytes; the stream starts at startOffset
    // (the 8 keying bytes ride the stream in clear, frames are XORed from offset 8).
    static keystream(seed, startOffset) {
        if (seed === undefined || startOffset === undefined) throw new Error("seed/startOffset are caller parameters");
        const state = WorldWire._keystreamInit(seed);
        let first = true;
        let pending = Buffer.alloc(0);
        const nextBlock = () => {
            if (!first) {
                WorldWire._isaacRefill(state);
                state.counter = WorldWire._INITIAL_COUNTER;
            }
            first = false;
            const block = Buffer.alloc(WorldWire._BLOCK_WORDS);
            for (let i = WorldWire._BLOCK_WORDS - 1, k = 0; i >= 0; i -= 1, k += 1) block[k] = state.dest[i] & 0xFF;
            return block;
        };
        const take = (count) => {
            const out = Buffer.allocUnsafe(count);
            let written = 0;
            if (pending.length > 0) {
                const copied = Math.min(count, pending.length);
                pending.copy(out, 0, 0, copied);
                pending = pending.subarray(copied);
                written = copied;
            }
            while (written < count) {
                const block = nextBlock();
                const copied = Math.min(count - written, block.length);
                block.copy(out, written, 0, copied);
                pending = block.subarray(copied);
                written += copied;
            }
            return out;
        };
        take(startOffset);
        return {
            xor(segment) {
                const ks = take(segment.length);
                const out = Buffer.allocUnsafe(segment.length);
                for (let j = 0; j < out.length; j += 1) out[j] = segment[j] ^ ks[j];
                return out;
            },
        };
    }

    static serverCipher(s2cSeed) {
        return new WorldServerCipher(s2cSeed);
    }

    // Second password submit: [16B pin key][01][cp digits + 1][ASCII digits].
    static isSecwinSubmitBody(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        if (body.length < 20 || body.length > 16 + 2 + 16) return false;
        if (body[16] !== 0x01) return false;
        const digits = body.length - 18;
        return body[17] === digits + 1;
    }

    static secwinPinFromBody(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        const digits = body.length - 18;
        return body.subarray(18, 18 + digits).toString("ascii");
    }

    // Verdict body: [01][u32 0][u8 passed][u32 failCount][i32 retry = -1].
    static secwinVerdictFrame(passed, failCount) {
        if (passed === undefined || failCount === undefined) throw new Error("passed/failCount are caller parameters");
        const body = Buffer.alloc(14);
        body[0] = 0x01;
        body[5] = passed;
        body.writeUInt32BE(failCount >>> 0, 6);
        body.writeInt32BE(-1, 10);
        return WorldWire.packTagFrame(1008, body);
    }

    // Request frame: [16B token = question type][01][payload].
    static requestToken(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        return body.subarray(0, 16).toString("hex").toUpperCase();
    }

    static TOKEN = Object.freeze({
        WORLD_LOAD_REQUEST: WorldWorldLoadRequestRequest.GUID,
        DOSSIER_VIEW: WorldDossierViewRequest.GUID,
        CRAFT_COMMISSION_MENU: CraftCommissionListRequest.GUID,
        CRAFT_COMMISSION_ORDER: WorldCraftCommissionOrderRequest.GUID,
        CHARACTER_SEARCH: WorldCharacterSearchRequest.GUID,
        RANKING_PAGE: WorldRankingPageRequest.GUID,
        RANKING_MEMBER_EQUIPMENT: WorldRankingMemberEquipmentRequest.GUID,
        UI_OP: WorldUiOpRequest.GUID,
        EXPEDITION_JOIN: WorldExpeditionJoinRequest.GUID,
        EXPEDITION_REJOIN: WorldExpeditionRejoinRequest.GUID,
        SHOP_CATALOG: WorldShopCatalogRequest.GUID,
        CASH_SHOP_CATALOG: WorldCashShopCatalogRequest.GUID,
        BACK_TO_CHAR_SELECT: WorldBackToCharSelectRequest.GUID,
        MALL_WINDOW_OPEN: WorldMallWindowOpenRequest.GUID,
        WORLD_LOAD_1: WorldWorldLoad1Request.GUID,
        WORLD_LOAD_3_QUEST_RECORDS: PartyReloadRecordRequest.GUID,
        WORLD_LOAD_4: WorldWorldLoad4Request.GUID,
        WORLD_LOAD_5: WorldWorldLoad5Request.GUID,
        QUICK_QUEST_LIST: WorldQuickQuestListRequest.GUID,
        IDLE_ACK: WorldIdleAckRequest.GUID,
        QUEST_JOURNAL: WorldQuestJournalRequest.GUID,
        LEAVE_INN: WorldLeaveInnRequest.GUID,
        DIALOGUE_END: WorldDialogueEndRequest.GUID,
        VILLAGE_ENTER: WorldVillageEnterRequest.GUID,
        QUICK_SLOT_REFRESH: WorldQuickSlotRefreshRequest.GUID,
        VILLAGE_ENTRY: WorldVillageEntryRequest.GUID,
        VILLAGE_ENTRY_ACK: WorldVillageEntryAckRequest.GUID,
        QUICK_SLOT_USE: UserDsQuickSlotUseRequest.GUID,
        QUICK_SLOT_BIND: WorldQuickSlotBindRequest.GUID,
        QUICK_SLOT_MOVE: WorldQuickSlotMoveRequest.GUID,
        ACTION_POINTS_QUERY: WorldActionPointsQueryRequest.GUID,
        QUEST_BOARD: WorldQuestBoardRequest.GUID,
        FIGHT_LOAD: RegisterServerMessage.GUID,
        FIGHT_LOAD_2: UserDsFightLoad2Request.GUID,
        OWN_NAME_QUERY: UserDsOwnNameQueryRequest.GUID,
        PET_LIST: UserDsPetListRequest.GUID,
        TITLE_PROGRESS: WorldTitleProgressRequest.GUID,
        TITLE_EQUIP: TitleEcho.GUID,
        PATTERN_WEAR: WornPattern.GUID,
        PATTERN_FAVORITES: WorldPatternFavoritesRequest.GUID,
        PHOTO_PRESET_SAVE: WorldPhotoPresetSaveRequest.GUID,
        TRANSFORM: WorldTransformRequest.GUID,
        TRANSFORM_END: WorldTransformEndRequest.GUID,
        TITLE_COLOUR: WorldTitleColourRequest.GUID,
        BATTLE_RESULT: UserDsBattleResultRequest.GUID,
        BASKET_UPDATE: UserDsBasketUpdateRequest.GUID,
        SETTLEMENT_ACK: PartyReloadQuestRecordsRequest.GUID,
        SETTLEMENT_UPLOAD: WorldSettlementUploadRequest.GUID,
        EXPEDITION_CHOICE: PartyExpeditionChoiceRequest.GUID,
        VILLAGE_ARRIVAL: PartyReloadArrivalRequest.GUID,
        CLIENT_EVENT_REPORT: WorldClientEventReportRequest.GUID,
        GODDESS_PROMPT: PartyUseReviveItemRequest.GUID,
        REVIVE: WorldReviveRequest.GUID,
        ABANDON: PartyLeaveRequest.GUID,
        // between two fights: repair price, then repair + item row refresh
        // chain, then the status effects query. Payload of both repair requests [01 01 00 00]; read as
        // RepairItemMessage (L(itemIds) empty, addAllEquipped 1, addAllBroken 0, addAllRepairable 0)
        REPAIR_COST_QUERY: WorldRepairCostQueryRequest.GUID,
        REPAIR_ITEMS: WorldRepairItemsRequest.GUID,
        STATUS_EFFECTS_QUERY: WorldStatusEffectsQueryRequest.GUID,
        BACK_TO_CHARACTER_SELECT: WorldBackToCharacterSelectRequest.GUID,
    });

    // Quest board request: [token][01][cp n + 1][n x u32 quest board index]; null = not this shape
    static questBoardIndexes(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        if (body.length < 18 || body[16] !== 1) return null;
        const count = WorldWire.peekCp(body, 17);
        if (count === null || count.value === 0) return null;
        const offset = 17 + count.size;
        if (body.length !== offset + (count.value - 1) * 4) return null;
        return Array.from({ length: count.value - 1 }, (_, index) => body.readUInt32BE(offset + index * 4));
    }

    // Quick quest list query (quick_quest_get_list): [token][01][cp n + 1][n x u32 quest index][u8];
    // null = not this shape
    static quickQuestIndexes(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        if (body.length < 19 || body[16] !== 1) return null;
        const count = WorldWire.peekCp(body, 17);
        if (count === null || count.value === 0) return null;
        const offset = 17 + count.size;
        if (body.length !== offset + (count.value - 1) * 4 + 1) return null;
        return Array.from({ length: count.value - 1 }, (_, index) => body.readUInt32BE(offset + index * 4));
    }

    // Village entry ack: [token][01][u32 0][u32 channel][u32 word]
    static villageEntryAck2(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        return { channel: body.readUInt32BE(21), word: body.readUInt32BE(25) };
    }

    static bodyHex(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        return body.toString("hex").toUpperCase();
    }

    // Expedition choice after a settlement: [token][01][u8 choice], 0 = retry, 1 = back to the village.
    static EXPEDITION_CHOICE = Object.freeze({ RETRY: 0, BACK_TO_VILLAGE: 1 });

    static expeditionChoice(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        return body.length === 18 && body[16] === 0x01 ? body[17] : null;
    }

    // Expedition join: [token][01][cp byteLength + 1][quest id latin1]...
    // Expedition rejoin (retry): [token][01][u32][01][cp byteLength + 1][quest id latin1]...
    static expeditionQuestKey(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        const offset = WorldWire.requestToken(body) === WorldWire.TOKEN.EXPEDITION_REJOIN ? 22 : 17;
        const { value, size } = WorldWire._decodeCp(body, offset);
        return body.subarray(offset + size, offset + size + value - 1).toString("latin1");
    }

    // Expedition join: the title string after the quest id (the quest's display title, the same text as
    // the party / ship record title)
    static expeditionJoinTitle(body) {
        const key = WorldWire._decodeCp(body, 17);
        const titleAt = 17 + key.size + key.value - 1;
        const title = WorldWire._decodeCp(body, titleAt);
        return body.subarray(titleAt + title.size, titleAt + title.size + title.value - 1).toString("utf8");
    }

    // Expedition join flags after the difficulty: [u8 multi][u8 0][u8 practice][u32 hp percent][u32 phase][u8 0]
    // [cp u32 count + 1] ([u32] x count)[u8 1][str quest id][u8 entries + 1][u64 entry id][u8 0][u8 loot bonus]
    static expeditionJoinFlags(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        const key = WorldWire.readStr(body, 17);
        const title = WorldWire.readStr(body, key.end);
        const at = title.end + 4;
        if (at + 13 > body.length) throw new Error("expedition join: no flag block after the difficulty");
        const multi = WorldWire.readPresence(body, at);
        if (body[at + 1] !== 0) throw new Error(`expedition join: the const flag after multi is ${body[at + 1]} at ${at + 1}`);
        const isPracticeMode = WorldWire.readPresence(body, at + 2);
        const practiceHpPercent = body.readUInt32BE(at + 3);
        const practicePhaseIndex = body.readUInt32BE(at + 7);
        const unknown3 = WorldWire.readPresence(body, at + 11);
        const list = WorldWire.readCp(body, at + 12);
        const entryAt = list.end + (list.value - 1) * 4;
        const blessTokens = Array.from({ length: list.value - 1 }, (_, index) => body.readUInt32BE(list.end + index * 4));
        if (entryAt >= body.length) throw new Error("expedition join: no entry part after the u32 list");
        if (!WorldWire.readPresence(body, entryAt)) throw new Error("expedition join: the entry part is absent");
        const questAgain = WorldWire.readStr(body, entryAt + 1);
        const entries = WorldWire.readCp(body, questAgain.end);
        if (entries.value !== 2) throw new Error(`expedition join: entry count ${entries.value - 1} after the quest id`);
        const entryId = body.readBigUInt64BE(entries.end);
        const tail = entries.end + 8;
        if (tail + 2 > body.length) throw new Error("expedition join: no tail flags after the entry id");
        WorldWire.readPresence(body, tail);
        return { multi, isPracticeMode, practiceHpPercent, practicePhaseIndex, unknown3, blessTokens, entryId, lootBonus: WorldWire.readPresence(body, tail + 1) };
    }

    // [token][01][str quest][str title][u32 difficulty] ...
    static expeditionJoinDifficulty(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        const key = WorldWire.readStr(body, 17);
        const title = WorldWire.readStr(body, key.end);
        if (title.end + 4 > body.length) throw new Error("expedition join: no difficulty after the title");
        return body.readUInt32BE(title.end);
    }

    // Own-name query during a fight: [token][01][cp byteLength + 1][name UTF-8] (the asking
    // character's own name); null when the body does not follow the grammar
    // a title event: [token][01][u32 0][cp byteLength + 1][utf8 event, e.g. "use_skill skill_x"]; null when the body does not follow it
    static titleEventText(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        if (body.length < 22 || body[16] !== 0x01) return null;
        try {
            const { text, end } = WorldWire.readStr(body, 21);
            return text !== null && end === body.length ? text : null;
        } catch {
            return null;
        }
    }

    /** [guid16][01][u32BE patternId][u32BE slot]; patternId 0 = take the worn pattern off @param {Buffer} body @returns {{ patternId: number, slot: number } | null} */
    static patternWearRequest(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        if (body.length !== 25 || body[16] !== 0x01) return null;
        return { patternId: body.readUInt32BE(17), slot: body.readUInt32BE(21) };
    }

    /**
     * [guid16][01][set list][clear list], each list [cp count+1] x [01][u32BE patternId][u32BE favoriteSlotIdx]
     * @param {Buffer} body
     * @returns {{ setList: { patternId: number, favoriteSlotIdx: number }[], clearList: { patternId: number, favoriteSlotIdx: number }[], payload: Buffer } | null}
     */
    static patternFavoritesRequest(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        if (body.length < 19 || body[16] !== 0x01) return null;
        try {
            let at = 17;
            const readList = () => {
                const count = WorldWire.readCp(body, at);
                at = count.end;
                const entries = [];
                for (let index = 0; index < count.value - 1; index += 1) {
                    if (body[at] !== 0x01 || at + 9 > body.length) throw new RangeError(`pattern favourite entry at ${at}`);
                    entries.push({ patternId: body.readUInt32BE(at + 1), favoriteSlotIdx: body.readUInt32BE(at + 5) });
                    at += 9;
                }
                return entries;
            };
            const setList = readList();
            const clearList = readList();
            return at === body.length ? { setList, clearList, payload: body.subarray(16) } : null;
        } catch {
            return null;
        }
    }

    /** [guid16][01][01][u32BE slotIdx][str presetText] @param {Buffer} body @returns {{ slotIdx: number, presetText: string } | null} */
    static photoPresetSaveRequest(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        if (body.length < 23 || body[16] !== 0x01 || body[17] !== 0x01) return null;
        try {
            const preset = WorldWire.readStr(body, 22);
            return preset.end === body.length ? { slotIdx: body.readUInt32BE(18), presetText: preset.text } : null;
        } catch {
            return null;
        }
    }

    static ownNameQueryName(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        if (body.length < 18 || body[16] !== 0x01) return null;
        const name = WorldWire._decodeCp(body, 17);
        if (name.value < 1 || 17 + name.size + name.value - 1 !== body.length) return null;
        return body.subarray(17 + name.size).toString("utf8");
    }

    // Basket update during a fight: [token][01][u32][cp byteLength + 1][target latin1][u32][u8] (e.g.
    // "16684/Target", u32 3 or 1, u8 0; the target may be empty); null when the body does not follow the grammar
    static basketUpdateRequest(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        if (body.length < 27 || body[16] !== 0x01) return null;
        const target = WorldWire._decodeCp(body, 21);
        const targetEnd = 21 + target.size + target.value - 1;
        if (target.value < 1 || targetEnd + 5 !== body.length) return null;
        return {
            unknownLeadU32: body.readUInt32BE(17),
            target: body.subarray(21 + target.size, targetEnd).toString("latin1"),
            unknownTailU32: body.readUInt32BE(targetEnd),
            unknownTailByte: body[targetEnd + 4],
        };
    }

    // Battle-finish skill-key sector ask: [token][01][u32 sector high][u32 sector][cp byteLength + 1][skill key][01]
    // [i32 stat word x5]; null when the body does not follow the grammar
    static skillKeySectorAsk(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        if (body.length < 47 || body[16] !== 0x01) return null;
        try {
            const sectorIdHigh = body.readUInt32BE(17);
            const sectorId = body.readUInt32BE(21);
            const skillKey = WorldWire.readStr(body, 25);
            if (!WorldWire.readPresence(body, skillKey.end) || skillKey.end + 21 !== body.length) return null;
            const statWords = Array.from({ length: 5 }, (_, index) => body.readInt32BE(skillKey.end + 1 + index * 4));
            return { sectorIdHigh, sectorId, skillKey: skillKey.text, statWords };
        } catch {
            return null;
        }
    }

    // Leave back to the village: [token][01][u32 word][u8 flag] (both 0); null when the body does not follow the grammar
    static expeditionLeave(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        return body.length === 22 && body[16] === 0x01 ? { word: body.readUInt32BE(17), flag: body[21] } : null;
    }

    // Npc service select at the battle NPC: [token][01][cp byteLength + 1][npc key latin1]; null when the body does not follow the grammar
    static npcServiceSelectKey(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        if (body.length < 19 || body[16] !== 0x01) return null;
        try {
            const { text, end } = WorldWire.readStr(body, 17);
            return text !== null && end === body.length ? text : null;
        } catch {
            return null;
        }
    }

    // World load request: [token][01][u32 roster position].
    static worldLoadRosterIndex(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        return body.readUInt32BE(17);
    }

    // Dossier view: [token][01][cp byteLength + 1][target name UTF-8].
    static dossierTargetName(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        return WorldWire._nameAfterMarker(body);
    }

    // Ranking page: [token][01][u8 category][u32 page][u32 rowCount]; rowCount = rows of the 418 page.
    static rankingPageRequest(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        return { category: body[17], page: body.readUInt32BE(18), rowCount: body.readUInt32BE(22) };
    }

    // Ranking > click a name: [token][01][cp byteLength + 1][character name UTF-8].
    static rankingMemberName(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        return WorldWire._nameAfterMarker(body);
    }

    // Craft commission menu: [token][01][u64 crafterCharId]
    static craftCommissionCrafterCharId(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        return body.readBigUInt64BE(17);
    }

    /**
     * Craft commission order: [token][01][u64 crafterCharId][str recipeKey] materials, extra items, [u32 unknownTail]; each list
     * [cp count + 1] count x ([u64 itemUid][u32 pieces]); null when the body does not follow the grammar
     * @param {Buffer} body
     * @returns {{ crafterCharId: bigint, recipeKey: string, materials: { uid: bigint, pieces: number }[], extraItems: { uid: bigint, pieces: number }[], unknownTail: number } | null}
     */
    static craftCommissionOrder(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        if (body.length < 27 || body[16] !== 0x01) return null;
        try {
            const crafterCharId = body.readBigUInt64BE(17);
            const recipe = WorldWire.readStr(body, 25);
            if (recipe.text === null) return null;
            const readItemList = at => {
                const count = WorldWire.readCp(body, at);
                if (count.value === 0) throw new RangeError(`craft commission item list count 0 at ${at}`);
                const end = count.end + (count.value - 1) * 12;
                if (end > body.length) throw new RangeError(`craft commission item list past the body at ${at}`);
                const items = Array.from({ length: count.value - 1 }, (_, index) => ({
                    uid: body.readBigUInt64BE(count.end + index * 12),
                    pieces: body.readUInt32BE(count.end + index * 12 + 8),
                }));
                return { items, end };
            };
            const materials = readItemList(recipe.end);
            const extraItems = readItemList(materials.end);
            if (extraItems.end + 4 !== body.length) return null;
            return { crafterCharId, recipeKey: recipe.text, materials: materials.items, extraItems: extraItems.items, unknownTail: body.readUInt32BE(extraItems.end) };
        } catch {
            return null;
        }
    }

    static _nameAfterMarker(body) {
        const { value, size } = WorldWire._decodeCp(body, 17);
        return body.subarray(17 + size, 17 + size + value - 1).toString("utf8");
    }

    // Character search: [token][01][cp nameCount + 1] ([cp byteLength + 1][name UTF-8])...
    static characterSearchNames(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        const count = WorldWire._decodeCp(body, 17);
        const names = [];
        let offset = 17 + count.size;
        for (let index = 0; index < count.value - 1; index += 1) {
            const { value, size } = WorldWire._decodeCp(body, offset);
            names.push(body.subarray(offset + size, offset + size + value - 1).toString("utf8"));
            offset += size + value - 1;
        }
        return names;
    }

    // Search not found body = the search payload after the token: [01][cp nameCount + 1] ([cp byteLength + 1][name UTF-8])...
    static characterSearchNotFoundFrame(body) {
        if (body === undefined) throw new Error("body is a caller parameter");
        return WorldWire.packTagFrame(543, body.subarray(16));
    }
}

// Server side of one world connection: the s2c keying [00 x 4][u32 seed] goes out in clear and every later s2c byte is
// XORed with the s2c keystream from offset 8; the first 8 c2s bytes are the client keying [00 x 6][u16 seed] in clear and
// every later c2s byte is XORed with the c2s keystream from offset 8.
export class WorldServerCipher {
    constructor(s2cSeed) {
        this.keying = WorldWire.makeKeying(s2cSeed);
        this._s2cStream = WorldWire.keystream(s2cSeed, WorldWire.KEYING_BYTES);
        this._c2sStream = null;
        this._clientKeying = Buffer.alloc(0);
    }

    decrypt(data) {
        if (this._c2sStream !== null) return this._c2sStream.xor(data);
        this._clientKeying = Buffer.concat([this._clientKeying, data]);
        if (this._clientKeying.length < WorldWire.KEYING_BYTES) return Buffer.alloc(0);
        this._c2sStream = WorldWire.keystream(WorldWire.c2sSeedFromKeying(this._clientKeying.subarray(0, WorldWire.KEYING_BYTES)), WorldWire.KEYING_BYTES);
        const afterKeying = this._clientKeying.subarray(WorldWire.KEYING_BYTES);
        this._clientKeying = null;
        return this._c2sStream.xor(afterKeying);
    }

    encrypt(plain) {
        return this._s2cStream.xor(plain);
    }
}
