#!/bin/sh
# Publish a built copy of the app (a gh-pages checkout) to Cloudflare (imedu-app).
# usage: tools/deploy-cf.sh /path/to/gh-pages-checkout
set -e
SRC="$1"; HERE="$(cd "$(dirname "$0")" && pwd)"; W="$HERE/cf-app"
[ -f "$SRC/index.html" ] || { echo "no index.html in $SRC"; exit 1; }
rsync -a --delete --exclude .git --exclude CNAME --exclude .nojekyll "$SRC/" "$W/site/"
cp "$W/_headers" "$W/site/_headers"
cd "$W" && npx --prefix "$HERE/../worker" wrangler deploy
