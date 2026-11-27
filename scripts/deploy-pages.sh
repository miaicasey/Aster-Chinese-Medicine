#!/bin/sh
# Builds the site and publishes it to the gh-pages branch for GitHub Pages.
# Usage: npm run deploy:pages
set -e
cd "$(dirname "$0")/.."
REMOTE=$(git remote get-url origin)
REPO=$(basename -s .git "$REMOTE")
OUT=$(mktemp -d)

npm run build
cp -R dist/. "$OUT"
PAGES_BASE="/$REPO" node scripts/rebase-for-pages.mjs "$OUT"
touch "$OUT/.nojekyll"   # keep folders that start with _ (Astro's /_astro assets)

cd "$OUT"
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -q -f "$REMOTE" gh-pages
cd - >/dev/null
rm -rf "$OUT"
echo "Published to gh-pages. Site: https://$(echo "$REMOTE" | sed -E 's#.*github.com[:/]([^/]+)/.*#\1#').github.io/$REPO/"
