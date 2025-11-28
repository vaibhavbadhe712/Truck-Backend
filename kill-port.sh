#!/bin/bash
# Script to kill process running on port 3000

PORT=${1:-3000}

echo "Killing process on port $PORT..."
lsof -ti:$PORT | xargs kill -9 2>/dev/null

if [ $? -eq 0 ]; then
    echo "✓ Process on port $PORT killed successfully"
else
    echo "No process found on port $PORT"
fi
