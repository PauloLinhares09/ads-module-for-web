# Releases

## v1.1.2 — 2026-11-29

- **`adProfile`**: `narrated-video`, `silent-video`, `animated-banner`, `static-banner`
- Query params override profile defaults; `videoLoop` for silent loops
- Docs: `documentation/AD-PROFILES.md`; wizard profile selector
- XLoto catalog: VO MP4 + animated GIF entries; demo uses `adProfile=narrated-video`

## v1.1.0 — 2026-11-29

- Catálogo hardcoded (`catalog/`) com banner JPEG, HTML e vídeo MP4
- Documentação em `documentation/` (QUICKSTART, CONFIG, HOST)
- **targetUrl** + **targetOpen** (default `same`) + CTA e clique na mídia
- `postMessage`: `ads-module:closed`, `ads-module:click`
- Sample: `samples/catalog-showcase.html`
- Pacote: `ads-module-for-web-v1.1.0.zip` via `scripts/package-zip.sh`

## v1.0.0 — 2026-11-28

- Viewer iframe, countdown, mídia image/video/html/iframe
- Setup wizard, demo Ena12h