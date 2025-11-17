#!/bin/bash

# Quick start script for Aerodrome Voting Analytics Website

echo "🗳️  Starting Aerodrome Voting Analytics Website..."
echo ""

# Check if port 8000 is available
if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  Port 8000 is already in use"
    echo "   Please stop the process using port 8000 or modify this script to use a different port"
    exit 1
fi

# Check for Python
if command -v python3 &> /dev/null; then
    echo "✅ Starting Python HTTP server on http://localhost:8000"
    echo "   Press Ctrl+C to stop"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ Starting Python HTTP server on http://localhost:8000"
    echo "   Press Ctrl+C to stop"
    echo ""
    python -m SimpleHTTPServer 8000
elif command -v php &> /dev/null; then
    echo "✅ Starting PHP server on http://localhost:8000"
    echo "   Press Ctrl+C to stop"
    echo ""
    php -S localhost:8000
else
    echo "❌ No suitable web server found"
    echo ""
    echo "Please install one of:"
    echo "  - Python 3 (python3 -m http.server)"
    echo "  - PHP (php -S localhost:8000)"
    echo "  - Node.js http-server (npx http-server)"
    echo ""
    echo "Or use any other local web server"
    exit 1
fi

