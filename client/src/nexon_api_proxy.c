/* nexon_api_proxy.c - nexon_api_x64.dll replacement with two functions:
 *
 *   1. __hfs overlay (always on): any file X the game opens is read from
 *      <game>\__hfs\X instead whenever that copy exists; files without an
 *      overlay copy fall through to the real hfs content untouched.
 *      Chain: exe LoadLibraryA/W IAT -> launcher KERNEL32!GetProcAddress
 *      IAT -> filesystem_stdio CreateInterface("VFileSystem017") ->
 *      vtable slot patch (Open = 71, Read = 72). In srcds_x64.exe the dll
 *      loads after the file system exists, so it calls CreateInterface
 *      itself and patches the same two slots.
 *
 *   2. hostname redirect (arms when nexon_api_proxy.ini [redirect] ip/host
 *      is set): every game hostname resolves to and connects to that
 *      target - the hosts-file behavior, in-process. Surfaces: ws2_32
 *      resolvers, connect/WSAConnect (AF_INET rewritten, AF_INET6 becomes
 *      a plain v4 sockaddr), dnsapi DnsQuery_A/W/Ex, an EAT patch of
 *      ws2_32/dnsapi exports (covers GetProcAddress-cached callers), and a
 *      BlackCall*-only AF_INET6 -> AF_INET socket family conversion.
 *      IP literals, 127.*, localhost and the target itself pass through.
 *
 * The 7 real exports are forwarded to nexon_api_x64.original.dll through
 * absolute-jump thunks; a ret0 stub is the fallback for an export the
 * original lacks. Outside heroes_x64.exe and srcds_x64.exe this dll is
 * fully idle.
 * Config: nexon_api_proxy.ini next to the dll ([redirect] ip or host,
 * [hosts] log list, [debug] isDebug - required, strictly 0 or 1,
 * anything else reads 0). Log: nexon_proxy_log\proxy.log next to it,
 * only when isDebug=1. Key failures (ini, overlay, ragdoll, origin)
 * also go to nexon_proxy_log\diagnostics.log, one readable line per
 * event per process, even when isDebug=0 (OutputDebugString fallback
 * when the log directory is not writable).
 * Build: src\build_release.cmd.
 */

#define _CRT_SECURE_NO_WARNINGS
#define WIN32_LEAN_AND_MEAN
#define _WINSOCK_DEPRECATED_NO_WARNINGS  /* inet_addr on dotted-quad config */
#include <winsock2.h>  /* before windows.h: socket types */
#include <windows.h>
#pragma warning(push)
#pragma warning(disable : 4201)  /* SDK 10.0.26100 windnsdef.h: nameless struct/union */
#include <windns.h>    /* DnsQuery_A/W/Ex types: the OS-resolver layer that
                          the hosts file actually gates */
#pragma warning(pop)
#include <ws2tcpip.h>  /* ADDRINFOEX*, getnameinfo types, NI_NUMERICHOST */
#include <wchar.h>     /* wcschr */
#include <tlhelp32.h>  /* module snapshot for the arm sweep */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#include "ragdoll_l1.h"   /* ragdoll joint fix (x64): arms via [ragdoll] ragdoll=1 */

#define ORIGIN_DLL_NAME "nexon_api_x64.original.dll"
#define INI_FILE_NAME   "nexon_api_proxy.ini"
#define LOG_DIR_NAME    "nexon_proxy_log"
#define LOG_FILE_NAME   "proxy.log"
#define DIAG_FILE_NAME  "diagnostics.log"
#define MAX_EXPORTS     7
#define SWEEP_MS        100

/* Overlay root, relative to the game cwd: <game>\__hfs\. The snapshot
 * gate in Hook_Open diverts every file that exists under it (the tree is
 * walked once at attach); with no __hfs\ tree this layer is dormant.
 * Build-time override, e.g.
 *   cl ... /DHFS_REWRITE_PREFIX="\"__hfs\\\\\"" */
#ifndef HFS_REWRITE_PREFIX
#define HFS_REWRITE_PREFIX "__hfs\\"
#endif

/* Path length of the Hook_Open buffer the snapshot keys must match;
 * the scratch adds room for one separator while walking the tree. */
#define OVERLAY_KEY_MAX     1024
#define OVERLAY_SCRATCH_MAX (OVERLAY_KEY_MAX + 16)

/* VFileSystem017 vtable: 116 slots; slot 71 = Open (byte 0x238),
 * slot 72 = Read (byte 0x240). */
#define STEER_SLOT_OPEN   71
#define STEER_SLOT_READ   72
#define FSS_VTABLE_SLOTS  116


/* ------------------------------------------------------------------ */
/* forward declarations (hfs overlay chain)                             */
/* ------------------------------------------------------------------ */

static void InstallVtableHooks(void);
static HMODULE WINAPI Hook_LoadLibraryA(LPCSTR lpFileName);
static HMODULE WINAPI Hook_LoadLibraryW(LPCWSTR lpFileName);
static FARPROC WINAPI Hook_LauncherGetProcAddress(HMODULE hModule, LPCSTR lpProcName);
static void* Hook_FsCreateInterface(const char* pName, int* pReturnCode);

/* ------------------------------------------------------------------ */
/* forwarder thunks: FF 25 00 00 00 00 | 8-byte absolute target        */
/* ------------------------------------------------------------------ */

#pragma section(".xpfn", read, execute)

#define DEFINE_THUNK(name)                                                  \
    __declspec(allocate(".xpfn")) unsigned char gThunk_##name[16] = {       \
        0xFF, 0x25, 0x00, 0x00, 0x00, 0x00,                                 \
        0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 }

DEFINE_THUNK(nxapi_get_client_token);
DEFINE_THUNK(nxapi_get_product_id);
DEFINE_THUNK(nxapi_get_product_ticket);
DEFINE_THUNK(nxapi_init);
DEFINE_THUNK(nxapi_shutdown);
DEFINE_THUNK(nxcapi_get_product_ticket);
DEFINE_THUNK(nxcapi_init);

static const char* g_ExportNames[MAX_EXPORTS] = {
    "nxapi_get_client_token",
    "nxapi_get_product_id",
    "nxapi_get_product_ticket",
    "nxapi_init",
    "nxapi_shutdown",
    "nxcapi_get_product_ticket",
    "nxcapi_init"
};

static unsigned char* g_ThunkAddrs[MAX_EXPORTS] = {
    gThunk_nxapi_get_client_token,
    gThunk_nxapi_get_product_id,
    gThunk_nxapi_get_product_ticket,
    gThunk_nxapi_init,
    gThunk_nxapi_shutdown,
    gThunk_nxcapi_get_product_ticket,
    gThunk_nxcapi_init
};

/* ------------------------------------------------------------------ */
/* state                                                                */
/* ------------------------------------------------------------------ */

static HMODULE g_hOrigin    = NULL;  /* nexon_api_x64.original.dll */
static char    g_IniPath[MAX_PATH];
static char    g_LogPath[MAX_PATH];
static char    g_DiagPath[MAX_PATH]; /* nexon_proxy_log\diagnostics.log */

/* debug lane: [debug] isDebug is required, strictly 0 or 1 - anything
 * else (key missing included) reads 0 and proxy.log stays off */
static int     g_debugLog = 0;

/* diagnostics lane: key failures, one line per event per process, written
 * even when isDebug=0; g_diagKeys holds the events already written */
#define DIAG_MAX_KEYS 32
static char*   g_diagKeys[DIAG_MAX_KEYS];
static int     g_diagKeyCount = 0;

/* hfs overlay */
static CRITICAL_SECTION g_cs;
static void**           g_vftbl = NULL;        /* VFileSystem017 vtable */

static UINT64*  g_pExeLlA_Iat = NULL;  static UINT64 g_origLlA = 0;
static UINT64*  g_pExeLlW_Iat = NULL;  static UINT64 g_origLlW = 0;
static UINT64*  g_pLdrGpa_Iat = NULL;  static UINT64 g_origLdrGpa = 0;
static UINT64   g_fsCreateInterface = 0;

static UINT64   g_origOpen = 0, g_origRead = 0;

/* srcds_x64.exe only: log every __hfs divert and the first opens, so a
 * log shows what the dedicated server reads from the overlay. */
static int  g_srvTrace = 0;
static LONG g_srvTraceCount = 0;

/* __hfs existence snapshot: the overlay tree walked once at attach,
 * before any Open hook can fire (the vtable patch comes later), so the
 * per-open gate is one binary search instead of a disk query for every
 * file the game opens. Read-only afterwards - files deployed into
 * __hfs\ after this point are not seen (deploy first, then start). */
static char** g_overlayNames = NULL;  /* sorted, MakePathKey-folded */
static int    g_overlayCount = 0;

/* redirect */
static char    g_netTarget[256];  /* raw [redirect] ip/host value */
static char    g_netIpA[32];
static wchar_t g_netIpW[32];

/* ------------------------------------------------------------------ */
/* logging                                                              */
/* ------------------------------------------------------------------ */

static void LogLineV(const char* fmt, va_list ap)
{
    SYSTEMTIME  st;
    FILE*       f;

    if (!g_debugLog) return;
    if (g_LogPath[0] == '\0') return;
    f = fopen(g_LogPath, "a");
    if (f == NULL) return;
    GetLocalTime(&st);
    fprintf(f, "%04u-%02u-%02u %02u:%02u:%02u.%03u ",
            st.wYear, st.wMonth, st.wDay, st.wHour, st.wMinute,
            st.wSecond, st.wMilliseconds);
    vfprintf(f, fmt, ap);
    fputc('\n', f);
    fclose(f);
}

static void LogLine(const char* fmt, ...)
{
    va_list ap;

    va_start(ap, fmt);
    LogLineV(fmt, ap);
    va_end(ap);
}

/* Diagnostics lane: key failures go to nexon_proxy_log\diagnostics.log as
 * one readable line, even when isDebug=0. The same event (name + detail)
 * is written at most once per process. When the file cannot be opened
 * (log directory not writable) the line goes to OutputDebugStringA
 * instead; nothing here may affect the game. */
static void DiagEvent(const char* event, const char* fmt, ...)
{
    char        detail[768];
    char        key[896];
    char        line[1024];
    SYSTEMTIME  st;
    FILE*       f;
    va_list     ap;
    int         i;

    va_start(ap, fmt);
    _vsnprintf(detail, sizeof(detail), fmt, ap);
    va_end(ap);
    detail[sizeof(detail) - 1] = '\0';

    _snprintf(key, sizeof(key), "%s: %s", event, detail);
    key[sizeof(key) - 1] = '\0';

    for (i = 0; i < g_diagKeyCount; ++i) {
        if (strcmp(g_diagKeys[i], key) == 0) return;   /* already written */
    }
    if (g_diagKeyCount < DIAG_MAX_KEYS) {
        size_t n = strlen(key) + 1;
        char*  copy = (char*)malloc(n);
        if (copy != NULL) {
            memcpy(copy, key, n);
            g_diagKeys[g_diagKeyCount++] = copy;
        }
    }

    GetLocalTime(&st);
    _snprintf(line, sizeof(line),
              "%04u-%02u-%02u %02u:%02u:%02u.%03u [pid %lu] %s\r\n",
              st.wYear, st.wMonth, st.wDay, st.wHour, st.wMinute,
              st.wSecond, st.wMilliseconds,
              (unsigned long)GetCurrentProcessId(), key);
    line[sizeof(line) - 1] = '\0';

    if (g_DiagPath[0] != '\0') {
        f = fopen(g_DiagPath, "a");
        if (f != NULL) {
            fputs(line, f);
            fclose(f);
            return;
        }
    }
    OutputDebugStringA(line);
}

/* ragdoll_l1 reports through the log callback: keep the debug lane and
 * mirror its REFUSED failures into the diagnostics lane (P1-21). */
static void RagdollLog(const char* fmt, ...)
{
    char    msg[512];
    va_list ap;

    va_start(ap, fmt);
    _vsnprintf(msg, sizeof(msg), fmt, ap);
    va_end(ap);
    msg[sizeof(msg) - 1] = '\0';
    if (strstr(msg, "REFUSED") != NULL) DiagEvent("ragdoll", "%s", msg);

    va_start(ap, fmt);
    LogLineV(fmt, ap);
    va_end(ap);
}

/* P1-21: INI missing / invalid values, checked once per process in the
 * supported processes only (the dll stays idle elsewhere). Read-only -
 * the proxy's own INI handling is unchanged. */
static void DiagCheckIni(void)
{
    char val[64];

    if (GetFileAttributesA(g_IniPath) == INVALID_FILE_ATTRIBUTES) {
        DiagEvent("ini", "file missing: %s - defaults in use "
                  "(isDebug=0, redirect idle, ragdoll idle)", g_IniPath);
        return;
    }
    GetPrivateProfileStringA("debug", "isDebug", "", val,
                             (DWORD)sizeof(val), g_IniPath);
    if (val[0] == '\0')
        DiagEvent("ini", "[debug] isDebug missing - treated as 0 "
                  "(proxy.log off)");
    else if (strcmp(val, "0") != 0 && strcmp(val, "1") != 0)
        DiagEvent("ini", "[debug] isDebug invalid value \"%s\" "
                  "(expected 0 or 1) - treated as 0", val);
    GetPrivateProfileStringA("ragdoll", "ragdoll", "", val,
                             (DWORD)sizeof(val), g_IniPath);
    if (val[0] != '\0' && strcmp(val, "0") != 0 && strcmp(val, "1") != 0)
        DiagEvent("ini", "[ragdoll] ragdoll invalid value \"%s\" "
                  "(expected 0 or 1) - ragdoll idle", val);
    GetPrivateProfileStringA("redirect", "ip", "", val,
                             (DWORD)sizeof(val), g_IniPath);
    if (val[0] != '\0' && inet_addr(val) == INADDR_NONE)
        DiagEvent("ini", "[redirect] ip \"%s\" is not a valid IPv4 "
                  "address - used as host name", val);
}

/* ------------------------------------------------------------------ */
/* small utils                                                          */
/* ------------------------------------------------------------------ */

static void ToLowerA(char* s)
{
    for (; *s != '\0'; ++s) {
        if (*s >= 'A' && *s <= 'Z') *s = (char)(*s - 'A' + 'a');
    }
}

static int ProcBaseNameIs(const char* want)
{
    char  path[MAX_PATH];
    char* base;
    DWORD n = GetModuleFileNameA(NULL, path, (DWORD)sizeof(path));
    if (n == 0 || n >= sizeof(path)) return 0;
    base = path + n;
    while (base > path && *(base - 1) != '\\' && *(base - 1) != '/') --base;
    /* exact basename match */
    return _stricmp(base, want) == 0;
}

static int IsHeroesProcess(void)    { return ProcBaseNameIs("heroes_x64.exe"); }
static int IsDedicatedServer(void)  { return ProcBaseNameIs("srcds_x64.exe"); }
static int IsSupportedProcess(void) { return IsHeroesProcess() || IsDedicatedServer(); }

static int ReadMem64(const void* slot, UINT64* out)
{
    MEMORY_BASIC_INFORMATION mbi;
    if (!VirtualQuery(slot, &mbi, sizeof(mbi))) return 0;
    if (mbi.State != MEM_COMMIT) return 0;
    *out = *(const UINT64*)slot;
    return 1;
}

static int WriteMem64(void* addr, UINT64 value)
{
    DWORD old = 0;
    if (!VirtualProtect(addr, sizeof(UINT64), PAGE_READWRITE, &old)) return 0;
    *(UINT64*)addr = value;
    VirtualProtect(addr, sizeof(UINT64), old, &old);
    return 1;
}

/* patch our own export thunk: absolute 8-byte target (never E9 rel32) */
static int PatchThunk(unsigned char* thunk, UINT64 target)
{
    DWORD old = 0;
    if (!VirtualProtect(thunk, 16, PAGE_EXECUTE_READWRITE, &old)) return 0;
    *(UINT64*)(thunk + 6) = target;
    VirtualProtect(thunk, 16, old, &old);
    return 1;
}

/* fallback: xor eax,eax ; ret ; int3 pad - used only if origin lacks an export */
static void PatchThunkRet0(unsigned char* thunk)
{
    static const unsigned char stub[16] = {
        0x48, 0x31, 0xC0, 0xC3,
        0xCC, 0xCC, 0xCC, 0xCC, 0xCC, 0xCC, 0xCC, 0xCC, 0xCC, 0xCC, 0xCC, 0xCC
    };
    DWORD old = 0;
    if (!VirtualProtect(thunk, 16, PAGE_EXECUTE_READWRITE, &old)) return;
    memcpy(thunk, stub, 16);
    VirtualProtect(thunk, 16, old, &old);
}

/* ------------------------------------------------------------------ */
/* redirect: name policy - what a hosts entry would have matched        */
/* ------------------------------------------------------------------ */

static int NetHostShouldRedirectA(const char* name)
{
    if (name == NULL || name[0] == '\0' || g_netIpA[0] == '\0') return 0;
    if (inet_addr(name) != INADDR_NONE) return 0;        /* v4 literal */
    if (strchr(name, ':') != NULL) return 0;             /* v6 literal */
    if (_strnicmp(name, "127.", 4) == 0) return 0;
    if (_stricmp(name, "localhost") == 0) return 0;      /* local NM IPC */
    if (_stricmp(name, g_netIpA) == 0) return 0;
    return 1;
}

static int NetHostShouldRedirectW(const wchar_t* name)
{
    char ansi[256];
    if (name == NULL || name[0] == L'\0' || g_netIpA[0] == '\0') return 0;
    if (wcschr(name, L':') != NULL) return 0;            /* v6 literal */
    if (WideCharToMultiByte(CP_ACP, 0, name, -1, ansi,
                            (int)sizeof(ansi), NULL, NULL) <= 0) return 0;
    ansi[sizeof(ansi) - 1] = '\0';
    return NetHostShouldRedirectA(ansi);
}

static void LogWideHost(const wchar_t* name)
{
    char ansi[80];
    ansi[0] = '\0';
    WideCharToMultiByte(CP_ACP, 0, name, -1, ansi, (int)sizeof(ansi), NULL, NULL);
    ansi[sizeof(ansi) - 1] = '\0';
    LogLine("dns: %s -> %s", ansi, g_netIpA);
}

/* ------------------------------------------------------------------ */
/* redirect surface 1: resolver hooks (ws2_32)                          */
/* ------------------------------------------------------------------ */

typedef int (WSAAPI* Fn_getaddrinfo_x)(PCSTR, PCSTR, const ADDRINFOA*, PADDRINFOA*);
typedef int (WSAAPI* Fn_GetAddrInfoW_x)(PCWSTR, PCWSTR, const ADDRINFOW*, PADDRINFOW*);
typedef struct hostent* (WSAAPI* Fn_gethostbyname_x)(const char*);
typedef struct hostent* (WSAAPI* Fn_gethostbyaddr_x)(const char*, int, int);
typedef HANDLE (WSAAPI* Fn_WSAAsyncGetHostByName_x)(HWND, unsigned int, const char*, char*, int);
typedef INT (WSAAPI* Fn_getnameinfo_x)(const SOCKADDR*, socklen_t, PCHAR, DWORD, PCHAR, DWORD, int);
typedef INT (WSAAPI* Fn_GetNameInfoW_x)(const SOCKADDR*, socklen_t, PWCHAR, DWORD, PWCHAR, DWORD, int);
typedef INT (WSAAPI* Fn_GetAddrInfoExW_x)(PCWSTR, PCWSTR, DWORD, LPGUID, const ADDRINFOEXW*,
                                          PADDRINFOEXW*, TIMEVAL*, LPOVERLAPPED,
                                          LPLOOKUPSERVICE_COMPLETION_ROUTINE, LPHANDLE);
typedef INT (WSAAPI* Fn_GetAddrInfoExA_x)(PCSTR, PCSTR, DWORD, LPGUID, const ADDRINFOEXA*,
                                          PADDRINFOEXA*, TIMEVAL*, LPOVERLAPPED,
                                          LPLOOKUPSERVICE_COMPLETION_ROUTINE, LPHANDLE);
typedef INT (WSAAPI* Fn_GetAddrInfoExOverlappedResult_x)(LPOVERLAPPED);

static UINT64 g_origGetAddrInfo     = 0;  /* ws2_32!getaddrinfo (ANSI)  */
static UINT64 g_origGetAddrInfoW_   = 0;  /* ws2_32!GetAddrInfoW        */
static UINT64 g_origGethostbyname   = 0;
static UINT64 g_origGethostbyaddr   = 0;
static UINT64 g_origWSAAsyncGhbn    = 0;
static UINT64 g_origgetnameinfo     = 0;
static UINT64 g_origGetNameInfoW_   = 0;
static UINT64 g_origGetAddrInfoExW_ = 0;
static UINT64 g_origGetAddrInfoExA_ = 0;
static UINT64 g_origGaiExOvlResult  = 0;

static int WSAAPI Hook_getaddrinfo_x(PCSTR pNodeName, PCSTR pServiceName,
                                     const ADDRINFOA* pHints, PADDRINFOA* ppResult)
{
    Fn_getaddrinfo_x orig = (Fn_getaddrinfo_x)(uintptr_t)g_origGetAddrInfo;
    if (NetHostShouldRedirectA(pNodeName)) {
        ADDRINFOA v4hints;
        LogLine("dns: %s -> %s", pNodeName, g_netIpA);
        /* an AF_INET6 hint on a v4 literal yields a v4-MAPPED v6 answer,
         * which fails on the caller's V6ONLY socket; force the answer
         * family to plain IPv4 */
        if (pHints != NULL && pHints->ai_family == AF_INET6) {
            v4hints = *pHints;
            v4hints.ai_family = AF_INET;
            pHints = &v4hints;
        }
        return orig(g_netIpA, pServiceName, pHints, ppResult);
    }
    return orig(pNodeName, pServiceName, pHints, ppResult);
}

static int WSAAPI Hook_GetAddrInfoW_x(PCWSTR pNodeName, PCWSTR pServiceName,
                                      const ADDRINFOW* pHints, PADDRINFOW* ppResult)
{
    Fn_GetAddrInfoW_x orig = (Fn_GetAddrInfoW_x)(uintptr_t)g_origGetAddrInfoW_;
    if (NetHostShouldRedirectW(pNodeName)) {
        ADDRINFOW v4hints;
        LogWideHost(pNodeName);
        if (pHints != NULL && pHints->ai_family == AF_INET6) {
            v4hints = *pHints;
            v4hints.ai_family = AF_INET;
            pHints = &v4hints;
        }
        return orig(g_netIpW, pServiceName, pHints, ppResult);
    }
    return orig(pNodeName, pServiceName, pHints, ppResult);
}

static INT WSAAPI Hook_GetAddrInfoExW_x(PCWSTR pName, PCWSTR pServiceName,
                                        DWORD dwNameSpace, LPGUID lpNspId,
                                        const ADDRINFOEXW* pHints, PADDRINFOEXW* ppResult,
                                        TIMEVAL* timeout, LPOVERLAPPED lpOverlapped,
                                        LPLOOKUPSERVICE_COMPLETION_ROUTINE lpCompletionRoutine,
                                        LPHANDLE lpNameHandle)
{
    Fn_GetAddrInfoExW_x orig = (Fn_GetAddrInfoExW_x)(uintptr_t)g_origGetAddrInfoExW_;
    if (NetHostShouldRedirectW(pName)) {
        ADDRINFOEXW v4hints;
        LogWideHost(pName);
        if (pHints != NULL && pHints->ai_family == AF_INET6) {
            v4hints = *pHints;
            v4hints.ai_family = AF_INET;
            pHints = &v4hints;
        }
        return orig(g_netIpW, pServiceName, dwNameSpace, lpNspId, pHints, ppResult,
                    timeout, lpOverlapped, lpCompletionRoutine, lpNameHandle);
    }
    return orig(pName, pServiceName, dwNameSpace, lpNspId, pHints, ppResult,
                timeout, lpOverlapped, lpCompletionRoutine, lpNameHandle);
}

static INT WSAAPI Hook_GetAddrInfoExA_x(PCSTR pName, PCSTR pServiceName,
                                        DWORD dwNameSpace, LPGUID lpNspId,
                                        const ADDRINFOEXA* pHints, PADDRINFOEXA* ppResult,
                                        TIMEVAL* timeout, LPOVERLAPPED lpOverlapped,
                                        LPLOOKUPSERVICE_COMPLETION_ROUTINE lpCompletionRoutine,
                                        LPHANDLE lpNameHandle)
{
    Fn_GetAddrInfoExA_x orig = (Fn_GetAddrInfoExA_x)(uintptr_t)g_origGetAddrInfoExA_;
    if (NetHostShouldRedirectA(pName)) {
        ADDRINFOEXA v4hints;
        LogLine("dns: %s -> %s", pName, g_netIpA);
        if (pHints != NULL && pHints->ai_family == AF_INET6) {
            v4hints = *pHints;
            v4hints.ai_family = AF_INET;
            pHints = &v4hints;
        }
        return orig(g_netIpA, pServiceName, dwNameSpace, lpNspId, pHints, ppResult,
                    timeout, lpOverlapped, lpCompletionRoutine, lpNameHandle);
    }
    return orig(pName, pServiceName, dwNameSpace, lpNspId, pHints, ppResult,
                timeout, lpOverlapped, lpCompletionRoutine, lpNameHandle);
}

static struct hostent* WSAAPI Hook_gethostbyname_x(const char* name)
{
    Fn_gethostbyname_x orig = (Fn_gethostbyname_x)(uintptr_t)g_origGethostbyname;
    if (NetHostShouldRedirectA(name)) {
        LogLine("dns: %s -> %s", name, g_netIpA);
        return orig(g_netIpA);
    }
    return orig(name);
}

static HANDLE WSAAPI Hook_WSAAsyncGetHostByName_x(HWND hWnd, unsigned int wMsgId,
                                                  const char* name, char* buf, int buflen)
{
    Fn_WSAAsyncGetHostByName_x orig =
        (Fn_WSAAsyncGetHostByName_x)(uintptr_t)g_origWSAAsyncGhbn;
    if (NetHostShouldRedirectA(name)) {
        LogLine("dns: async %s -> %s", name, g_netIpA);
        return orig(hWnd, wMsgId, g_netIpA, buf, buflen);
    }
    return orig(hWnd, wMsgId, name, buf, buflen);
}

/* fabricated answer: any reverse lookup (in-addr.arpa) stays on-machine */
static struct hostent g_gbaEnt;
static char           g_gbaName[9] = "redirect";
static char*          g_gbaAliasNull = NULL;
static char*          g_gbaList[2];
static unsigned long  g_gbaAddr;

static struct hostent* WSAAPI Hook_gethostbyaddr_x(const char* addr, int len, int type)
{
    Fn_gethostbyaddr_x orig = (Fn_gethostbyaddr_x)(uintptr_t)g_origGethostbyaddr;
    if (addr != NULL && len == 4 && type == AF_INET) {
        memcpy(&g_gbaAddr, addr, 4);
        g_gbaList[0] = (char*)&g_gbaAddr;
        g_gbaList[1] = NULL;
        g_gbaEnt.h_name      = g_gbaName;
        g_gbaEnt.h_aliases   = &g_gbaAliasNull;
        g_gbaEnt.h_addrtype  = AF_INET;
        g_gbaEnt.h_length    = 4;
        g_gbaEnt.h_addr_list = g_gbaList;
        LogLine("dns: gethostbyaddr %u.%u.%u.%u -> local answer",
                addr[0] & 255, addr[1] & 255, addr[2] & 255, addr[3] & 255);
        return &g_gbaEnt;
    }
    return orig(addr, len, type);
}

static INT WSAAPI Hook_getnameinfo_x(const SOCKADDR* sa, socklen_t salen,
                                     PCHAR host, DWORD hostlen,
                                     PCHAR serv, DWORD servlen, int flags)
{
    Fn_getnameinfo_x orig = (Fn_getnameinfo_x)(uintptr_t)g_origgetnameinfo;
    /* numeric-only: name/service lookup would leak real DNS off-machine */
    return orig(sa, salen, host, hostlen, serv, servlen,
                flags | NI_NUMERICHOST | NI_NUMERICSERV);
}

static INT WSAAPI Hook_GetNameInfoW_x(const SOCKADDR* sa, socklen_t salen,
                                      PWCHAR host, DWORD hostlen,
                                      PWCHAR serv, DWORD servlen, int flags)
{
    Fn_GetNameInfoW_x orig = (Fn_GetNameInfoW_x)(uintptr_t)g_origGetNameInfoW_;
    return orig(sa, salen, host, hostlen, serv, servlen,
                flags | NI_NUMERICHOST | NI_NUMERICSERV);
}

/* completion-result retriever: has no name argument and cannot redirect
 * anything; forwarded so Ex completions keep working */
static INT WSAAPI Hook_GetAddrInfoExOverlappedResult_x(LPOVERLAPPED lpOverlapped)
{
    Fn_GetAddrInfoExOverlappedResult_x orig =
        (Fn_GetAddrInfoExOverlappedResult_x)(uintptr_t)g_origGaiExOvlResult;
    return orig(lpOverlapped);
}

/* ------------------------------------------------------------------ */
/* redirect surface 2: dnsapi hooks - the OS-resolver layer the hosts   */
/* file gates                                                           */
/* ------------------------------------------------------------------ */

typedef DNS_STATUS (WINAPI* Fn_DnsQueryA_x)(PCSTR, WORD, DWORD, PVOID,
                                            PDNS_RECORD*, PVOID*);
typedef DNS_STATUS (WINAPI* Fn_DnsQueryW_x)(PCWSTR, WORD, DWORD, PVOID,
                                            PDNS_RECORD*, PVOID*);
typedef DNS_STATUS (WINAPI* Fn_DnsQueryEx_x)(PDNS_QUERY_REQUEST,
                                             PDNS_QUERY_RESULT,
                                             PDNS_QUERY_COMPLETION_ROUTINE);

static UINT64 g_origDnsQueryA_x = 0;
static UINT64 g_origDnsQueryW_x = 0;
static UINT64 g_origDnsQueryEx_x = 0;

static DNS_STATUS WINAPI Hook_DnsQueryA_x(PCSTR pszName, WORD wType,
                                          DWORD options, PVOID pExtra,
                                          PDNS_RECORD* ppQueryResults,
                                          PVOID* pReserved)
{
    Fn_DnsQueryA_x orig = (Fn_DnsQueryA_x)(uintptr_t)g_origDnsQueryA_x;
    if (NetHostShouldRedirectA(pszName)) {
        LogLine("dns: DnsQuery %s -> %s", pszName, g_netIpA);
        /* literal-name A query: answered on the spot, like a hosts entry */
        return orig(g_netIpA, DNS_TYPE_A, options, pExtra, ppQueryResults, pReserved);
    }
    return orig(pszName, wType, options, pExtra, ppQueryResults, pReserved);
}

static DNS_STATUS WINAPI Hook_DnsQueryW_x(PCWSTR pszName, WORD wType,
                                          DWORD options, PVOID pExtra,
                                          PDNS_RECORD* ppQueryResults,
                                          PVOID* pReserved)
{
    Fn_DnsQueryW_x orig = (Fn_DnsQueryW_x)(uintptr_t)g_origDnsQueryW_x;
    if (NetHostShouldRedirectW(pszName)) {
        LogWideHost(pszName);
        return orig(g_netIpW, DNS_TYPE_A, options, pExtra, ppQueryResults, pReserved);
    }
    return orig(pszName, wType, options, pExtra, ppQueryResults, pReserved);
}

static DNS_STATUS WINAPI Hook_DnsQueryEx_x(PDNS_QUERY_REQUEST pQueryRequest,
                                           PDNS_QUERY_RESULT pQueryResults,
                                           PDNS_QUERY_COMPLETION_ROUTINE pCompletion)
{
    Fn_DnsQueryEx_x orig = (Fn_DnsQueryEx_x)(uintptr_t)g_origDnsQueryEx_x;
    if (pQueryRequest != NULL && NetHostShouldRedirectW(pQueryRequest->QueryName)) {
        DNS_QUERY_REQUEST local = *pQueryRequest;   /* copy; caller untouched */
        LogWideHost(pQueryRequest->QueryName);
        local.QueryName = g_netIpW;
        local.QueryType = DNS_TYPE_A;
        return orig(&local, pQueryResults, pCompletion);
    }
    return orig(pQueryRequest, pQueryResults, pCompletion);
}

/* ------------------------------------------------------------------ */
/* redirect surface 3: connect hooks - hosts-file behavior at the       */
/* socket layer                                                         */
/* ------------------------------------------------------------------ */

typedef int (WSAAPI* Fn_WSAConnect_x)(SOCKET, const struct sockaddr*, int,
                                      LPWSABUF, LPWSABUF, LPQOS, LPQOS);
typedef int (WSAAPI* Fn_connect_x)(SOCKET, const struct sockaddr*, int);

static UINT64 g_origWSAConnect_x = 0;
static UINT64 g_origConnect_x    = 0;

/* AF_INET destination outside the target -> rewritten to it (port kept). */
static struct sockaddr_in* NetRedirectTarget(const struct sockaddr* sa)
{
    static struct sockaddr_in red;
    unsigned int ip;
    unsigned int target;

    if (sa == NULL || sa->sa_family != AF_INET || g_netIpA[0] == '\0')
        return NULL;
    ip = ((const struct sockaddr_in*)sa)->sin_addr.S_un.S_addr;
    target = inet_addr(g_netIpA);
    if (ip == target || ip == 0) return NULL;
    if ((ip & 0x000000FF) == 0x7F) return NULL;          /* 127/8 passes */
    memcpy(&red, sa, sizeof(red));
    red.sin_addr.S_un.S_addr = target;
    return &red;
}

/* AF_INET6 destination -> a plain sockaddr_in for the target. The guard's
 * sockets are IPV6_V6ONLY (Windows default), so a v4-mapped v6 destination
 * fails locally; on an AF_INET socket - which our socket hook hands
 * BlackCall64 - this sockaddr works. */
static struct sockaddr_in* NetRedirectTarget6(const struct sockaddr* sa)
{
    static struct sockaddr_in red4;
    unsigned int               ip4;

    if (sa == NULL || sa->sa_family != AF_INET6 || g_netIpA[0] == '\0')
        return NULL;
    ip4 = inet_addr(g_netIpA);
    memset(&red4, 0, sizeof(red4));
    red4.sin_family = AF_INET;
    red4.sin_port = ((const struct sockaddr_in6*)sa)->sin6_port;
    red4.sin_addr.S_un.S_addr = ip4;
    return &red4;
}

static int WSAAPI Hook_WSAConnect_x(SOCKET s, const struct sockaddr* name,
                                    int namelen, LPWSABUF callerData,
                                    LPWSABUF calleeData, LPQOS lpQos, LPQOS lpGqos)
{
    Fn_WSAConnect_x     orig = (Fn_WSAConnect_x)(uintptr_t)g_origWSAConnect_x;
    struct sockaddr_in* red  = NetRedirectTarget(name);

    if (red != NULL && namelen >= (int)sizeof(struct sockaddr_in)) {
        LogLine("net: connect port %u -> %s", (unsigned)ntohs(red->sin_port),
                g_netIpA);
        return orig(s, (const struct sockaddr*)red, (int)sizeof(struct sockaddr_in),
                    callerData, calleeData, lpQos, lpGqos);
    }
    {
        struct sockaddr_in* red6 = NetRedirectTarget6(name);
        if (red6 != NULL) {
            LogLine("net: connect v6 port %u -> %s (as v4)",
                    (unsigned)ntohs(red6->sin_port), g_netIpA);
            return orig(s, (const struct sockaddr*)red6, (int)sizeof(struct sockaddr_in),
                        callerData, calleeData, lpQos, lpGqos);
        }
    }
    return orig(s, name, namelen, callerData, calleeData, lpQos, lpGqos);
}

static int WSAAPI Hook_connect_x(SOCKET s, const struct sockaddr* name, int namelen)
{
    Fn_connect_x        orig = (Fn_connect_x)(uintptr_t)g_origConnect_x;
    struct sockaddr_in* red  = NetRedirectTarget(name);

    if (red != NULL && namelen >= (int)sizeof(struct sockaddr_in)) {
        LogLine("net: connect port %u -> %s", (unsigned)ntohs(red->sin_port),
                g_netIpA);
        return orig(s, (const struct sockaddr*)red, (int)sizeof(struct sockaddr_in));
    }
    {
        struct sockaddr_in* red6 = NetRedirectTarget6(name);
        if (red6 != NULL) {
            LogLine("net: connect v6 port %u -> %s (as v4)",
                    (unsigned)ntohs(red6->sin_port), g_netIpA);
            return orig(s, (const struct sockaddr*)red6, (int)sizeof(struct sockaddr_in));
        }
    }
    return orig(s, name, namelen);
}

/* ------------------------------------------------------------------ */
/* redirect surface 4 (BlackCall64 only): the guard asks for AF_INET6   */
/* sockets; hand it AF_INET so the v6-destination connect above lands   */
/* on the target. Scoped to the guard module - nobody else changes.     */
/* ------------------------------------------------------------------ */

typedef SOCKET (WSAAPI* Fn_socket_x)(int, int, int);
typedef SOCKET (WSAAPI* Fn_WSASocketW_x)(int, int, int, LPWSAPROTOCOL_INFOW,
                                         GROUP, DWORD);

static UINT64 g_origSocket_x    = 0;
static UINT64 g_origWSASocketW_x = 0;

static SOCKET WINAPI Hook_socket_x(int af, int type, int protocol)
{
    Fn_socket_x orig = (Fn_socket_x)(uintptr_t)g_origSocket_x;
    if (af == AF_INET6) {
        LogLine("net: socket AF_INET6 -> AF_INET (guard)");
        af = AF_INET;
    }
    return orig(af, type, protocol);
}

static SOCKET WINAPI Hook_WSASocketW_x(int af, int type, int protocol,
                                       LPWSAPROTOCOL_INFOW lpProtocolInfo,
                                       GROUP g, DWORD dwFlags)
{
    Fn_WSASocketW_x orig = (Fn_WSASocketW_x)(uintptr_t)g_origWSASocketW_x;
    if (af == AF_INET6) {
        LogLine("net: WSASocketW AF_INET6 -> AF_INET (guard)");
        af = AF_INET;
    }
    return orig(af, type, protocol, lpProtocolInfo, g, dwFlags);
}

/* ------------------------------------------------------------------ */
/* IAT slot discovery (both layers)                                     */
/* ------------------------------------------------------------------ */

/* Walk a module's PE import table and return the address of its IAT slot
 * for (dllName, procName); NULL when the module does not import it or the
 * name table was wiped (VMP) - the by-value fallback covers that case. */
static UINT64* FindImportSlot(HMODULE hModule, const char* dllName,
                              const char* procName)
{
    UINT8*            base = (UINT8*)hModule;
    PIMAGE_DOS_HEADER dos  = (PIMAGE_DOS_HEADER)base;
    PIMAGE_NT_HEADERS nt;
    PIMAGE_IMPORT_DESCRIPTOR imp;
    PIMAGE_THUNK_DATA names;
    PIMAGE_THUNK_DATA iats;
    char              low[64];
    char              want[64];

    if (!base || dos->e_magic != IMAGE_DOS_SIGNATURE) return NULL;
    nt = (PIMAGE_NT_HEADERS)(base + dos->e_lfanew);
    if (nt->Signature != IMAGE_NT_SIGNATURE) return NULL;
    if (nt->OptionalHeader.Magic != IMAGE_NT_OPTIONAL_HDR64_MAGIC) return NULL;
    if (nt->OptionalHeader.DataDirectory[IMAGE_DIRECTORY_ENTRY_IMPORT]
            .VirtualAddress == 0) return NULL;

    strncpy_s(low, sizeof(low), dllName, _TRUNCATE);
    ToLowerA(low);

    for (imp = (PIMAGE_IMPORT_DESCRIPTOR)(base +
        nt->OptionalHeader.DataDirectory[IMAGE_DIRECTORY_ENTRY_IMPORT]
            .VirtualAddress);
        imp->Name != 0; ++imp) {
        PCHAR name = (PCHAR)(base + imp->Name);
        strncpy_s(want, sizeof(want), name, _TRUNCATE);
        ToLowerA(want);
        if (strcmp(low, want) != 0) continue;
        if (imp->OriginalFirstThunk == 0) return NULL;   /* names wiped */
        names = (PIMAGE_THUNK_DATA)(base + imp->OriginalFirstThunk);
        iats  = (PIMAGE_THUNK_DATA)(base + imp->FirstThunk);
        for (; names->u1.AddressOfData != 0; ++names, ++iats) {
            PIMAGE_IMPORT_BY_NAME byName =
                (PIMAGE_IMPORT_BY_NAME)(base + names->u1.AddressOfData);
            if ((names->u1.Ordinal & IMAGE_ORDINAL_FLAG64) != 0) continue;
            if (strcmp((PCHAR)byName->Name, procName) == 0)
                return (UINT64*)&iats->u1.Function;
        }
        return NULL;
    }
    return NULL;
}

/* Fallback for VMP-packed hosts: find the IAT slot by VALUE - the slot
 * currently holding GetProcAddress's answer for (dllName, procName). */
static UINT64* FindImportSlotByValue(HMODULE hModule, const char* dllName,
                                     const char* procName)
{
    UINT8*            base = (UINT8*)hModule;
    PIMAGE_DOS_HEADER dos  = (PIMAGE_DOS_HEADER)base;
    PIMAGE_NT_HEADERS nt;
    PIMAGE_IMPORT_DESCRIPTOR imp;
    PIMAGE_THUNK_DATA fit;
    HMODULE           hDll;
    UINT64            expected;
    char              low[64];
    char              want[64];

    hDll = GetModuleHandleA(dllName);
    if (hDll == NULL) return NULL;
    expected = (UINT64)(uintptr_t)GetProcAddress(hDll, procName);
    if (expected == 0) return NULL;

    if (!base || dos->e_magic != IMAGE_DOS_SIGNATURE) return NULL;
    nt = (PIMAGE_NT_HEADERS)(base + dos->e_lfanew);
    if (nt->Signature != IMAGE_NT_SIGNATURE) return NULL;
    if (nt->OptionalHeader.Magic != IMAGE_NT_OPTIONAL_HDR64_MAGIC) return NULL;
    if (nt->OptionalHeader.DataDirectory[IMAGE_DIRECTORY_ENTRY_IMPORT]
            .VirtualAddress == 0) return NULL;

    strncpy_s(low, sizeof(low), dllName, _TRUNCATE);
    ToLowerA(low);

    for (imp = (PIMAGE_IMPORT_DESCRIPTOR)(base +
        nt->OptionalHeader.DataDirectory[IMAGE_DIRECTORY_ENTRY_IMPORT]
            .VirtualAddress);
        imp->Name != 0; ++imp) {
        PCHAR name = (PCHAR)(base + imp->Name);
        strncpy_s(want, sizeof(want), name, _TRUNCATE);
        ToLowerA(want);
        if (strcmp(low, want) != 0) continue;
        for (fit = (PIMAGE_THUNK_DATA)(base + imp->FirstThunk);
            fit->u1.AddressOfData != 0; ++fit) {
            UINT64 cur = 0;
            if (!ReadMem64(&fit->u1.Function, &cur)) continue;
            if (cur == expected) return (UINT64*)&fit->u1.Function;
        }
        break;
    }
    return NULL;
}

/* Arm one (module, dll, function) pair. 1 = armed. */
static int ArmNetSlot(HMODULE hMod, const char* modName, const char* dllName,
                      const char* proc, UINT64 hookFn, UINT64* origSave)
{
    UINT64* slot = FindImportSlot(hMod, dllName, proc);
    UINT64  cur  = 0;
    int     byValue = 0;

    if (slot == NULL) {
        slot = FindImportSlotByValue(hMod, dllName, proc);
        byValue = 1;
    }
    if (slot == NULL) return 0;
    ReadMem64(slot, &cur);
    if (cur == hookFn) return 1;                     /* already ours */
    if (*origSave == 0) *origSave = cur;
    if (!WriteMem64(slot, (UINT64)(uintptr_t)hookFn)) {
        LogLine("warn: %s %s IAT write failed", modName, proc);
        return 0;
    }
    LogLine("redirect: armed %s %s!%s%s (%p)", modName, dllName, proc,
            byValue ? " by-value" : "", (void*)(uintptr_t)cur);
    return 1;
}

/* ------------------------------------------------------------------ */
/* redirect surface 5: EAT patch - GetProcAddress-cached callers (IAT   */
/* sweep cannot see them). Patch the export RVA so GetProcAddress       */
/* hands out a thunk to our hook. .edata only - .text stays             */
/* byte-identical for integrity checks.                                 */
/* ------------------------------------------------------------------ */

typedef struct { UINT8* page; SIZE_T used; SIZE_T size; } EatArena;

/* hook function, export name, saved-original slot (shared with the IAT
 * hooks so a thunk caller and an IAT caller see the same orig) */
typedef struct { UINT64 hookFn; const char* name; UINT64* origSave; } EatTarget;

static UINT8* EatAllocThunk(EatArena* arena, HMODULE hMod)
{
    UINT8*            base = (UINT8*)hMod;
    PIMAGE_DOS_HEADER dos  = (PIMAGE_DOS_HEADER)base;
    PIMAGE_NT_HEADERS nt;
    UINT8*            hint;
    UINT8*            got;
    int               attempt;

    if (arena->page != NULL && arena->used + 16 <= arena->size) {
        UINT8* t = arena->page + arena->used;
        arena->used += 16;
        return t;
    }
    nt = (PIMAGE_NT_HEADERS)(base + dos->e_lfanew);
    hint = base + ((nt->OptionalHeader.SizeOfImage + 0xFFFF) & ~(SIZE_T)0xFFFF);
    for (attempt = 0; attempt < 0xFFFF; ++attempt) {
        got = (UINT8*)VirtualAlloc(hint + (SIZE_T)attempt * 0x10000, 0x10000,
                                   MEM_RESERVE | MEM_COMMIT,
                                   PAGE_EXECUTE_READWRITE);
        if (got != NULL) {
            /* GetProcAddress RVA is DWORD: thunk must sit within 4GB above */
            if ((SIZE_T)(got - base) >= 0xFFFFFFFFULL) {
                VirtualFree(got, 0, MEM_RELEASE);
                return NULL;
            }
            arena->page = got;
            arena->used = 16;
            arena->size = 0x10000;
            return got;
        }
    }
    return NULL;
}

static void EatWriteThunk(UINT8* thunk, UINT64 target)
{
    DWORD old = 0;
    thunk[0] = 0xFF; thunk[1] = 0x25;                 /* jmp qword [rip+0] */
    thunk[2] = thunk[3] = thunk[4] = thunk[5] = 0x00;
    *(UINT64*)(thunk + 6) = target;
    FlushInstructionCache(GetCurrentProcess(), thunk, 16);
    (void)old;
}

static int PatchEatExport(HMODULE hMod, const char* modName, const char* proc,
                          UINT64 hookFn, UINT64* origSave, EatArena* arena)
{
    UINT8*            base = (UINT8*)hMod;
    PIMAGE_DOS_HEADER dos  = (PIMAGE_DOS_HEADER)base;
    PIMAGE_NT_HEADERS nt;
    PIMAGE_EXPORT_DIRECTORY exp;
    DWORD*            names;
    WORD*             ordinals;
    DWORD*            functions;
    DWORD             i;
    DWORD             exportRva, exportSize;

    if (!base || dos->e_magic != IMAGE_DOS_SIGNATURE) return 0;
    nt = (PIMAGE_NT_HEADERS)(base + dos->e_lfanew);
    exportRva  = nt->OptionalHeader.DataDirectory
                     [IMAGE_DIRECTORY_ENTRY_EXPORT].VirtualAddress;
    exportSize = nt->OptionalHeader.DataDirectory
                     [IMAGE_DIRECTORY_ENTRY_EXPORT].Size;
    if (exportRva == 0) return 0;
    exp = (PIMAGE_EXPORT_DIRECTORY)(base + exportRva);
    names     = (DWORD*)(base + exp->AddressOfNames);
    ordinals  = (WORD*)(base + exp->AddressOfNameOrdinals);
    functions = (DWORD*)(base + exp->AddressOfFunctions);
    for (i = 0; i < exp->NumberOfNames; ++i) {
        PCHAR name = (PCHAR)(base + names[i]);
        if (strcmp(name, proc) != 0) continue;
        {
            WORD    ordinal = ordinals[i];
            DWORD*  eatSlot = &functions[ordinal];
            DWORD   oldRva  = *eatSlot;
            UINT8*  thunk;
            DWORD   tmp;

            if (oldRva >= exportRva && oldRva < exportRva + exportSize)
                return 0;                            /* forwarder, skip */
            if (origSave != NULL && *origSave == 0)
                *origSave = (UINT64)(uintptr_t)(base + oldRva);
            thunk = EatAllocThunk(arena, hMod);
            if (thunk == NULL) {
                LogLine("warn: %s %s EAT thunk alloc failed", modName, proc);
                return 0;
            }
            EatWriteThunk(thunk, hookFn);
            if (!VirtualProtect(eatSlot, sizeof(DWORD), PAGE_READWRITE, &tmp)) {
                LogLine("warn: %s %s EAT protect failed", modName, proc);
                return 0;
            }
            *eatSlot = (DWORD)((UINT64)(uintptr_t)thunk - (UINT64)(uintptr_t)base);
            VirtualProtect(eatSlot, sizeof(DWORD), tmp, &tmp);
            LogLine("redirect: eat %s!%s rva %x -> thunk %p", modName, proc,
                    oldRva, (void*)(uintptr_t)thunk);
            return 1;
        }
    }
    return 0;
}

static void PatchEatSet(HMODULE hMod, const char* modName)
{
    static EatArena ws2Arena, dnsArena;
    EatArena*  arena = NULL;
    EatTarget  t[16];
    int        count = 0;
    int        i;

#define EAT_T(hook, proc, orig) t[count].hookFn = (UINT64)(uintptr_t)(hook);     t[count].name = (proc); t[count].origSave = (orig); ++count
    if (_stricmp(modName, "ws2_32.dll") == 0) {
        arena = &ws2Arena;
        EAT_T(Hook_getaddrinfo_x,     "getaddrinfo",     &g_origGetAddrInfo);
        EAT_T(Hook_GetAddrInfoW_x,    "GetAddrInfoW",    &g_origGetAddrInfoW_);
        EAT_T(Hook_GetAddrInfoExW_x,  "GetAddrInfoExW",  &g_origGetAddrInfoExW_);
        EAT_T(Hook_GetAddrInfoExA_x,  "GetAddrInfoExA",  &g_origGetAddrInfoExA_);
        EAT_T(Hook_GetAddrInfoExOverlappedResult_x, "GetAddrInfoExOverlappedResult",
              &g_origGaiExOvlResult);
        EAT_T(Hook_gethostbyname_x,   "gethostbyname",   &g_origGethostbyname);
        EAT_T(Hook_gethostbyaddr_x,   "gethostbyaddr",   &g_origGethostbyaddr);
        EAT_T(Hook_getnameinfo_x,     "getnameinfo",     &g_origgetnameinfo);
        EAT_T(Hook_GetNameInfoW_x,    "GetNameInfoW",    &g_origGetNameInfoW_);
        EAT_T(Hook_WSAAsyncGetHostByName_x, "WSAAsyncGetHostByName",
              &g_origWSAAsyncGhbn);
        EAT_T(Hook_connect_x,         "connect",         &g_origConnect_x);
        EAT_T(Hook_WSAConnect_x,      "WSAConnect",      &g_origWSAConnect_x);
    } else if (_stricmp(modName, "dnsapi.dll") == 0) {
        arena = &dnsArena;
        EAT_T(Hook_DnsQueryA_x,  "DnsQuery_A",  &g_origDnsQueryA_x);
        EAT_T(Hook_DnsQueryW_x,  "DnsQuery_W",  &g_origDnsQueryW_x);
        EAT_T(Hook_DnsQueryEx_x, "DnsQueryEx",  &g_origDnsQueryEx_x);
    }
#undef EAT_T
    for (i = 0; i < count; ++i)
        PatchEatExport(hMod, modName, t[i].name, t[i].hookFn,
                       t[i].origSave, arena);
}

/* ------------------------------------------------------------------ */
/* redirect arm sweep: walk loaded modules, arm hooks as they appear    */
/* ------------------------------------------------------------------ */

typedef struct { HMODULE hMod; unsigned int done; char name[28]; } NetArmed;
static NetArmed g_netArmed[160];
static int      g_netArmedCount = 0;

static void NetSweepOnce(void)
{
    HANDLE        snap;
    MODULEENTRY32 me;

    snap = CreateToolhelp32Snapshot(TH32CS_SNAPMODULE, GetCurrentProcessId());
    if (snap == INVALID_HANDLE_VALUE) return;
    me.dwSize = sizeof(me);
    if (Module32First(snap, &me)) {
        do {
            HMODULE   hMod = me.hModule;
            int       i;
            NetArmed* slotEntry = NULL;
            for (i = 0; i < g_netArmedCount; ++i)
                if (g_netArmed[i].hMod == hMod) { slotEntry = &g_netArmed[i]; break; }
            if (slotEntry == NULL) {
                if (g_netArmedCount >=
                    (int)(sizeof(g_netArmed) / sizeof(g_netArmed[0]))) continue;
                slotEntry = &g_netArmed[g_netArmedCount++];
                slotEntry->hMod = hMod;
                slotEntry->done = 0;
                strncpy_s(slotEntry->name, sizeof(slotEntry->name),
                          me.szModule, _TRUNCATE);
            }
            /* resolvers */
            if (!(slotEntry->done & 0x0001) &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "getaddrinfo",
                           (UINT64)(uintptr_t)Hook_getaddrinfo_x,
                           &g_origGetAddrInfo))
                slotEntry->done |= 0x0001;
            if (!(slotEntry->done & 0x0002) &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "GetAddrInfoW",
                           (UINT64)(uintptr_t)Hook_GetAddrInfoW_x,
                           &g_origGetAddrInfoW_))
                slotEntry->done |= 0x0002;
            if (!(slotEntry->done & 0x0004) &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "GetAddrInfoExW",
                           (UINT64)(uintptr_t)Hook_GetAddrInfoExW_x,
                           &g_origGetAddrInfoExW_))
                slotEntry->done |= 0x0004;
            if (!(slotEntry->done & 0x0008) &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "GetAddrInfoExA",
                           (UINT64)(uintptr_t)Hook_GetAddrInfoExA_x,
                           &g_origGetAddrInfoExA_))
                slotEntry->done |= 0x0008;
            if (!(slotEntry->done & 0x0010) &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "gethostbyname",
                           (UINT64)(uintptr_t)Hook_gethostbyname_x,
                           &g_origGethostbyname))
                slotEntry->done |= 0x0010;
            if (!(slotEntry->done & 0x0020) &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "gethostbyaddr",
                           (UINT64)(uintptr_t)Hook_gethostbyaddr_x,
                           &g_origGethostbyaddr))
                slotEntry->done |= 0x0020;
            if (!(slotEntry->done & 0x0040) &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "getnameinfo",
                           (UINT64)(uintptr_t)Hook_getnameinfo_x,
                           &g_origgetnameinfo))
                slotEntry->done |= 0x0040;
            if (!(slotEntry->done & 0x0080) &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "GetNameInfoW",
                           (UINT64)(uintptr_t)Hook_GetNameInfoW_x,
                           &g_origGetNameInfoW_))
                slotEntry->done |= 0x0080;
            if (!(slotEntry->done & 0x0100) &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "WSAAsyncGetHostByName",
                           (UINT64)(uintptr_t)Hook_WSAAsyncGetHostByName_x,
                           &g_origWSAAsyncGhbn))
                slotEntry->done |= 0x0100;
            if (!(slotEntry->done & 0x0200) &&
                (ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll",
                            "GetAddrInfoExOverlappedResultW",
                            (UINT64)(uintptr_t)Hook_GetAddrInfoExOverlappedResult_x,
                            &g_origGaiExOvlResult) ||
                 ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll",
                            "GetAddrInfoExOverlappedResultA",
                            (UINT64)(uintptr_t)Hook_GetAddrInfoExOverlappedResult_x,
                            &g_origGaiExOvlResult) ||
                 ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll",
                            "GetAddrInfoExOverlappedResult",
                            (UINT64)(uintptr_t)Hook_GetAddrInfoExOverlappedResult_x,
                            &g_origGaiExOvlResult)))
                slotEntry->done |= 0x0200;
            /* connects */
            if (!(slotEntry->done & 0x0400) &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "WSAConnect",
                           (UINT64)(uintptr_t)Hook_WSAConnect_x,
                           &g_origWSAConnect_x))
                slotEntry->done |= 0x0400;
            if (!(slotEntry->done & 0x0800) &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "connect",
                           (UINT64)(uintptr_t)Hook_connect_x,
                           &g_origConnect_x))
                slotEntry->done |= 0x0800;
            /* OS resolver (the layer hosts actually gates) */
            if (!(slotEntry->done & 0x8000) &&
                ArmNetSlot(hMod, slotEntry->name, "DNSAPI.dll", "DnsQuery_A",
                           (UINT64)(uintptr_t)Hook_DnsQueryA_x,
                           &g_origDnsQueryA_x))
                slotEntry->done |= 0x8000;
            if (!(slotEntry->done & 0x10000) &&
                ArmNetSlot(hMod, slotEntry->name, "DNSAPI.dll", "DnsQuery_W",
                           (UINT64)(uintptr_t)Hook_DnsQueryW_x,
                           &g_origDnsQueryW_x))
                slotEntry->done |= 0x10000;
            if (!(slotEntry->done & 0x20000) &&
                ArmNetSlot(hMod, slotEntry->name, "DNSAPI.dll", "DnsQueryEx",
                           (UINT64)(uintptr_t)Hook_DnsQueryEx_x,
                           &g_origDnsQueryEx_x))
                slotEntry->done |= 0x20000;
            /* EAT patch AFTER the IAT arms of this module (by-value
             * discovery compares against GetProcAddress, which must still
             * return the ORIGINAL pre-patch). Covers callers that cache
             * GetProcAddress results - invisible to the IAT sweep. */
            if (!(slotEntry->done & 0x40000) &&
                (_stricmp(slotEntry->name, "ws2_32.dll") == 0 ||
                 _stricmp(slotEntry->name, "dnsapi.dll") == 0)) {
                PatchEatSet(hMod, slotEntry->name);
                slotEntry->done |= 0x40000;
            }
            /* guard-only socket family conversion */
            if (!(slotEntry->done & 0x80000) &&
                _strnicmp(slotEntry->name, "BlackCall", 9) == 0 &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "socket",
                           (UINT64)(uintptr_t)Hook_socket_x,
                           &g_origSocket_x))
                slotEntry->done |= 0x80000;
            if (!(slotEntry->done & 0x100000) &&
                _strnicmp(slotEntry->name, "BlackCall", 9) == 0 &&
                ArmNetSlot(hMod, slotEntry->name, "WS2_32.dll", "WSASocketW",
                           (UINT64)(uintptr_t)Hook_WSASocketW_x,
                           &g_origWSASocketW_x))
                slotEntry->done |= 0x100000;
        } while (Module32Next(snap, &me));
    }
    CloseHandle(snap);
}

/* [hosts] list: one log line per entry so the host list is
 * machine-checkable in proxy.log (values ignored - the blanket
 * [redirect] target applies to every entry) */
static void LogCoreHosts(void)
{
    static char sec[2048];
    DWORD n = GetPrivateProfileSectionA("hosts", sec,
                                        (DWORD)sizeof(sec), g_IniPath);
    DWORD i = 0;
    if (n == 0 || n >= sizeof(sec) - 2) return;
    while (sec[i] != '\0') {
        char* eq = strchr(&sec[i], '=');
        if (eq != NULL) {
            *eq = '\0';
            LogLine("core: %s -> %s", &sec[i], g_netIpA);
            *eq = '=';
        }
        i += (DWORD)strlen(&sec[i]) + 1;
    }
}

static DWORD WINAPI NetSweepAndArm(LPVOID unused)
{
    (void)unused;
    for (;;) {
        if (g_netIpA[0] == '\0') {
            /* target given as a hostname: resolve it here, on a normal
             * thread BEFORE any hook is armed (real OS resolver, no
             * loader-lock DNS); retry until it answers */
            struct addrinfo hints, *res = NULL;
            WSADATA wsa;
            memset(&hints, 0, sizeof(hints));
            hints.ai_family = AF_INET;
            /* the worker can run before the host process ever calls
             * WSAStartup; ws2_32 name resolution needs it (refcounted,
             * safe to take and never release) */
            (void)WSAStartup(MAKEWORD(2, 2), &wsa);
            if (getaddrinfo(g_netTarget, NULL, &hints, &res) == 0 &&
                res != NULL) {
                char ip[32];
                inet_ntop(AF_INET,
                          &((struct sockaddr_in*)res->ai_addr)->sin_addr,
                          ip, sizeof(ip));
                freeaddrinfo(res);
                strncpy_s(g_netIpA, sizeof(g_netIpA), ip, _TRUNCATE);
                MultiByteToWideChar(CP_ACP, 0, g_netIpA, -1, g_netIpW,
                                    (int)(sizeof(g_netIpW) / sizeof(g_netIpW[0])));
                LogLine("redirect: target host %s -> %s",
                        g_netTarget, g_netIpA);
                LogLine("redirect: every hostname -> %s (hosts-file behavior only)",
                        g_netIpA);
                LogCoreHosts();
            } else {
                if (res != NULL) freeaddrinfo(res);
                LogLine("redirect: target host %s unresolvable, retrying",
                        g_netTarget);
                Sleep(2000);
                continue;
            }
        }
        NetSweepOnce();
        Sleep(SWEEP_MS);
    }
}

/* ------------------------------------------------------------------ */
/* hfs overlay chain                                                    */
/* exe LoadLibraryA/W -> launcher GetProcAddress ->                     */
/* filesystem_stdio CreateInterface -> vtable                           */
/* ------------------------------------------------------------------ */

typedef HMODULE (WINAPI* Fn_LoadLibraryA)(LPCSTR);
typedef HMODULE (WINAPI* Fn_LoadLibraryW)(LPCWSTR);
typedef FARPROC (WINAPI* Fn_GetProcAddress)(HMODULE, LPCSTR);
typedef void*   (*Fn_CreateInterface)(const char* pName, int* pReturnCode);

static int IsLauncherNameA(const char* lpFileName)
{
    char low[MAX_PATH];
    if (lpFileName == NULL) return 0;
    strncpy_s(low, sizeof(low), lpFileName, _TRUNCATE);
    ToLowerA(low);
    if (strstr(low, "launcher.dll") == NULL) return 0;
    /* heroes_x64.exe uses "bin_x64\launcher.dll"; x86 clients use "bin\launcher.dll" */
    return strstr(low, "bin_x64\\launcher.dll") != NULL ||
           strstr(low, "bin\\launcher.dll") != NULL ||
           strstr(low, "launcher.dll") == low;   /* bare name fallback */
}

static void ArmLauncherHooks(HMODULE hLauncher, const char* via)
{
    UINT64* slot = FindImportSlot(hLauncher, "KERNEL32.dll", "GetProcAddress");
    UINT64  cur = 0;

    if (slot == NULL) {
        /* launcher.dll has no KERNEL32 GetProcAddress IAT slot: give up */
        LogLine("hfs: launcher.dll GetProcAddress IAT slot not found (via %s)", via);
        DiagEvent("overlay", "launcher.dll GetProcAddress IAT slot not found (via LoadLibrary%s)", via);
        return;
    }
    ReadMem64(slot, &cur);

    EnterCriticalSection(&g_cs);
    g_pLdrGpa_Iat = slot;
    g_origLdrGpa  = cur;
    LeaveCriticalSection(&g_cs);

    if (WriteMem64(slot, (UINT64)(uintptr_t)Hook_LauncherGetProcAddress)) {
        /* launcher GetProcAddress IAT now points at our hook */
        LogLine("hfs: launcher GetProcAddress IAT armed (via LoadLibrary%s)", via);
    } else {
        DiagEvent("overlay", "launcher.dll GetProcAddress IAT write failed (via LoadLibrary%s)", via);
    }
}

static void RestoreExeLoadLibraryHooks(void)
{
    /* the exe LoadLibrary IAT hooks are one-shot: restore once fired */
    if (g_pExeLlA_Iat != NULL) WriteMem64(g_pExeLlA_Iat, g_origLlA);
    if (g_pExeLlW_Iat != NULL) WriteMem64(g_pExeLlW_Iat, g_origLlW);
    g_pExeLlA_Iat = NULL;
    g_pExeLlW_Iat = NULL;
}

static HMODULE WINAPI Hook_LoadLibraryA(LPCSTR lpFileName)
{
    Fn_LoadLibraryA orig = (Fn_LoadLibraryA)(uintptr_t)g_origLlA;
    HMODULE h = orig(lpFileName);

    if (h != NULL && IsLauncherNameA(lpFileName)) {
        ArmLauncherHooks(h, "A");
        RestoreExeLoadLibraryHooks();
    }
    return h;
}

static HMODULE WINAPI Hook_LoadLibraryW(LPCWSTR lpFileName)
{
    Fn_LoadLibraryW orig = (Fn_LoadLibraryW)(uintptr_t)g_origLlW;
    HMODULE h = orig(lpFileName);
    char ansi[MAX_PATH];
    int  n;

    if (h != NULL && lpFileName != NULL) {
        n = WideCharToMultiByte(CP_ACP, 0, lpFileName, -1,
                                ansi, sizeof(ansi), NULL, NULL);
        if (n > 0 && IsLauncherNameA(ansi)) {
            ArmLauncherHooks(h, "W");
            RestoreExeLoadLibraryHooks();
        }
    }
    return h;
}

static FARPROC WINAPI Hook_LauncherGetProcAddress(HMODULE hModule, LPCSTR lpProcName)
{
    Fn_GetProcAddress orig = (Fn_GetProcAddress)(uintptr_t)g_origLdrGpa;
    FARPROC p = orig(hModule, lpProcName);

    if (p != NULL && lpProcName != NULL && strcmp(lpProcName, "CreateInterface") == 0) {
        char path[MAX_PATH];
        DWORD n = GetModuleFileNameA(hModule, path, (DWORD)sizeof(path));
        if (n > 0) {
            ToLowerA(path);
            if (strstr(path, "filesystem_stdio.dll") != NULL) {
                g_fsCreateInterface = (UINT64)(uintptr_t)p;
                LogLine("hfs: filesystem_stdio CreateInterface found");

                /* one-shot: restore the launcher IAT slot */
                if (g_pLdrGpa_Iat != NULL) {
                    WriteMem64(g_pLdrGpa_Iat, g_origLdrGpa);   /* unhook launcher */
                    g_pLdrGpa_Iat = NULL;
                }
                return (FARPROC)(uintptr_t)Hook_FsCreateInterface;
            }
        }
    }
    return p;
}

static void* Hook_FsCreateInterface(const char* pName, int* pReturnCode)
{
    Fn_CreateInterface orig = (Fn_CreateInterface)(uintptr_t)g_fsCreateInterface;
    void* ret = orig(pName, pReturnCode);

    if (ret != NULL && pName != NULL && strcmp(pName, "VFileSystem017") == 0) {
        g_vftbl = *(void***)ret;
        InstallVtableHooks();
    }
    return ret;
}

static BOOL HookExeImport(const char* proc, UINT64 hookFn,
                          UINT64* saveOrig, UINT64** slotOut)
{
    UINT64* slot = FindImportSlot(GetModuleHandleA(NULL), "KERNEL32.dll", proc);
    UINT64  cur = 0;

    if (slot == NULL) {
        /* exe has no KERNEL32 IAT slot for proc */
        return FALSE;
    }
    if (!ReadMem64(slot, &cur)) return FALSE;
    *saveOrig = cur;
    if (!WriteMem64(slot, hookFn)) return FALSE;
    *slotOut = slot;
    return TRUE;
}

/* ------------------------------------------------------------------ */
/* __hfs existence snapshot                                             */
/* ------------------------------------------------------------------ */

/* Snapshot path key: lowercased, '/' folded to '\\' - the case- and
 * separator-insensitive form the old _access gate matched. */
static void MakePathKey(char* s)
{
    for (; *s != '\0'; ++s) {
        if (*s == '/') *s = '\\';
        else if (*s >= 'A' && *s <= 'Z') *s = (char)(*s - 'A' + 'a');
    }
}

static int ComparePathKey(const void* a, const void* b)
{
    return strcmp(*(const char**)a, *(const char**)b);
}

static void OverlayAddName(const char* path)
{
    char** grown;
    char*  copy;
    size_t n = strlen(path);

    copy = (char*)malloc(n + 1);
    if (copy == NULL) return;
    memcpy(copy, path, n + 1);
    MakePathKey(copy);
    grown = (char**)realloc(g_overlayNames,
                            (size_t)(g_overlayCount + 1) * sizeof(char*));
    if (grown == NULL) {
        free(copy);
        return;
    }
    g_overlayNames = grown;
    g_overlayNames[g_overlayCount++] = copy;
}

/* Depth-first walk of the overlay tree. folder holds the current path
 * with a trailing '\\' and used its length; every entry is added with
 * its full path - prefix included, the exact string Hook_Open builds.
 * Reparse points are skipped (a junction could loop the walk); no
 * __hfs\ tree means an empty snapshot - dormant layer, as before. */
static void OverlayScanFolder(char folder[OVERLAY_SCRATCH_MAX], size_t used)
{
    char             pattern[OVERLAY_SCRATCH_MAX];
    WIN32_FIND_DATAA fd;
    HANDLE           h;
    size_t           n;

    if (used + 2 > OVERLAY_SCRATCH_MAX) return;
    memcpy(pattern, folder, used + 1);
    pattern[used] = '*';
    pattern[used + 1] = '\0';
    h = FindFirstFileA(pattern, &fd);
    if (h == INVALID_HANDLE_VALUE) return;
    do {
        if (fd.cFileName[0] == '.' &&
            (fd.cFileName[1] == '\0' ||
             (fd.cFileName[1] == '.' && fd.cFileName[2] == '\0')))
            continue;
        if (fd.dwFileAttributes & FILE_ATTRIBUTE_REPARSE_POINT) continue;
        n = strlen(fd.cFileName);
        if (used + n + 2 > OVERLAY_SCRATCH_MAX) continue;
        memcpy(folder + used, fd.cFileName, n + 1);
        if (fd.dwFileAttributes & FILE_ATTRIBUTE_DIRECTORY) {
            folder[used + n] = '\\';
            folder[used + n + 1] = '\0';
            OverlayScanFolder(folder, used + n + 1);
        }
        else {
            OverlayAddName(folder);
        }
    } while (FindNextFileA(h, &fd));
    FindClose(h);
}

static void OverlaySnapshotLoad(void)
{
    char   folder[OVERLAY_SCRATCH_MAX];
    size_t n = sizeof(HFS_REWRITE_PREFIX) - 1;  /* string literal length */

    memcpy(folder, HFS_REWRITE_PREFIX, n + 1);
    if (n > 0 && folder[n - 1] != '\\') {
        folder[n] = '\\';
        folder[++n] = '\0';
    }
    OverlayScanFolder(folder, n);
    if (g_overlayCount > 1)
        qsort(g_overlayNames, (size_t)g_overlayCount, sizeof(char*),
              ComparePathKey);
}

/* The Open gate: 1 when the path exists under the overlay tree, by one
 * binary search of the snapshot - no disk access. The key is folded the
 * same way the snapshot keys are. */
static int OverlaySnapshotHas(const char* path)
{
    char   key[OVERLAY_KEY_MAX];
    size_t n = strlen(path);
    int    lo, hi;

    if (n >= sizeof(key)) return 0;  /* over the Open-path limit: passthrough */
    memcpy(key, path, n + 1);
    MakePathKey(key);
    lo = 0;
    hi = g_overlayCount - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        int c   = strcmp(key, g_overlayNames[mid]);
        if (c == 0) return 1;
        if (c < 0) hi = mid - 1;
        else       lo = mid + 1;
    }
    return 0;
}

/* ------------------------------------------------------------------ */
/* hfs vtable hooks                                                     */
/* ------------------------------------------------------------------ */

/* Open(this, pFileName, options, a3, a4, a5) -- the trailing arguments are
 * an opaque tail forwarded untouched. Return widened to UINT64 so rax
 * passes through unmodified. */
typedef UINT64 (*Fn_Open)(void* self, const char* pFileName, const char* pOptions,
                          void* a3, void* a4, void* a5);

static UINT64 Hook_Open(void* self, const char* pFileName, const char* pOptions,
                        void* a3, void* a4, void* a5)
{
    Fn_Open     orig = (Fn_Open)(uintptr_t)g_origOpen;
    UINT64      ret;
    const char* nameUsed = pFileName;
    const char* modeUsed = pOptions;
    char        newPath[1024];

    /* existence gate (snapshot lookup, no disk access): only files
     * present under the overlay tree are diverted; everything else falls
     * through to the real hfs file (with no __hfs\ tree deployed this
     * layer is dormant). */
    if (pFileName != NULL) {
        _snprintf(newPath, sizeof(newPath), "%s%s", HFS_REWRITE_PREFIX, pFileName);
        newPath[sizeof(newPath) - 1] = '\0';
        if (OverlaySnapshotHas(newPath)) {
            nameUsed = newPath;
            if (pOptions != NULL && strcmp(pOptions, "rbp") == 0)
                modeUsed = "rb";
        }
    }

    if (g_srvTrace && pFileName != NULL) {
        if (nameUsed != pFileName)
            LogLine("hfs: OPEN DIVERT %s -> %s", pFileName, nameUsed);
        else if (InterlockedIncrement(&g_srvTraceCount) <= 400)
            LogLine("hfs: OPEN %s (%s)", pFileName, pOptions ? pOptions : "");
    }

    ret = orig(self, nameUsed, modeUsed, a3, a4, a5);

    return ret;
}

/* Read -- forwarded with the same 6-argument shape as Open (opaque tail).
 * Parameter names are nominal; every argument is forwarded untouched. */
typedef UINT64 (*Fn_Read)(void* self, UINT64 hFile, void* pOutput, UINT64 a3,
                          UINT64 a4, UINT64 a5);

static UINT64 Hook_Read(void* self, UINT64 hFile, void* pOutput, UINT64 a3,
                        UINT64 a4, UINT64 a5)
{
    Fn_Read orig = (Fn_Read)(uintptr_t)g_origRead;

    return orig(self, hFile, pOutput, a3, a4, a5);
}

static int InstallVtableSlot(int slot, UINT64 hookFn, UINT64* saveOrig)
{
    UINT64 cur = 0;
    if (slot < 0 || slot >= FSS_VTABLE_SLOTS) return 0;
    if (g_vftbl == NULL) return 0;
    if (!ReadMem64(&g_vftbl[slot], &cur)) return 0;
    *saveOrig = cur;
    if (!WriteMem64(&g_vftbl[slot], hookFn)) return 0;
    return 1;
}

static void InstallVtableHooks(void)
{
    int okOpen, okRead;

    if (g_vftbl == NULL) return;

    /* exactly two slots: Open = 71, Read = 72 */
    okOpen = InstallVtableSlot(STEER_SLOT_OPEN, (UINT64)(uintptr_t)Hook_Open, &g_origOpen);
    okRead = InstallVtableSlot(STEER_SLOT_READ, (UINT64)(uintptr_t)Hook_Read, &g_origRead);
    LogLine("hfs: VFileSystem017 vtable %p Open slot %s, Read slot %s",
            (void*)g_vftbl, okOpen ? "patched" : "FAILED",
            okRead ? "patched" : "FAILED");
    if (!okOpen || !okRead)
        DiagEvent("overlay", "VFileSystem017 vtable patch failed "
                  "(Open slot %s, Read slot %s)",
                  okOpen ? "patched" : "FAILED", okRead ? "patched" : "FAILED");
}

/* ------------------------------------------------------------------ */
/* hfs overlay late-bind (dedicated server)                             */
/* The proxy loads into srcds_x64.exe LATE - via engine.dll, AFTER      */
/* filesystem_stdio has already built VFileSystem017 - so the exe       */
/* LoadLibrary -> launcher GetProcAddress -> CreateInterface chain      */
/* never fires. Instead, call CreateInterface("VFileSystem017")         */
/* ourselves on the already-loaded filesystem_stdio and patch the       */
/* same shared vtable directly. CreateInterface returns the singleton,  */
/* so its vtable is the live one every Open already dispatches through. */
/* ------------------------------------------------------------------ */

static int TryLateBindOverlay(void)
{
    HMODULE            hFss;
    Fn_CreateInterface ci;
    void*              iface;
    int                rc = 0;

    if (g_vftbl != NULL) return 1;                 /* already installed */

    hFss = GetModuleHandleA("FileSystem_Stdio.dll");
    if (hFss == NULL) hFss = GetModuleHandleA("filesystem_stdio.dll");
    if (hFss == NULL) return 0;                    /* not loaded yet */

    ci = (Fn_CreateInterface)(uintptr_t)GetProcAddress(hFss, "CreateInterface");
    if (ci == NULL) {
        LogLine("hfs: late-bind - filesystem_stdio has no CreateInterface export");
        DiagEvent("overlay", "late-bind: filesystem_stdio has no CreateInterface export");
        return 0;
    }
    iface = ci("VFileSystem017", &rc);
    if (iface == NULL) {
        LogLine("hfs: late-bind - CreateInterface(VFileSystem017) null (rc=%d)", rc);
        DiagEvent("overlay", "late-bind: CreateInterface(VFileSystem017) returned null (rc=%d)", rc);
        return 0;
    }

    EnterCriticalSection(&g_cs);
    if (g_vftbl == NULL) {
        g_fsCreateInterface = (UINT64)(uintptr_t)ci;
        g_vftbl = *(void***)iface;
        InstallVtableHooks();
        LogLine("hfs: late-bind installed via filesystem_stdio!CreateInterface, "
                "iface %p vtable %p", iface, (void*)g_vftbl);
    }
    LeaveCriticalSection(&g_cs);
    return 1;
}

static DWORD WINAPI OverlayLateBindThread(LPVOID unused)
{
    int i;
    (void)unused;
    for (i = 0; i < 100; ++i) {                    /* up to ~10 s */
        if (TryLateBindOverlay()) return 0;
        Sleep(100);
    }
    LogLine("hfs: late-bind gave up - filesystem_stdio/VFileSystem017 not found");
    DiagEvent("overlay", "late-bind gave up: filesystem_stdio/VFileSystem017 not found");
    return 0;
}

/* ------------------------------------------------------------------ */
/* origin resolution + thunk patching (pure forwarding to               */
/* nexon_api_x64.original.dll; nxapi stubbing stays off)                */
/* ------------------------------------------------------------------ */

static void ResolveOriginAndPatchThunks(void)
{
    int i;

    g_hOrigin = LoadLibraryA(ORIGIN_DLL_NAME);
    if (g_hOrigin == NULL) {
        /* origin dll not found: every export returns 0 */
        LogLine("warn: " ORIGIN_DLL_NAME " not loaded - exports ret0");
        DiagEvent("proxy", ORIGIN_DLL_NAME " not loaded - exports return 0");
        for (i = 0; i < MAX_EXPORTS; ++i) PatchThunkRet0(g_ThunkAddrs[i]);
        return;
    }

    for (i = 0; i < MAX_EXPORTS; ++i) {
        FARPROC p = GetProcAddress(g_hOrigin, g_ExportNames[i]);
        if (p == NULL) {
            /* origin lacks this export: it returns 0 */
            LogLine("warn: origin export missing: %s", g_ExportNames[i]);
            DiagEvent("proxy", "origin export missing: %s", g_ExportNames[i]);
            PatchThunkRet0(g_ThunkAddrs[i]);
            continue;
        }
        PatchThunk(g_ThunkAddrs[i], (UINT64)(uintptr_t)p);
    }
}

/* ------------------------------------------------------------------ */
/* dll main                                                             */
/* ------------------------------------------------------------------ */

static void BuildPaths(HINSTANCE hinst)
{
    char* slash;
    DWORD n = GetModuleFileNameA(hinst, g_IniPath, (DWORD)sizeof(g_IniPath));
    if (n == 0 || n >= sizeof(g_IniPath)) return;
    slash = g_IniPath + n;
    while (slash > g_IniPath && *(slash - 1) != '\\' && *(slash - 1) != '/') --slash;
    *slash = '\0';
    _snprintf(g_LogPath, sizeof(g_LogPath), "%s" LOG_DIR_NAME, g_IniPath);
    CreateDirectoryA(g_LogPath, NULL);
    _snprintf(g_DiagPath, sizeof(g_DiagPath), "%s\\" DIAG_FILE_NAME, g_LogPath);
    strcat_s(g_LogPath, sizeof(g_LogPath), "\\" LOG_FILE_NAME);
    strcat_s(g_IniPath, sizeof(g_IniPath), INI_FILE_NAME);
}

BOOL WINAPI DllMain(HINSTANCE hinst, DWORD fdwReason, LPVOID lpReserved)
{
    (void)lpReserved;

    if (fdwReason == DLL_PROCESS_ATTACH) {
        char   target[256];
        HANDLE hTh;

        DisableThreadLibraryCalls(hinst);
        InitializeCriticalSection(&g_cs);
        BuildPaths(hinst);

        /* debug lane is required ini config: exactly "1" logs, every
         * other value (key missing included) reads 0 */
        {
            char flag[8];
            GetPrivateProfileStringA("debug", "isDebug", "", flag,
                                     (DWORD)sizeof(flag), g_IniPath);
            g_debugLog = (strcmp(flag, "1") == 0);
        }

        /* outside the client (heroes_x64.exe) and the dedicated server
         * (srcds_x64.exe) this dll is fully idle (no origin load, no arming) */
        if (!IsSupportedProcess()) return TRUE;

        g_srvTrace = IsDedicatedServer();

        /* P1-21: INI baseline diagnostics (read-only) */
        DiagCheckIni();

        /* the __hfs tree, walked once - before any Open hook can fire */
        OverlaySnapshotLoad();

        /* forward the 7 real exports to the original dll (always runs) */
        ResolveOriginAndPatchThunks();

        /* __hfs overlay: always on. Hook BOTH A and W: heroes_x64.exe
         * imports both; the launcher path string is ANSI, so "A" is the
         * expected hit. */
        {
            int okA = HookExeImport("LoadLibraryA", (UINT64)(uintptr_t)Hook_LoadLibraryA,
                                    &g_origLlA, &g_pExeLlA_Iat);
            int okW = HookExeImport("LoadLibraryW", (UINT64)(uintptr_t)Hook_LoadLibraryW,
                                    &g_origLlW, &g_pExeLlW_Iat);
            LogLine("hfs: overlay layer armed, LoadLibraryA hook %s, "
                    "LoadLibraryW hook %s",
                    okA ? "armed" : "FAILED", okW ? "armed" : "FAILED");
            if (!okA || !okW)
                DiagEvent("overlay", "LoadLibrary hook install failed "
                          "(LoadLibraryA %s, LoadLibraryW %s)",
                          okA ? "armed" : "FAILED", okW ? "armed" : "FAILED");
        }

        /* dedicated server: the launcher chain above cannot fire (the proxy
         * loads after filesystem_stdio created VFileSystem017), so install
         * the overlay by late-binding on a worker thread - off loader lock. */
        if (IsDedicatedServer()) {
            HANDLE hLb = CreateThread(NULL, 0, OverlayLateBindThread, NULL, 0, NULL);
            if (hLb != NULL) CloseHandle(hLb);
            LogLine("hfs: srcds detected - overlay late-bind thread started");
        }

        /* ragdoll joint fix: idle unless nexon_api_proxy.ini [ragdoll]
         * ragdoll=1; the module waits for vphysics.dll on its own worker
         * thread (client and dedicated server both get it) */
        RagdollStartOnce(g_IniPath, RagdollLog);

        /* redirect: one knob - ip (dotted quad) or host (resolved on the
         * worker thread before any hook arms - target can move, the dll
         * follows at load time). No target = layer idle. */
        GetPrivateProfileStringA("redirect", "ip", "", target,
                                 (DWORD)sizeof(target), g_IniPath);
        if (target[0] == '\0')
            GetPrivateProfileStringA("redirect", "host", "", target,
                                     (DWORD)sizeof(target), g_IniPath);
        if (target[0] == '\0') {
            LogLine("redirect: [redirect] ip/host empty - idle (no arming)");
            return TRUE;
        }
        strncpy_s(g_netTarget, sizeof(g_netTarget), target, _TRUNCATE);
        if (inet_addr(g_netTarget) != INADDR_NONE) {
            /* literal: ready now */
            strncpy_s(g_netIpA, sizeof(g_netIpA), g_netTarget, _TRUNCATE);
            MultiByteToWideChar(CP_ACP, 0, g_netIpA, -1,
                                g_netIpW, (int)(sizeof(g_netIpW) / sizeof(g_netIpW[0])));
            LogLine("redirect: every hostname -> %s (hosts-file behavior only)", g_netIpA);
            LogCoreHosts();
        } else {
            LogLine("redirect: target host %s (resolving on worker thread)",
                    g_netTarget);
        }
        hTh = CreateThread(NULL, 0, NetSweepAndArm, NULL, 0, NULL);
        if (hTh != NULL) CloseHandle(hTh);
    }
    else if (fdwReason == DLL_PROCESS_DETACH) {
        if (g_hOrigin != NULL) {
            FreeLibrary(g_hOrigin);
            g_hOrigin = NULL;
        }
    }
    return TRUE;
}
