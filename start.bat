@echo off
setlocal

rem Starts Waguri Bot on Windows. On Linux and macOS, use ./start.sh
rem
rem Where Lavalink is installed. Override it before calling the script:
rem     set LAVALINK_HOME=D:\Lavalink && start.bat
if "%LAVALINK_HOME%"=="" set "LAVALINK_HOME=C:\Lavalink"

cd /d "%~dp0"

echo Starting Waguri Bot...

if not exist "%~dp0.env" (
    echo [ERROR] .env not found. Copy .env.example to .env and fill it in.
    pause
    exit /b 1
)

if not exist "%~dp0node_modules\discord.js" (
    echo Installing Node.js dependencies...
    if exist "%~dp0package-lock.json" (
        call npm ci
    ) else (
        call npm install
    )
    if errorlevel 1 (
        echo [ERROR] Failed to install Node.js dependencies.
        pause
        exit /b 1
    )
)

if not exist "%LAVALINK_HOME%\Lavalink.jar" (
    echo [ERROR] Lavalink.jar not found in %LAVALINK_HOME%.
    echo [ERROR] Put Lavalink.jar there, set LAVALINK_HOME, or use Docker:
    echo [ERROR]     docker compose up -d
    pause
    exit /b 1
)

if not exist "%LAVALINK_HOME%\plugins\youtube-plugin-1.18.0.jar" (
    echo [WARN] Plugin not found at %LAVALINK_HOME%\plugins\youtube-plugin-1.18.0.jar
    echo [WARN] Create the plugins folder and place youtube-plugin-1.18.0.jar there.
)

for /f "tokens=5" %%P in ('netstat -ano ^| findstr ":2333" ^| findstr "LISTENING"') do (
    echo Stopping existing process on port 2333 PID %%P...
    taskkill /PID %%P /F > nul 2>&1
)

if not exist "%~dp0lavalink\application.yml" (
    echo [ERROR] %~dp0lavalink\application.yml not found.
    pause
    exit /b 1
)

echo Syncing Lavalink configuration...
copy /Y "%~dp0lavalink\application.yml" "%LAVALINK_HOME%\application.yml" > nul
if errorlevel 1 (
    echo [ERROR] Failed to sync Lavalink configuration.
    pause
    exit /b 1
)

echo Starting Lavalink in %LAVALINK_HOME%...
start "Lavalink" /D "%LAVALINK_HOME%" java -jar Lavalink.jar

echo Waiting for Lavalink to start (15s)...
ping -n 16 127.0.0.1 > nul

echo Registering slash commands...
node scripts/deploy-commands.js
if errorlevel 1 (
    echo [ERROR] Failed to register commands.
    pause
    exit /b 1
)

echo Waiting for stabilization (5s)...
ping -n 6 127.0.0.1 > nul

echo Starting bot...
node src/index.js

pause
