@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "WEB_TEST_PORT=8175"
if not exist dist\index.html (
  node build.mjs || goto fallo
)
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $url='http://127.0.0.1:8175/'; $tcp=New-Object Net.Sockets.TcpClient; try { $busy=$tcp.ConnectAsync('127.0.0.1',8175).Wait(300) } catch { $busy=$false } finally { $tcp.Dispose() }; if(!$busy){ $server=Start-Process -FilePath (Get-Command node.exe).Source -ArgumentList 'server.mjs' -WorkingDirectory $PWD.Path -WindowStyle Hidden -PassThru; Start-Sleep -Milliseconds 750; if($server.HasExited){exit 1} }; if((Invoke-WebRequest $url -UseBasicParsing -TimeoutSec 5).Content -notmatch 'Sneakerwolf'){exit 1}"
if errorlevel 1 goto fallo
if /i not "%~1"=="--solo-servidor" start "" "http://127.0.0.1:8175/#catalogo"
exit /b 0
:fallo
echo No se pudo iniciar Sneakerwolf. Revisa Node.js y el puerto 8175.
pause
exit /b 1
