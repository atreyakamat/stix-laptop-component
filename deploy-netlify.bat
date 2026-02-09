@echo off
REM Netlify Deployment Script for Windows
REM This script builds and deploys your project to Netlify

echo.
echo ======================================
echo   Stix Laptop Component Deployment
echo ======================================
echo.

REM Check if netlify-cli is installed
netlify --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Netlify CLI not found!
    echo.
    echo Installing Netlify CLI globally...
    call npm install -g netlify-cli
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install Netlify CLI
        exit /b 1
    )
)

echo [1/3] Building project...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Build failed!
    exit /b 1
)

echo.
echo [2/3] Build successful!
echo.

REM Check if already logged in
netlify status >nul 2>&1
if %errorlevel% neq 0 (
    echo [3/3] Logging in to Netlify...
    call netlify login
)

echo.
echo [3/3] Deploying to Netlify...
echo.
call netlify deploy --prod

if %errorlevel% == 0 (
    echo.
    echo ======================================
    echo   Deployment Successful!
    echo ======================================
    echo.
    echo Your app is now live!
    echo Check the URL above to see your deployed site.
    echo.
    echo Embed URL: [your-url]/embed
    echo.
) else (
    echo.
    echo ======================================
    echo   Deployment Failed
    echo ======================================
    echo.
    echo Please check the error messages above.
    echo.
)

pause
