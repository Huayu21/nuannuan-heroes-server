import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";

/**
 * whether a row's Feature is on for a language: empty = on; a || b = either side; a && b = both; !a = not a; a FeatureMatrix
 * feature by its language cell, any other feature by its _-parts (one of the marks = on); each term trimmed of spaces
 * @param {{ feature: string, is_on: boolean }[]} features the FeatureMatrix rows of the language @param {string[]} marks
 * @returns {(feature: string | null) => boolean}
 */
export function languageRowRule(features, marks) {
    const isOnByFeature = new Map(features.map(row => [row.feature, row.is_on]));
    const isFeatureOn = feature => isOnByFeature.get(feature) ?? feature.toLowerCase().split("_").some(part => marks.includes(part));
    const isOn = term => (term.startsWith("!") ? !isFeatureOn(term.slice(1)) : isFeatureOn(term));
    return feature => !feature || String(feature).split("||").map(term => term.trim()).some(term => !term || term.split("&&").map(part => part.trim()).every(isOn));
}

/**
 * P2-02: bytesOrPath is the built db3 Buffer, or the path of the db3 cache file (the server passes the file: every open reads
 * it, so the 107MB buffer is never kept in memory); a Buffer is kept as before and read on each open
 * @param {Buffer | string} bytesOrPath @param {{ column: string, marks: string[] }} languageFeatures
 */
export function createDb3Reader(bytesOrPath, { column, marks }) {
    let db = null;
    let features;
    const file = typeof bytesOrPath === "string" ? bytesOrPath : null;
    const bytes = file === null ? bytesOrPath : null;

    function database() {
        if (db === null) {
            const connection = new DatabaseSync(":memory:");
            connection.deserialize(file !== null ? fs.readFileSync(file) : bytes);
            db = connection;
        }
        return db;
    }

    function selectFeatures() {
        if (features !== undefined) return features;
        const sql = `
SELECT
    Feature AS feature,
    "${column}" AS language_value
FROM FeatureMatrix;
`;
        features = database().prepare(sql).all()
            .map(row => ({ feature: row.feature, is_on: row.language_value !== null && row.language_value !== "", value: row.language_value ?? null }));
        return features;
    }

    function isLanguageRow() {
        return languageRowRule(selectFeatures(), marks);
    }

    function languageRows(sql) {
        const matchesLanguage = isLanguageRow();
        return database().prepare(sql).all().filter(row => matchesLanguage(row.feature));
    }

    function firstLanguageRows(sql, keyOf) {
        const rowByKey = new Map();
        for (const row of languageRows(sql)) {
            const key = keyOf(row);
            if (!rowByKey.has(key)) rowByKey.set(key, row);
        }
        return [...rowByKey.values()];
    }

    function close() {
        db?.close();
        db = null;
    }

    return { database, selectFeatures, isLanguageRow, languageRows, firstLanguageRows, close };
}
