import { TradeBoardCategoryRequest } from "../Tags/Requests/TradeBoardCategoryRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// World c2s trade board asks: one category page ([token][01][str category][str sub-category][u32 1][u32 page size][u32 page]
// [cp filter count + 1] filter count x FILTER), FILTER = [01][str key][str value][u8 op]
export class TradeBoardRequests {
    static TOKEN = Object.freeze({ CATEGORY_PAGE: TradeBoardCategoryRequest.GUID });
    static FIRST_WORD_BYTES = 4;
    static WORD_BYTES = 4;
    static OP_BYTES = 1;

    /**
     * @param {Buffer} body
     * @returns {{ category: string, subCategory: string, pageSize: number, page: number, filters: { key: string, value: string, op: number }[] }}
     */
    static categoryPage2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("trade board category page: no request");
        const category = WorldWire.readStr(body, 17);
        const subCategory = WorldWire.readStr(body, category.end);
        const pageSizeAt = subCategory.end + TradeBoardRequests.FIRST_WORD_BYTES;
        const pageAt = pageSizeAt + TradeBoardRequests.WORD_BYTES;
        const filterCountAt = pageAt + TradeBoardRequests.WORD_BYTES;
        if (body.length <= filterCountAt) throw new Error(`trade board category page: ${body.length} bytes, the filter list at ${filterCountAt}`);
        const filterCount = WorldWire.readCp(body, filterCountAt);
        let at = filterCount.end;
        const filters = [];
        for (let n = 0; n < filterCount.value - 1; n += 1) {
            if (!WorldWire.readPresence(body, at)) throw new Error(`trade board category page: filter ${n} absent`);
            const key = WorldWire.readStr(body, at + 1);
            const value = WorldWire.readStr(body, key.end);
            if (value.end + TradeBoardRequests.OP_BYTES > body.length) throw new Error(`trade board category page: ${body.length} bytes, filter ${n} op at ${value.end}`);
            filters.push({ key: key.text, value: value.text, op: body[value.end] });
            at = value.end + TradeBoardRequests.OP_BYTES;
        }
        if (at !== body.length) throw new Error(`trade board category page: ${body.length} bytes, walked to ${at}`);
        return { category: category.text, subCategory: subCategory.text, pageSize: body.readUInt32BE(pageSizeAt), page: body.readUInt32BE(pageAt), filters };
    }
}
