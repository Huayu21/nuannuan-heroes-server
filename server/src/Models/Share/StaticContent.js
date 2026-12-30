/** @import { CfgLocalizedTextsTable } from "../../Repos/Share/Tables/CfgLocalizedTextsTable.js" */

import { randomInt } from "node:crypto";

export class StaticContent {
    // static HTTP answers by URL path: [path, content type, body] of the short ones, [path, content type] of those kept as files
    // under src/public;
    static BODIES = Object.freeze([
        ["/prod/collection-settings", "application/json", "{\"rate\":100, \"period\":10}"],
        ["/prod/playtime-accumulator", "application/json", "success"],
        ["/game-info/v2/games/50220/branch/public/manifest", "application/json", "{\"manifestUrl\":\"https://twheroes.arenadownload.nexon.com/50220/50220.261214_201225_53daabf3.manifest.hash\"}"],
        ["/contents/target/getList", "application/json; charset=utf-8", "[]"],
    ]);
    static FILES = Object.freeze([
        ["/image/cashshop/game_cashshop.jpg", "image/jpeg"],
        ["/image/loading/zhtw_loading_01.jpg", "image/jpeg"],
        ["/image/loading/zhtw_loading_02.jpg", "image/jpeg"],
        ["/image/loading/zhtw_loading_03.jpg", "image/jpeg"],
        ["/image/loading/zhtw_loading_04.jpg", "image/jpeg"],
        ["/image/splash/1.jpg", "image/jpeg"],
        ["/image/splash/2.jpg", "image/jpeg"],
        ["/image/splash/3.jpg", "image/jpeg"],
        ["/image/timeshop/game_timeshop.jpg", "image/jpeg"],
        ["/NGS/Live/list.bc", "application/octet-stream"],
        ["/v2/configurations/na_grclist_query", "application/json; charset=utf-8"],
        ["/Panda.aspx", "text/html; charset=utf-8", 200, { "Cache-Control": "private", "Content-Type": "text/html; charset=utf-8", "Set-Cookie": () => `ASP.NET_SessionId=${StaticContent.aspSessionId()}; path=/; HttpOnly; SameSite=Lax`, "Date": () => new Date().toUTCString() }],
        ["/Payment.aspx", "text/html; charset=us-ascii", 404, { "Server": "Microsoft-HTTPAPI/2.0", "Date": () => new Date().toUTCString(), "Connection": "close" }],
        ["/ShopList.aspx", "text/html; charset=utf-8", 200, { "Cache-Control": "private", "Content-Type": "text/html; charset=utf-8", "Set-Cookie": () => `ASP.NET_SessionId=${StaticContent.aspSessionId()}; path=/; HttpOnly; SameSite=Lax`, "Date": () => new Date().toUTCString() }],
        ["/gm/index.html", "text/html; charset=utf-8"],
        ["/gm/app.js", "text/javascript; charset=utf-8"],
        ["/gm/vendor/vue.global.prod.js", "text/javascript; charset=utf-8"],
        ["/gm/vendor/tailwind.browser.js", "text/javascript; charset=utf-8"],
    ]);

    /**
     * LocalizedText_taiwan.txt from cfg_localized_texts: UTF-16LE with BOM, one CRLF line "key" "text" per row in sort order
     * @param {CfgLocalizedTextsTable[]} rows
     * @returns {Buffer}
     */
    static localizedTextFile(rows) {
        const lines = rows.toSorted((a, b) => a.sort_order - b.sort_order).map(row => `"${row.text_key}" "${row.text_value}"\r\n`);
        return Buffer.concat([Buffer.from([0xFF, 0xFE]), Buffer.from(lines.join(""), "utf16le")]);
    }

   static aspSessionId() {
        const alphabet = "abcdefghijklmnopqrstuvwxyz0123456789";
        return Array.from({ length: 24 }, () => alphabet[randomInt(alphabet.length)]).join("");
    }
}
