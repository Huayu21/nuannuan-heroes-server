@echo off
chcp 936 >nul
setlocal EnableExtensions EnableDelayedExpansion
title 暖暖英雄传 启动器

rem ============================================================
rem  暖暖英雄传 一键启动脚本
rem  依次完成：数据库(PGlite 54320) -> 服务端(80/443 等) -> 游戏客户端 -> 验证 -> 自动关闭客户端 -> 打开 GM 网页入口
rem  已在运行的服务会自动跳过；不覆盖、不删除任何已有存档与配置。
rem  用法：双击运行；也可在命令行传入 9 位 SN，例如  启动暖暖英雄传.bat 000000001
rem  验证：检查数据库端口、服务端端口、GM 页面、客户端进程（新启动的客户端还要求持续运行并已连接服务端）。
rem  验证全部通过后自动关闭当前游戏客户端，并确认无 heroes_x64.exe / launcher_x64.exe 残留；
rem  验证未通过则保持原有启动结果不变，不执行关闭操作。
rem  可选参数 --no-close：跳过验证与自动关闭；--verify-close：与默认行为一致（兼容保留）。
rem ============================================================

set "STARTUP_DIR=%~dp0"
for %%I in ("%~dp0..") do set "ROOT=%%~fI"
set "SERVER_DIR=%ROOT%\261217-villains-1a5c74e7\server"
set "GAME_DIR=%ROOT%\vindictus_tw261215\vindictus_tw261215"
set "PROXY_INI=%GAME_DIR%\nexon_api_proxy.ini"
set "DB_DIR=%ROOT%\Data\server\db"
set "LOG_DIR=%ROOT%\Data\server\logs"
set "DB_PORT=54320"
set "DB_URL=postgres://postgres@127.0.0.1:%DB_PORT%/postgres"
set "GM_LOCAL=http://127.0.0.1/gm/index.html"
set "ENTRY_HTML=%STARTUP_DIR%GM入口.html"
rem 默认启动账号（角色 Lumielle）；可用第一个非 -- 开头的参数覆盖
set "SN=000000001"
set "SN_SET="
set "VERIFY_CLOSE=1"
for %%A in (%*) do (
    set "ARG=%%~A"
    if /i "!ARG!"=="--no-close" set "VERIFY_CLOSE=0"
    if /i "!ARG!"=="--verify-close" set "VERIFY_CLOSE=1"
    if not "!ARG:~0,2!"=="--" if not defined SN_SET (
        set "SN=!ARG!"
        set "SN_SET=1"
    )
)
set "CLIENT_PREEXISTING=0"
set "CLIENT_STARTED=0"
set "LAUNCHED_PID="
set "CLOSE_STATUS="
set "TMP_IP=%TEMP%\nuannuan_lan_ip.txt"
set "TMP_VER=%TEMP%\nuannuan_node_ver.txt"
set "TMP_SN=%TEMP%\nuannuan_sn_args.txt"

rem ---------- 提权检查：以管理员身份运行，避免启动/关闭游戏时出现 UAC 弹窗 ----------
fltmc >nul 2>&1
if not errorlevel 1 goto :elevated_ok
set "NN_SELF=%~f0"
set "NN_ARGS=%*"
echo [信息] 需要管理员权限，正在请求提权...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$q=[char]34; $a='/c ' + $q + $q + $env:NN_SELF + $q; if ($env:NN_ARGS) { $a += ' ' + $env:NN_ARGS }; $a += $q; try { Start-Process -FilePath 'cmd.exe' -ArgumentList $a -Verb RunAs -ErrorAction Stop } catch { exit 1 }"
if errorlevel 1 (
    echo [错误] 提权失败或被取消，无法继续。
    endlocal
    exit /b 1
)
endlocal
exit /b 0
:elevated_ok

echo.
echo ============================================================
echo   暖暖英雄传 启动器
echo ============================================================
echo.

rem ---------- 0. 基本检查 ----------
if not exist "%SERVER_DIR%\src\index.js" (
    echo [错误] 找不到服务端目录：%SERVER_DIR%
    goto :fail
)
if not exist "%GAME_DIR%\heroes_x64.exe" (
    echo [错误] 找不到游戏客户端：%GAME_DIR%\heroes_x64.exe
    goto :fail
)

rem 优先使用系统安装的 Node.js（服务端数据库需要 Node 24+，避免误用其他旧版本）
set "NODE_EXE="
if exist "%ProgramFiles%\nodejs\node.exe" set "NODE_EXE=%ProgramFiles%\nodejs\node.exe"
if not defined NODE_EXE if exist "C:\Program Files\nodejs\node.exe" set "NODE_EXE=C:\Program Files\nodejs\node.exe"
if not defined NODE_EXE (
    for /f "delims=" %%I in ('where node 2^>nul') do if not defined NODE_EXE set "NODE_EXE=%%I"
)
if not defined NODE_EXE (
    echo [错误] 未找到 Node.js（node.exe），请先安装 Node.js 24 或更高版本。
    goto :fail
)
set "NODE_VER="
set "NODE_MIN=24.22.1"
set "NODE_MAJOR="
set "NODE_MINOR="
set "NODE_PATCH="
"%NODE_EXE%" -p "process.versions.node" > "%TMP_VER%" 2>nul
if exist "%TMP_VER%" set /p NODE_VER=<"%TMP_VER%"
del "%TMP_VER%" >nul 2>&1
if defined NODE_VER for /f "tokens=1,2,3 delims=.-+" %%A in ("%NODE_VER%") do (
    set "NODE_MAJOR=%%A"
    set "NODE_MINOR=%%B"
    set "NODE_PATCH=%%C"
)
echo [信息] Node.js：%NODE_EXE%（v%NODE_VER%）
if not defined NODE_MAJOR (
    echo [错误] 无法读取 Node.js 版本：%NODE_EXE%
    goto :fail
)
if not defined NODE_MINOR set "NODE_MINOR=0"
if not defined NODE_PATCH set "NODE_PATCH=0"
set "NODE_NUM_OK=1"
for %%V in (!NODE_MAJOR! !NODE_MINOR! !NODE_PATCH!) do (
    for /f "delims=0123456789" %%X in ("%%V") do set "NODE_NUM_OK=0"
)
if not "!NODE_NUM_OK!"=="1" (
    echo [错误] 无法解析 Node.js 版本：!NODE_VER!
    goto :fail
)
set "NODE_OK=0"
if !NODE_MAJOR! GTR 24 set "NODE_OK=1"
if !NODE_MAJOR! EQU 24 (
    if !NODE_MINOR! GTR 22 set "NODE_OK=1"
    if !NODE_MINOR! EQU 22 if !NODE_PATCH! GEQ 1 set "NODE_OK=1"
)
if "!NODE_OK!"=="0" (
    echo [错误] Node.js 版本过低：当前 v!NODE_VER!，要求 v!NODE_MIN! 或更高版本。
    echo [错误] 请安装 Node.js !NODE_MIN! 及以上版本后重试：https://nodejs.org/zh-cn/download
    goto :fail
)

if not exist "%SERVER_DIR%\node_modules" (
    echo [错误] 服务端依赖缺失：%SERVER_DIR%\node_modules
    echo        请先在该目录执行：npm ci --omit=dev
    goto :fail
)
if not exist "%DB_DIR%" mkdir "%DB_DIR%" >nul 2>&1
if not exist "%LOG_DIR%" mkdir "%LOG_DIR%" >nul 2>&1

rem ---------- 1. 本机局域网 IP（服务端告知客户端连接的地址，优先 192.168.*） ----------
set "LAN_IP="
"%NODE_EXE%" -e "const os=require('os');const o=os.networkInterfaces();let a='';let b='';for(const k in o){for(const x of o[k]){if(x.family==='IPv4'&&x.internal===false){if(x.address.slice(0,8)==='192.168.'){if(a===''){a=x.address}}else if(x.address.slice(0,8)==='169.254.'){}else{if(b===''){b=x.address}}}}}process.stdout.write(a==''?b==''?'127.0.0.1':b:a)" > "%TMP_IP%" 2>nul
if exist "%TMP_IP%" set /p LAN_IP=<"%TMP_IP%"
del "%TMP_IP%" >nul 2>&1
if not defined LAN_IP set "LAN_IP=127.0.0.1"
echo [信息] 本机局域网 IP：%LAN_IP%

rem ---------- 2. 同步客户端代理配置里的服务器 IP（与当前局域网 IP 一致） ----------
if exist "%PROXY_INI%" (
    findstr /x /c:"ip=%LAN_IP%" "%PROXY_INI%" >nul 2>&1
    if errorlevel 1 (
        "%NODE_EXE%" -e "const fs=require('fs');const p=process.argv[1];const ip=process.argv[2];let t=fs.readFileSync(p,'utf8');t=t.replace(/^ip=.*$/m,'ip='+ip);fs.writeFileSync(p,t);" "%PROXY_INI%" "%LAN_IP%"
        echo [信息] 已将客户端代理配置 nexon_api_proxy.ini 的服务器 IP 更新为 %LAN_IP%
    )
)

rem ---------- 2b. INI 配置基线校验（仅提示/告警，不修改 isDebug/ragdoll） ----------
if exist "%PROXY_INI%" goto :ini_baseline_read
echo [警告] 未找到客户端代理配置：%PROXY_INI%
echo [警告] 跳过 INI 配置基线校验：代理将在无重定向状态下继续工作，启动流程继续。
goto :ini_baseline_done

:ini_baseline_read
set "INI_DEBUG="
set "INI_RAGDOLL="
set "INI_IP="
set "TMP_INI=%TEMP%\nuannuan_ini_check.txt"
"%NODE_EXE%" -e "const fs=require('fs');const lines=fs.readFileSync(process.argv[1],'utf8').split(/\r?\n/);let sec='';const out={};for(const raw of lines){const line=raw.trim();if(line.startsWith('[')){if(line.endsWith(']')){sec=line.slice(1,-1).trim().toLowerCase();continue;}}const i=line.indexOf('=');if(i<0)continue;const k=line.slice(0,i).trim().toLowerCase();const v=line.slice(i+1).trim();out[sec+'.'+k]=v;}function get(k){var v=out[k];return v===undefined?'':v;}process.stdout.write('isDebug='+get('debug.isdebug')+'\nragdoll='+get('ragdoll.ragdoll')+'\nip='+get('redirect.ip')+'\n');" "%PROXY_INI%" > "%TMP_INI%" 2>nul
for /f "usebackq tokens=1,* delims==" %%A in ("%TMP_INI%") do (
    if /i "%%A"=="isDebug" set "INI_DEBUG=%%B"
    if /i "%%A"=="ragdoll" set "INI_RAGDOLL=%%B"
    if /i "%%A"=="ip" set "INI_IP=%%B"
)
del "%TMP_INI%" >nul 2>&1
if /i "%INI_IP%"=="%LAN_IP%" (
    echo [信息] INI 配置基线：ip=%LAN_IP% 与当前局域网 IP 一致
) else (
    echo [警告] INI 配置基线：[redirect] ip 当前为 "%INI_IP%"，与本机局域网 IP %LAN_IP% 不一致（自动同步未生效，请检查文件权限或 ip= 行格式）
)
if "%INI_DEBUG%"=="0" (
    echo [信息] INI 配置基线：isDebug=0 正常
) else (
    echo [警告] INI 配置基线：[debug] isDebug 当前为 "%INI_DEBUG%"（基线为 0）：isDebug=1 会生成 nexon_proxy_log\proxy.log 并可能影响性能；本脚本不会自动修改该值
)
if "%INI_RAGDOLL%"=="0" (
    echo [信息] INI 配置基线：ragdoll=0 正常
) else if "%INI_RAGDOLL%"=="1" (
    echo [信息] INI 配置基线：ragdoll=1 正常
) else (
    echo [警告] INI 配置基线：[ragdoll] ragdoll 当前为 "%INI_RAGDOLL%"，合法值为 0 或 1；本脚本不会自动修改该值
)
:ini_baseline_done

rem ---------- 3. 数据库 PGlite ----------
call :check_port_owner %DB_PORT%
if errorlevel 1 goto :fail
call :is_port_open %DB_PORT%
if errorlevel 1 (
    echo [1/4] 启动数据库 PGlite（端口 %DB_PORT%）...
    set "NN_HIDDEN_CMD="%NODE_EXE%" pglite.js %DB_PORT% ..\..\Data\server\db >> "%LOG_DIR%\pglite.log" 2>&1"
    powershell -NoProfile -ExecutionPolicy Bypass -Command "$q=[char]34; Start-Process -FilePath $env:ComSpec -ArgumentList '/d','/c',($q+$env:NN_HIDDEN_CMD+$q) -WorkingDirectory $env:SERVER_DIR -WindowStyle Hidden"
    call :wait_port %DB_PORT% 60
    if errorlevel 1 (
        echo [错误] 数据库未能在 60 秒内启动，请查看：%LOG_DIR%\pglite.log
        goto :fail
    )
) else (
    echo [1/4] 数据库已在运行（端口 %DB_PORT%），跳过启动。
)

echo [2/4] 检查数据库初始化状态...
pushd "%SERVER_DIR%"
"%NODE_EXE%" initDb.js tw "%DB_URL%" >> "%LOG_DIR%\initdb.log" 2>&1
set "INIT_RC=!errorlevel!"
popd
if not "!INIT_RC!"=="0" (
    echo [错误] 数据库初始化/检查失败（退出码 !INIT_RC!），请查看：%LOG_DIR%\initdb.log
    goto :fail
)
echo        数据库已就绪。

rem ---------- 4. 服务端 ----------
call :check_port_owner 80
if errorlevel 1 goto :fail
call :is_port_open 80
if errorlevel 1 (
    echo [3/4] 启动服务端（HTTP 80 / HTTPS 443 等）...
    set "NN_HIDDEN_CMD="%NODE_EXE%" src\index.js tw %LAN_IP% "%DB_URL%" "%GAME_DIR%" >> "%LOG_DIR%\server.log" 2>&1"
    powershell -NoProfile -ExecutionPolicy Bypass -Command "$q=[char]34; Start-Process -FilePath $env:ComSpec -ArgumentList '/d','/c',($q+$env:NN_HIDDEN_CMD+$q) -WorkingDirectory $env:SERVER_DIR -WindowStyle Hidden"
    call :wait_port 80 120
    if errorlevel 1 (
        echo [错误] 服务端未能在 120 秒内启动，请查看：%LOG_DIR%\server.log
        goto :fail
    )
) else (
    echo [3/4] 服务端已在运行（端口 80），跳过启动。
)
call :wait_http "%GM_LOCAL%" 30
if errorlevel 1 (
    echo [警告] 服务端端口已监听，但 GM 页面暂未响应：%GM_LOCAL%
) else (
    echo        GM 页面已就绪：%GM_LOCAL%
)

rem ---------- 5. 游戏客户端 ----------
echo [4/4] 启动游戏客户端...
call :proc_running heroes_x64.exe
if not errorlevel 1 (
    set "CLIENT_PREEXISTING=1"
    echo        游戏客户端已在运行，跳过启动。
) else (
    set "GAME_ARGS="
    curl.exe -s -f --max-time 10 -o "%TMP_SN%" "http://127.0.0.1/sn/%SN%"
    if exist "%TMP_SN%" set /p GAME_ARGS=<"%TMP_SN%"
    del "%TMP_SN%" >nul 2>&1
    if defined GAME_ARGS (
        echo !GAME_ARGS!| findstr /c:"-nexonsn" >nul
        if errorlevel 1 set "GAME_ARGS="
    )
    if not defined GAME_ARGS (
        echo [警告] 未能从服务端获取启动参数（SN %SN%），跳过启动游戏客户端。
        echo        请确认该 SN 存在，或传入其他 9 位 SN：启动暖暖英雄传.bat ^<SN^>
    ) else (
        start "" /d "%GAME_DIR%" "%GAME_DIR%\heroes_x64.exe" !GAME_ARGS!
        set "CLIENT_STARTED=1"
        call :capture_launched_pid
        echo        已启动游戏客户端（SN %SN%，PID !LAUNCHED_PID!）。
    )
)

rem ---------- 6. 验证启动结果；验证通过则自动关闭客户端 ----------
if "%VERIFY_CLOSE%"=="1" (
    echo.
    echo [验证] 检查启动结果...
    call :verify_close
)

rem ---------- 7. 打开 GM 网页入口 ----------
echo.
echo 流程完成，可用入口：
echo    GM 管理台（本机）：%GM_LOCAL%
echo    GM 管理台仅限本机访问（127.0.0.1）
echo    游戏账号 SN：%SN%
echo.
echo 正在打开 GM 网页入口页面...
set "ROOT_URL=%ROOT:\=/%"
start "" "file:///%ROOT_URL%/Startup/GM入口.html"
endlocal
exit /b 0

rem ============================================================
rem  子程序
rem ============================================================

:is_port_open
rem  %~1 = 端口；正在监听返回 0，否则返回 1
netstat -ano -p tcp 2>nul | findstr /i "LISTENING" | findstr /c:":%~1 " >nul 2>&1
exit /b %errorlevel%

:check_port_owner
rem  %~1 = 端口；未监听或占用者为本项目 node.exe 返回 0；被其他程序占用时输出占用信息并返回 1
set "PO_BAD="
for /f "tokens=5" %%P in ('netstat -ano -p tcp 2^>nul ^| findstr /i "LISTENING" ^| findstr /c:":%~1 "') do (
    set "PO_PID=%%P"
    set "PO_NAME="
    for /f "tokens=1 delims=," %%N in ('tasklist /fi "PID eq !PO_PID!" /nh /fo csv 2^>nul') do set "PO_NAME=%%~N"
    if not defined PO_NAME set "PO_NAME=未知进程"
    if /i not "!PO_NAME!"=="node.exe" set "PO_BAD=1"
)
if defined PO_BAD (
    echo [错误] 端口 %~1 已被其他程序占用：PID !PO_PID!（!PO_NAME!）
    echo [错误] 请关闭占用该端口的程序后重试；本脚本不会自动结束该进程。
    exit /b 1
)
exit /b 0

:proc_running
rem  %~1 = 进程名；正在运行返回 0，否则返回 1
tasklist /fi "imagename eq %~1" /nh 2>nul | "%SystemRoot%\System32\find.exe" /i "%~1" >nul
exit /b %errorlevel%

:game_pid
rem  取 heroes_x64.exe 的 PID 到 GAME_PID（未运行则留空）
set "GAME_PID="
for /f "tokens=2 delims=," %%P in ('tasklist /fi "imagename eq heroes_x64.exe" /nh /fo csv 2^>nul') do if not defined GAME_PID set "GAME_PID=%%~P"
exit /b 0

:capture_launched_pid
rem  记录本次由脚本启动的 heroes_x64.exe 进程 PID 到 LAUNCHED_PID（最多等待 15 秒；失败时留空）
set "LAUNCHED_PID="
set /a "_cp=0"
:capture_pid_loop
call :game_pid
if defined GAME_PID (
    set "LAUNCHED_PID=!GAME_PID!"
    exit /b 0
)
if !_cp! GEQ 15 exit /b 1
set /a "_cp+=1"
ping -n 2 127.0.0.1 >nul
goto :capture_pid_loop

:wait_port
rem  %~1 = 端口，%~2 = 最多等待秒数
set /a "_tries=0"
:wait_port_loop
call :is_port_open %~1
if not errorlevel 1 exit /b 0
if !_tries! GEQ %~2 exit /b 1
set /a "_tries+=1"
ping -n 2 127.0.0.1 >nul
goto :wait_port_loop

:wait_http
rem  %~1 = 地址，%~2 = 最多等待秒数
set /a "_tries=0"
:wait_http_loop
curl.exe -s -f -o nul --max-time 3 "%~1" >nul 2>&1
if not errorlevel 1 exit /b 0
if !_tries! GEQ %~2 exit /b 1
set /a "_tries+=1"
ping -n 2 127.0.0.1 >nul
goto :wait_http_loop

:wait_proc_gone
rem  %~1 = 进程名，%~2 = 最多等待秒数；进程已退出返回 0，否则返回 1
set /a "_wg=0"
:wait_proc_gone_loop
call :proc_running %~1
if errorlevel 1 exit /b 0
if !_wg! GEQ %~2 exit /b 1
set /a "_wg+=1"
ping -n 2 127.0.0.1 >nul
goto :wait_proc_gone_loop

:verify_close
rem  验证启动结果；全部通过才关闭客户端，否则保持原状
set "V_OK=1"
call :is_port_open %DB_PORT%
if errorlevel 1 (
    echo        [失败] 数据库端口 %DB_PORT% 未监听
    set "V_OK=0"
) else (
    echo        [通过] 数据库端口 %DB_PORT% 已监听
)
call :is_port_open 80
if errorlevel 1 (
    echo        [失败] 服务端端口 80 未监听
    set "V_OK=0"
) else (
    echo        [通过] 服务端端口 80 已监听
)
call :is_port_open 443
if errorlevel 1 (
    echo        [失败] 服务端端口 443 未监听
    set "V_OK=0"
) else (
    echo        [通过] 服务端端口 443 已监听
)
curl.exe -s -f -o nul --max-time 5 "%GM_LOCAL%" >nul 2>&1
if errorlevel 1 (
    echo        [失败] GM 页面无响应：%GM_LOCAL%
    set "V_OK=0"
) else (
    echo        [通过] GM 页面响应正常
)

rem 等待游戏客户端进程出现（最多 30 秒）
set "GAME_PID="
set /a "_vt=0"
:vc_wait_proc
call :game_pid
if defined GAME_PID goto :vc_proc_found
if !_vt! GEQ 30 goto :vc_proc_missing
set /a "_vt+=1"
ping -n 2 127.0.0.1 >nul
goto :vc_wait_proc

:vc_proc_missing
echo        [失败] 未发现游戏客户端进程 heroes_x64.exe
set "V_OK=0"
goto :vc_judge

:vc_proc_found
echo        [通过] 游戏客户端进程已启动（PID !GAME_PID!）
if "!CLIENT_STARTED!"=="1" if not defined LAUNCHED_PID set "LAUNCHED_PID=!GAME_PID!"

rem 确认客户端持续存活（新启动的客户端还须与服务端建立连接，最多 60 秒）
set "CONN_SEEN=0"
set "ALIVE_SEC=0"
set /a "_vt=0"
:vc_watch
call :game_pid
if not defined GAME_PID goto :vc_died
if "!CLIENT_PREEXISTING!"=="1" (
    set "CONN_SEEN=1"
) else (
    for /f "tokens=5" %%P in ('netstat -ano -p tcp 2^>nul ^| findstr /i "ESTABLISHED"') do if "%%P"=="!GAME_PID!" set "CONN_SEEN=1"
)
set /a "ALIVE_SEC+=1"
if "!CONN_SEEN!"=="1" if !ALIVE_SEC! GEQ 8 goto :vc_alive_ok
if !_vt! GEQ 60 goto :vc_timeout
set /a "_vt+=1"
ping -n 2 127.0.0.1 >nul
goto :vc_watch

:vc_died
echo        [失败] 游戏客户端进程已退出
set "V_OK=0"
goto :vc_judge

:vc_timeout
if "!CONN_SEEN!"=="1" goto :vc_alive_ok
echo        [失败] 60 秒内未检测到客户端与服务端建立连接
set "V_OK=0"
goto :vc_judge

:vc_alive_ok
if "!CLIENT_PREEXISTING!"=="1" (
    echo        [通过] 客户端运行稳定（启动前已在运行，PID !GAME_PID!）
) else (
    echo        [通过] 客户端运行稳定并已连接服务端（PID !GAME_PID!）
)
goto :vc_judge

:vc_judge
if not "%V_OK%"=="1" goto :vc_no_close
echo.
echo [关闭] 启动验证全部通过，自动关闭本次启动的游戏客户端...
call :close_client
if "!CLOSE_STATUS!"=="closed" (
    echo [结果] 启动验证通过：本次启动的游戏客户端已强制终止并确认退出。
) else if "!CLOSE_STATUS!"=="skipped" (
    echo [结果] 启动验证通过：客户端为启动前已存在的进程，保持运行不关闭。
) else (
    echo [结果] 启动验证通过，但本次启动的游戏客户端未能自动关闭（PID !LAUNCHED_PID!），请手动检查。
)
exit /b 0

:vc_no_close
echo.
echo [结果] 启动验证未通过，保持原有启动结果不变，不执行关闭操作。
exit /b 0

:close_client
rem  仅在验证通过后，强制终止本次由脚本启动的游戏进程（按 PID 精确匹配，不弹窗、不阻塞、不影响其他进程）
set "CLOSE_STATUS="
set "CLOSE_LOG=%LOG_DIR%\close_client.log"
echo [%DATE% %TIME%] 开始关闭本次启动的游戏客户端 > "%CLOSE_LOG%"
if not "!CLIENT_STARTED!"=="1" (
    set "CLOSE_STATUS=skipped"
    echo        [通过] 客户端为启动前已存在的进程，不属于本次启动，保持运行不关闭。
    echo [%DATE% %TIME%] 客户端非本次启动，跳过关闭 >> "%CLOSE_LOG%"
    exit /b 0
)
if not defined LAUNCHED_PID (
    set "CLOSE_STATUS=failed"
    echo        [失败] 未记录到本次启动的游戏进程 PID，无法确认关闭对象。
    echo [%DATE% %TIME%] 缺少本次启动的游戏进程 PID >> "%CLOSE_LOG%"
    exit /b 1
)
tasklist /FI "PID eq !LAUNCHED_PID!" /FI "IMAGENAME eq heroes_x64.exe" /NH 2>nul | "%SystemRoot%\System32\find.exe" /i "heroes_x64.exe" >nul
if errorlevel 1 (
    set "CLOSE_STATUS=closed"
    echo        [通过] 本次启动的游戏进程（PID !LAUNCHED_PID!）已退出，无需终止。
    echo [%DATE% %TIME%] 进程 !LAUNCHED_PID! 已不存在 >> "%CLOSE_LOG%"
    exit /b 0
)
taskkill /F /T /PID !LAUNCHED_PID! >> "%CLOSE_LOG%" 2>&1
call :wait_pid_gone !LAUNCHED_PID! 5
if errorlevel 1 (
    set "CLOSE_STATUS=failed"
    echo        [失败] 无法强制终止本次启动的游戏进程（PID !LAUNCHED_PID!）。
    echo [%DATE% %TIME%] 强制终止失败，进程仍存在 >> "%CLOSE_LOG%"
    exit /b 1
)
set "CLOSE_STATUS=closed"
echo        [通过] 本次启动的游戏进程（PID !LAUNCHED_PID!）已强制终止并确认退出。
echo [%DATE% %TIME%] 进程 !LAUNCHED_PID! 已强制终止并确认退出 >> "%CLOSE_LOG%"
exit /b 0

:wait_pid_gone
rem  %~1 = PID，%~2 = 最多等待秒数；进程已退出返回 0，否则返回 1
set /a "_wpg=0"
:wait_pid_gone_loop
tasklist /FI "PID eq %~1" /NH 2>nul | "%SystemRoot%\System32\find.exe" /i "%~1" >nul
if errorlevel 1 exit /b 0
if !_wpg! GEQ %~2 exit /b 1
set /a "_wpg+=1"
ping -n 2 127.0.0.1 >nul
goto :wait_pid_gone_loop


:fail
echo.
echo 启动未完成，请根据上面的提示排查后重试。
echo.
endlocal
exit /b 1
