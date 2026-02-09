#!/bin/bash
# Netlify Deployment Script for Mac/Linux
# This script builds and deploys your project to Netlify

echo ""
echo "======================================"
echo "  Stix Laptop Component Deployment"
echo "======================================"
echo ""

# Check if netlify-cli is installed
if ! command -v netlify &> /dev/null; then
    echo "[ERROR] Netlify CLI not found!"
    echo ""
    echo "Installing Netlify CLI globally..."
    npm install -g netlify-cli
    
    if [ $? -ne 0 ]; then
        echo "[ERROR] Failed to install Netlify CLI"
        exit 1
    fi
fi

echo "[1/3] Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "[ERROR] Build failed!"
    exit 1
fi

echo ""
echo "[2/3] Build successful!"
echo ""

# Check if already logged in
netlify status &> /dev/null
if [ $? -ne 0 ]; then
    echo "[3/3] Logging in to Netlify..."
    netlify login
fi

echo ""
echo "[3/3] Deploying to Netlify..."
echo ""
netlify deploy --prod

if [ $? -eq 0 ]; then
    echo ""
    echo "======================================"
    echo "  Deployment Successful!"
    echo "======================================"
    echo ""
    echo "Your app is now live!"
    echo "Check the URL above to see your deployed site."
    echo ""
    echo "Embed URL: [your-url]/embed"
    echo ""
else
    echo ""
    echo "======================================"
    echo "  Deployment Failed"
    echo "======================================"
    echo ""
    echo "Please check the error messages above."
    echo ""
fi
