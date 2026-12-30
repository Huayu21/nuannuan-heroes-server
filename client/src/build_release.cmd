@echo off
rem build_release.cmd - build the combined client dll (x64 release):
rem __hfs file overlay + hostname-to-server-ip redirect, deployed as
rem nexon_api_x64.dll. Inputs : nexon_api_proxy.c, ragdoll_l1.c + nexon_api_proxy.def
rem Output : ..\build\nexon_api_x64.dll (+ .obj/.lib/.exp in ..\build\).
rem Usage   : cmd /c src\build_release.cmd   (all paths relative to this
rem           script's folder, so any cwd works)
rem Build only - deploying into the game folder is a separate step.
setlocal
cd /d "%~dp0"
set "OUTDIR=..\build"
set "OBJDIR=..\build"
rem redirect the build output elsewhere (test builds) via these:
if defined PROXY_BUILD_OUTDIR set "OUTDIR=%PROXY_BUILD_OUTDIR%"
if defined PROXY_BUILD_OBJDIR set "OBJDIR=%PROXY_BUILD_OBJDIR%"
if not exist "%OUTDIR%" mkdir "%OUTDIR%"
if not exist "%OBJDIR%" mkdir "%OBJDIR%"

rem Toolchain: set PROXY_VSDIR to a Visual Studio install root (the folder
rem containing Common7\Tools\VsDevCmd.bat) to skip the auto-scan below.
set "VSDIR="
if defined PROXY_VSDIR set "VSDIR=%PROXY_VSDIR%"
if not defined VSDIR for %%R in ("%ProgramFiles%\Microsoft Visual Studio" "%ProgramFiles(x86)%\Microsoft Visual Studio") do (
    if exist "%%~R" for /f "delims=" %%v in ('dir /b /ad "%%~R" 2^>nul') do (
        for /f "delims=" %%w in ('dir /b /ad "%%~R\%%v" 2^>nul') do (
            if exist "%%~R\%%v\%%w\Common7\Tools\VsDevCmd.bat" set "VSDIR=%%~R\%%v\%%w"
        )
    )
)
if not defined VSDIR (
    echo build_release: ERROR no Visual Studio installation found
    exit /b 1
)
if not exist "%VSDIR%\Common7\Tools\VsDevCmd.bat" (
    echo build_release: ERROR VsDevCmd.bat not found under "%VSDIR%"
    exit /b 1
)
call "%VSDIR%\Common7\Tools\VsDevCmd.bat" -arch=x64 -host_arch=x64 -no_logo
if errorlevel 1 exit /b 1

echo === build ===
cl /nologo /LD /MT /O2 /W4 /WX ^
    nexon_api_proxy.c ragdoll_l1.c ws2_32.lib dnsapi.lib ^
    /Fe:"%OUTDIR%\nexon_api_x64.dll" ^
    /Fo:"%OBJDIR%\\" ^
    /link /DEF:"nexon_api_proxy.def" ^
          /IMPLIB:"%OBJDIR%\nexon_api_x64.lib"
if errorlevel 1 (
    echo build_release: FAILED
    exit /b 1
)

echo === exports of built dll ===
dumpbin /nologo /exports "%OUTDIR%\nexon_api_x64.dll"
echo build_release: OK
endlocal
