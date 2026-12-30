# 261215tw

A self-contained LAN server stack for the zh-TW Vindictus client, build 261215 (x64 game exes only). The game
install is `C:\vindictus_tw261215` or wherever the launcher is pointed.

## Folders

| folder | what it is |
|---|---|
| `launcher_x64.exe` | the GUI shell (built from `launcher/`, gitignored): starts the database and the server, opens the firewall rules, starts the game per account |
| `launcher/` | the launcher source (`Launcher.cs`, `build.bat`) and `cleanup_legacy_firewall_rules.bat` |
| `server/` | the game server (Node.js): `src/` code, `sql/` schema and seed, `.db/` the database; see `server\README.md` |
| `client/` | the `nexon_api` proxy dll patch for the game folder (redirects the game to the server PC, overlays `__hfs\` files); see `client\README.md` |
| `assets/` | what the launcher copies into the game folder: the proxy dlls and ini, `__hfs\` (db3 and shared overlays) and `__hfs_<lang>\` (per-language text and font) |
| `tools/` | `hfs_unpacker` (targeted extraction from the game's hfs archives, never a full-store decode) and `game-data-search` (text + db3 search at `http://localhost:8899/tw`); each has its own README |
| `.agents/skills/` | skills for this build (below) |

## Skills (`.agents/skills/`)

| skill | what it does |
|---|---|
| `make-test-char` | makes or rebuilds a test char of any class as a copy of an account's char, through the running server |
| `villains-mdl` | costume model work: find a costume, pull its models, decompile to Blender, build back to v45 .mdl, deploy to a game folder |
| `mdl-v48-to-v45` | converts a v48 .mdl (studiomdl output) to the v45 layout the client reads; compares two v45 .mdl files |
| `bsp-ent` | dumps a map's BSP entity lump to text, pulled for named maps into `.hfs\bsp\ent\` (targeted, never the whole store) |

Each skill's scripts also run directly from a shell; the command lines are in its `SKILL.md`.

## cleanup_legacy_firewall_rules.bat

`launcher\cleanup_legacy_firewall_rules.bat`, run once as Administrator: deletes the firewall rules older
launchers (tw 261001) left behind, the server TCP / party UDP / PvP UDP rules and the NGS leak-block client
rules, by name. Rules that are not there are reported as not found. The current launcher opens and closes its
own rules (`vds-launcher-server`, `vds-launcher-client-*`) by itself.
