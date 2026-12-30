# server

A Node.js LAN game server for the `zh-TW` game client build `261001`. It answers the client's HTTP / HTTPS,
NMCO, world, village and coordinator connections, the party userDS relay and (optionally) PvP, so clients on the LAN can
log in, walk the village, talk to NPCs, run expeditions, form parties, change equipment and queue for PvP.

Player data and game config live in a database in `.db\` (built from `sql\`): what
players change in game is written there and kept between starts; only the database reset rebuilds it
. The game data in `assets\__hfs\sqlite\heroes.db3.gz` is un-gzipped + SQL-patched
into the caller-named server-folder file (`.db3`) at every start (`db3.js`, never committed) and read
from memory, not copied into the database: a `cfg_` table only holds what db3 does not have.

```text
server\
  src\         server code (src\index.js = entry point; src\dev.js = optional: puts the passers-by into the village at start)
  src\public\image\  cash shop, loading and splash images (not part of the sources)
  sql\         schema.sql, cfg.sql (the cfg_ tables: game config not in db3), 001.sql (account 001: Lumielle and Lynn, every row with its
               id; the IT's account), dev_0_init_accounts.sql and dev_1_give_char_items.sql (the dev accounts 002 and 901..903: the
               accounts, then their chars' items, gear and looks), test.sql, run by the database reset
  .db\         the database (gitignored; kept between starts, rebuilt by the database reset)
  .log\        logs (gitignored)
  cert.pfx     HTTPS certificate + key, cert.pem = its public part (gitignored; made when the server is started)
  package.json "version" = the server version
```

Test accounts:

The second password is the last 6 digits of the sn.

| sn | Character |
|---|---|
| `000000001` | Lumielle (the GM account: GM mails come from this char) |
| `000000002` | Calia |
| `000000003` | Sanyaa0 |
| `000000004` | Neamhain0 |
| `000000901`..`000000903` | seeded chars; 901 and 903 stand in the village as passers-by until their account logs in |

New accounts start at `000001001`. Accounts 1..4 are made at the database reset, so they are newbies (green heart) for db3
`NewbieMarkActiveDuration` days after it; 901..903 keep the creation times of their chars, long past.

## Use

Start with the launcher (`launcher_x64.exe` at the tree root). Needs Node.js 24.22.1 or newer (the server reads db3 with the built-in `node:sqlite`) and the npm
packages: run `npm ci` in this folder once (the launcher's **Start Server** does it). All configuration is arguments, stated by the caller
(the launcher or you); nothing comes from `.env` or the environment. The language is required and picks the game text GM reads: at startup the built
`assets\__hfs\sqlite\heroes.db3` and `assets\__hfs\resource\localized_text\taiwan\heroes_text_taiwan.txt` (tw) are read
into memory; db3 rows follow the language's Feature columns and the text file is for GM.

- While the server runs, its database (`pglite.js`) answers PostgreSQL on `127.0.0.1:<port>` (user `postgres`, database `postgres`, no password),
  up to 20 connections, e.g. for DBeaver; an already served port is left alone (`DB_MAX_CONNECTIONS` is a constant in `pglite.js`).
- `http://<server ip>/cert.pem` serves the certificate for clients to trust.
- `http://<server ip>/villains/version` returns the server version.
- `http://<server ip>/sn/<sn>` returns the `heroes_x64.exe` launch arguments of an account.
- Database build: the launcher starts the database (`pglite.js`), then `node initDb.js <en|cn|tw> <connection string> <db3File>` seeds it when it is empty; the launcher's **Reset Database** deletes `.db\` first so it rebuilds. Seeding loads `sql\` schema, cfg and `001.sql` (account 001 whole, with its ids), moves every id sequence 10000 up, loads `dev_0_init_accounts.sql`, creates the dev chars (Calia, Daoeepe, 馬利修, 塵星語) as a char created in game is (CharHandler, then GmHandler's grants: level, vocation and skills, titles, mates, quests, furniture and emotions, settings, pets and the rest) at their own ids, gives them their items, gear and looks (`dev_1_give_char_items.sql`: each insert returns its id into a temp table the link rows read) and moves the sequences 100000 up; `sql\test.sql` runs last. The db3 the seed reads is built fresh at the start of initDb and of the server; the server does not start without the database.

Manual run (everything is an argument; a missing one is an error):
`node pglite.js 54320 .db` in one window (`node pglite.js <port> [<dataFolder>]` — no dataFolder = in-memory, nothing persists); `node initDb.js <language> postgres://postgres@127.0.0.1:54320/postgres .db3` once (seeds the empty database); `node src/index.js <language> <server ip> postgres://postgres@127.0.0.1:54320/postgres <game folder|""> .db3` in another (cert.pfx / cert.pem live in the server folder; empty game folder = no PvP; add the trailing `debug` argument for the DEBUG frame lane).

- Debug lane: with the trailing `debug` argument every world/village frame is logged as one structured line — `DEBUG frame <leg> <c2s|s2c> sn=<sn> seq=<per-socket number> ask=<the request it answers> tag=<tag> guid=<guid16> len=<body length>` — to `.log\<date>.log`; the `DEBUG`-prefixed lines are written only then (connect / disconnect / login / state changes / errors are always written).

## GM page

The GM page (`http://127.0.0.1/gm/index.html`) and its JSON API (`/api/gm/...`) answer only requests from 127.0.0.1; any
other source gets 403.

`POST /gm/js` runs the request body as the body of an async function in the server process, with `(importModule,
reloadAsync)` and the running Program at `globalThis.program`, and answers `{ result }`. It requires the explicit
confirmation header `X-GM-Confirm: EXECUTE`: without it (or with any other value) it answers 400 `BadRequestError` and
the body is neither run nor logged. The GM page itself does not call this endpoint.

## Name-plate marks (newbie / return)

The care mark byte, worked out at every send (`CareMark`, `CareMarkHandler`), never stored: bit 0 newbie (green heart) while
now - the account's `users.created_at` < db3 `NewbieMarkActiveDuration` days; bit 1 returning (yellow heart) while now -
`users.returned_at` < `ReturnUserMarkActiveDuration` days. A char pick (`UserService.pickCharAsync`) keeps
`users.last_login_at`; when the last one is `ReturnUserMarkInterval` days or more ago the return state begins
(`returned_at` = now); a first login is no return. `NewbieMark` / `ReturnUserMark` switch the bits on. Every value is the
boot language's FeatureMatrix column (tw: 1, 30; 1, 30, 30).

- It goes out in the CHARACTER record (`CharRecordTag`) after the `UNKNOWN_TEXT_200` string. Name plate: bit 0 -> the
  Newbie mark, else bit 1 -> the Return mark. The name-plate value packs three ranking places in bytes 0..2 (the crown,
  worked out by the client from its own ranking data) with the care bits as bits 24 / 25; the client never works the hearts
  out from dates.
- And in PARTY_MEMBER byte 0x4A (`PartyTag`): the ship list's player slots, the quick-quest party slots, the sailing map:
  bit 0 -> 1, else bit 1 -> 2.
- Own char: its own record's byte, pushed to its server with the console command `sendto_server_care_mark <ent> <byte>`
  (it writes the entity netvar `m_userCareMark`). Others: the low byte of their netvar, which only their own client sets;
  the game server resets it to 0 otherwise.
- Chat lines carry no mark; no chat code reads the care bits.

## Uninstall

Stop the server, then remove its certificate (Administrator PowerShell) and delete the `server` folder:

```powershell
Get-ChildItem Cert:\LocalMachine\My, Cert:\LocalMachine\Root |
    Where-Object { $_.FriendlyName -in "villains server", "villains LAN server certificate (tw 261001)" } | Remove-Item
```
