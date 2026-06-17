@echo off
title Decode Admin Dashboard Local Server
echo Starting Decode Admin Dashboard Local Server...
echo.

:: Check for Node.js / npx
where npx >nul 2>nul
if %errorlevel% equ 0 (
    echo [Node.js Detected] Launching local server via npx serve on port 3000...
    echo You can open: http://localhost:3000
    echo.
    npx serve .
    goto end
)

:: Check for Python
where python >nul 2>nul
if %errorlevel% equ 0 (
    echo [Python Detected] Node.js not found. Launching local server via Python on port 8080...
    echo You can open: http://localhost:8080
    echo.
    python -m http.server 8080
    goto end
)

:: Fallback if neither exists
echo [System Warning] Neither Node.js (npx) nor Python was found in your system environment PATH.
echo.
echo You can run the dashboard by double-clicking the "index.html" file in this directory.
echo.
pause

:end
