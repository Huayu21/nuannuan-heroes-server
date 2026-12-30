@echo off
setlocal
set "CSC=%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
if not exist "%CSC%" set "CSC=%WINDIR%\Microsoft.NET\Framework\v4.0.30319\csc.exe"
if not exist "%CSC%" (
    echo .NET Framework 4.x C# compiler not found.
    exit /b 1
)
set "MANIFEST=%TEMP%\villains-launcher.manifest"
> "%MANIFEST%" echo ^<?xml version="1.0" encoding="utf-8"?^>
>>"%MANIFEST%" echo ^<assembly xmlns="urn:schemas-microsoft-com:asm.v1" manifestVersion="1.0"^>
>>"%MANIFEST%" echo   ^<trustInfo xmlns="urn:schemas-microsoft-com:asm.v2"^>^<security^>^<requestedPrivileges^>
>>"%MANIFEST%" echo     ^<requestedExecutionLevel level="requireAdministrator" uiAccess="false"/^>
>>"%MANIFEST%" echo   ^</requestedPrivileges^>^</security^>^</trustInfo^>
>>"%MANIFEST%" echo ^</assembly^>
"%CSC%" /nologo /target:winexe /platform:x64 /optimize+ /out:"%~dp0..\launcher_x64.exe" /win32manifest:"%MANIFEST%" /r:System.Windows.Forms.dll /r:System.Drawing.dll "%~dp0Launcher.cs"
set "RESULT=%ERRORLEVEL%"
:done
del "%MANIFEST%"
if not "%RESULT%"=="0" exit /b %RESULT%
echo Built %~dp0..\launcher_x64.exe (x64)
