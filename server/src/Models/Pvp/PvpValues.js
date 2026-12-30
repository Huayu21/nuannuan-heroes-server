// what the Arena sends to srcds and the client as plain numbers
export class PvpValues {
    // PvpTeamID values
    static TEAM_ID = Object.freeze({ INVALID: -1, BLUE: 2, RED: 3 });
    // PvpCommand CommandInt values (= wire value)
    static COMMAND = Object.freeze({
        START_GAME: 0, ABORT_GAME: 1, END_GAME: 2, ALL_PLAYER_READY: 3, START_ROUND: 4, END_ROUND: 5,
        REGISTERED_PLAYER_QUEUE: 6, REGISTERED_PLAYER_GAME: 7, UNREGISTERED_PLAYER_QUEUE: 8, UNREGISTERED_PLAYER_GAME: 9,
        STATE_CHANGED: 10, ARENA_STARTING_PLAYER_INFO: 11, ARENA_END_GAME: 12,
    });
}
