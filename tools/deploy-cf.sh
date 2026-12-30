#!/bin/sh
# Publish a static checkout to Cloudflare.
# usage: tools/deploy-cf.sh /path/to/gh-pages-checkout [app|landing]
#   app     (default) -> Worker imedu-app  (app.imedu.uz)
#   landing           -> Worker imedu-site (imedu.uz, www.imedu.uz)
set -e
SRC="$1"; WHICH="${2:-app}"; HERE="$(cd "$(dirname "$0")" && pwd)"; W="$HERE/cf-$WHICH"
[ -d "$W" ] || { echo "unknown target $WHICH"; exit 1; }
[ -f "$SRC/index.html" ] || { echo "no index.html in $SRC"; exit 1; }
rsync -a --delete --exclude .git --exclude CNAME --exclude .nojekyll "$SRC/" "$W/site/"
cp "$W/_headers" "$W/site/_headers"
cd "$W" && npx --prefix "$HERE/../worker" wrangler deploy
