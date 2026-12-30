# client

A replacement `nexon_api_x64.dll` for the game folder — the folder that contains `heroes_x64.exe` (the
261215tw install ships x64 game exes only) — that does two things:

- **Redirect**: every game hostname resolves to and connects to the server PC set in `nexon_api_proxy.ini`.
- **`__hfs` overlay**: a game file `X` is read from `__hfs\X` when that copy exists; everything else comes from
  the normal hfs archives.

Both work in the client (`heroes_x64.exe`) and in the dedicated server (`srcds_x64.exe`), so a PvP room reads
the same `__hfs` files as the client (the game data in `__hfs\sqlite\heroes.db3` included). In any other
process the dll does nothing. The 7 real exports are forwarded to the original dll
(`nexon_api_x64.original.dll`). Everything the dll does is logged to
`nexon_proxy_log\proxy.log` in the game folder; in the dedicated server that includes every file it takes from
`__hfs` (`hfs: OPEN DIVERT`) and its first 400 file opens.

```text
client\
  release\                 the files the patch puts into the game folder:
    nexon_api_x64.dll        this proxy, x64 build (replaces the game's dll)
    nexon_api_x64.original.dll  the game's original nexon_api_x64.dll
    nexon_api_proxy.ini      server address ([redirect] ip=)
    BlackCipher\             CrashReporter.dll, CrashReporter_64.dll — stock copies, byte-identical to
                               what the game's own updater deploys into BlackCipher\ (a restock no-op;
                               the root copies the exes bind are NEVER touched)
    __hfs\                   overlay files
      ___<lang>\             language files (en, cn, tw); a .gz is unpacked without .gz
      db3.js                 SQL applied to the game data (__hfs\sqlite\heroes.db3)
      install_custom_db3.bat re-applies db3.js in a game folder
      version                the patch version
  src\                     nexon_api_proxy.c, nexon_api_proxy.def,
                             ragdoll_l1.c, ragdoll_l1.h, build_release.cmd
  build\                   intermediate build files: .obj/.lib/.exp (gitignored)
```

Only `nexon_api_proxy.ini`, `db3.js`, `install_custom_db3.bat` and `version` are tracked; the rest of `release\`
(a prebuilt `nexon_api_x64.dll` too) is produced locally.

## ragdoll_l1 (x64)

`ragdoll_l1.c` is a vphysics ragdoll joint fix compiled into the x64 proxy: it waits for `bin_x64\vphysics.dll`,
verifies the module byte-exactly against its pinned anchors (RTTI walk: `CPhysicsEnvironment` vtable, the
thunk at rva `0x243C0`, the builder and ctor targets), and on a match repoints the
CreateRagdollConstraint vtable slot (`+0x60`) at a hook that remaps the 180-byte ragdoll params. Any mismatch →
log `verification FAILED - REFUSED` and stay idle. One knob in `nexon_api_proxy.ini`:

```ini
[ragdoll]
ragdoll=1        ; anything else (missing key included) stays idle
```

## Custom heroes.db3

`release\__hfs\db3.js` holds SQL applied to a fresh copy of the game data when the patch is installed; edit the SQL in
`db.exec(...)` and install the patch again. In a game folder, `__hfs\install_custom_db3.bat` re-applies that folder's
copy of `db3.js` (Node.js 24.22.1 or newer on `PATH`).

## Build

Needs Visual Studio with the C++ toolchain (the script finds it; set `PROXY_VSDIR` to pick one):

```powershell
cmd /c src\build_release.cmd   # x64 -> build\nexon_api_x64.dll
```

## 261215 port notes

Verified against the 261215tw install (sha256 = binary identity):

- The vendor `nexon_api_x64.dll` (225,352 B `456233bf…`) and `nexon_api.dll` (189,512 B `ecb90cc9…`) are
  byte-identical to the 261117-era vendor dlls; their export tables are exactly the 7 forwarded names, same
  order and aliases — both `.def` files port unchanged.
- `heroes_x64.exe` (4,191,216 B `39d31d96…`) still statically imports `nexon_api_x64.dll!nxapi_init`
  (IAT rva `0x21E628`, same slot as 261117) and carries the `bin_x64\launcher.dll` load literal; the exe-IAT
  overlay chain arms exactly as before. `engine.dll` still carries the single `nxapi_shutdown` import, so the
  dedicated-server load path is unchanged.
- `bin_x64\FileSystem_Stdio.dll` (4,675,064 B `8549d559…`) is byte-identical to the KR 261118 generation:
  single export `CreateInterface`, `VFileSystem017` present. The VFileSystem017 Open/Read slot numbers
  (71/72) carry over from the 261117-proven values; the first in-game run proves them via the proxy.log
  vtable line (`Open slot patched` + working `OPEN DIVERT` traces — a `FAILED` is a stop, never a slot guess).
- `bin_x64\vphysics.dll` is a new file (759,800 B `e0364cc8…`, PE timestamp 2026-10-21), but every ragdoll_l1
  anchor re-derives identical on the new bytes (same RVAs, same thunk bytes, same PhysX 4.1.2) —
  `RagdollVerifyModule` passes unmodified.
- The 261215 install ships x64 game exes only (`heroes_x64.exe`, `srcds_x64.exe`; no `heroes.exe` /
  `srcds.exe`), so the x86 lane is not ported — the x86 sources and their verified 261117 x86 anchors
  remain in the 261117tw tree.
