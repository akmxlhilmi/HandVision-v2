@echo off
cd /d "%~dp0"
where npm >nul 2>nul || (
  winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements || (pause & exit /b 1)
  set "PATH=%ProgramFiles%\nodejs;%PATH%"
)
if not exist node_modules call npm install || (pause & exit /b 1)
npm run dev -- --open
