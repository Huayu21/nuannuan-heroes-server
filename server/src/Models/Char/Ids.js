// Character id wire forms. Roster / village id form = the u64 id as hex without its leading 08 byte
//.
// a u64 as a number when exact, else its decimal text
export function wireU64(value) {
    const big = BigInt(value);
    return big <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(big) : big.toString();
}

// the table id of the topic form, the 14 hex digits after the leading 08 byte
export function tableCharId(charId) {
    return BigInt(`0x08${charId}`);
}

export function characterIdHex(characterId) {
    const hex = BigInt(characterId).toString(16).toUpperCase().padStart(16, "0");
    if (!hex.startsWith("08")) throw new Error(`characterId ${characterId}: id form needs a leading 08 byte`);
    return hex.slice(2);
}
