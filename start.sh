#!/usr/bin/env bash
# Starts Waguri Bot on Linux and macOS. The equivalent of start.bat on Windows.
set -euo pipefail
cd "$(dirname "$0")"

echo "Starting ${BRAND_NAME:-Waguri Bot}..."

if [ ! -f .env ]; then
    echo "[ERROR] .env not found. Copy .env.example to .env and fill it in."
    exit 1
fi

if [ ! -d node_modules/discord.js ]; then
    echo "Installing Node.js dependencies..."
    if [ -f package-lock.json ]; then npm ci; else npm install; fi
fi

if command -v docker >/dev/null 2>&1; then
    echo "Starting Lavalink via Docker..."
    docker compose up -d

    echo "Waiting for Lavalink to become healthy..."
    for _ in $(seq 1 30); do
        status=$(docker inspect -f '{{.State.Health.Status}}' nerdbot-lavalink 2>/dev/null || echo starting)
        [ "$status" = "healthy" ] && break
        sleep 2
    done
else
    echo "[WARN] Docker not found. Start Lavalink yourself before continuing."
fi

echo "Registering slash commands..."
node scripts/deploy-commands.js

echo "Starting bot..."
exec node src/index.js
