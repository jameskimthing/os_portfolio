#!/usr/bin/env bash
#
# deploy.sh — Deploy the os_portfolio SvelteKit static site on the VPS.
#
# Usage (on the VPS):
#   cd /opt/os_portfolio && ./deploy.sh
#   # or
#   /opt/os_portfolio/deploy.sh
#
# Adjust REPO_DIR and WEB_ROOT below if you cloned the repo elsewhere.
#
# NOTE: SvelteKit 2 requires Node.js 18.13+ (Node 20+ recommended).
#

set -euo pipefail

REPO_DIR="${REPO_DIR:-/opt/os_portfolio}"
WEB_ROOT="${WEB_ROOT:-/var/www/portfolio.jkim.app}"

if [ ! -d "$REPO_DIR" ]; then
	echo "Error: REPO_DIR does not exist: $REPO_DIR" >&2
	echo "Clone the repository first, e.g.:" >&2
	echo "  git clone <repo-url> $REPO_DIR" >&2
	exit 1
fi

cd "$REPO_DIR"

echo "--> Pulling latest changes..."
git pull --ff-only

echo "--> Installing dependencies..."
# If pnpm complains about esbuild build scripts, run once:
#   pnpm approve-builds esbuild
# then rerun this script.
pnpm install --frozen-lockfile

echo "--> Building static site..."
pnpm build

echo "--> Preparing web root..."
mkdir -p "$WEB_ROOT"

echo "--> Syncing build output to $WEB_ROOT..."
if command -v rsync >/dev/null 2>&1; then
	rsync -a --delete --checksum "$REPO_DIR/build/" "$WEB_ROOT/"
else
	echo "Warning: rsync not found; falling back to rm + cp" >&2
	rm -rf "${WEB_ROOT:?}"/*
	cp -r "$REPO_DIR/build/." "$WEB_ROOT/"
fi

echo "--> Deployment complete: $WEB_ROOT"
