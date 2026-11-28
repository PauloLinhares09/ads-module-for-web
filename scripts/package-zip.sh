#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
VERSION="$(grep -Eo "ADS_MODULE_VERSION\s*=\s*['\"][^'\"]+['\"]" dist/viewer.js | head -1 | sed "s/.*['\"]\\([^'\"]*\\)['\"].*/\\1/")"
OUT="ads-module-for-web-v${VERSION}.zip"
rm -f "$OUT"
(cd dist && zip -r "$ROOT/$OUT" . -x '*.DS_Store')
echo "Created $OUT"