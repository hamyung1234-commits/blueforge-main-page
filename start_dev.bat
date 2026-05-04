@echo off
set PATH=%~dp0node-v22.14.0-win-x64;%PATH%
cd /d "%~dp0"
node -v
npm install
npm run dev
