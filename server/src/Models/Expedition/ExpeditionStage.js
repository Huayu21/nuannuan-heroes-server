// Stages of a session's expedition (session.expedition = { questKey, stage }); the quest flows change them.
export const EXPEDITION_STAGE = Object.freeze({
    JOINED: "joined",
    FIGHTING: "fighting",
    WON: "won",
    // a won battle of a party ship: its settlement is pushed by the world, the client's reload asks get the party reload answers
    PARTY_WON: "partyWon",
    REJOINING: "rejoining",
    ABANDONED: "abandoned",
    RETURNING: "returning",
});
