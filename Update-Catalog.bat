@echo off
rem Regenerates data\catalog.json and data\catalog.js. Extra arguments go to the script (e.g. -CatalogRepository "C:\path").
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\Update-Catalog.ps1" %*
set RC=%ERRORLEVEL%
if not defined CWS_NOPAUSE pause
exit /b %RC%
