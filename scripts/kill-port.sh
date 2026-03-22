#!/bin/bash

# Kill process on specified port
PORT=${1:-4000}

echo "🔍 Checking for processes on port $PORT..."

PIDS=$(lsof -ti:$PORT)

if [ -z "$PIDS" ]; then
    echo "✅ Port $PORT is free"
else
    echo "🔪 Killing processes on port $PORT: $PIDS"
    kill -9 $PIDS
    echo "✅ Port $PORT is now free"
fi
