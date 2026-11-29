# Perfis de anúncio (`adProfile`)

Atalho na query string. **Parâmetros explícitos na URL têm prioridade** sobre o perfil.

| `adProfile` | Uso típico | Defaults aplicados |
|-------------|------------|-------------------|
| `narrated-video` | Vídeo MP4 com narração (ex. X-Loto + VO) | `mediaType=video`, `videoAutoplay=true`, **`videoMuted=false`**, `videoControls=false`, `clickMedia=true`, `targetOpen=external`, `closeAfter=15` |
| `silent-video` | Loop mudo (preview, fundo) | `videoAutoplay=true`, `videoMuted=true`, `videoLoop=true` |
| `animated-banner` | GIF animado como `image` | `mediaType=image`, `closeAfter=15` |
| `static-banner` | JPEG/PNG estático | `mediaType=image` |

Sem `adProfile`: comportamento anterior (tudo manual na query).

## Exemplo — X-Loto (vídeo + Francisca)

Mínimo obrigatório além do perfil: `mediaSrc` e `targetUrl`.

```text
viewer.html?adProfile=narrated-video
  &mediaSrc=catalog/xloto/xloto-play-banner-with-vo.mp4
  &targetUrl=https://play.google.com/store/apps/details?id=com.packapps.xloto
  &ctaLabel=Baixar%20no%20Google%20Play
```

## GIF animado (sem áudio)

Use `mediaType=image` + ficheiro `.gif` (ou `adProfile=animated-banner`).

```text
viewer.html?adProfile=animated-banner
  &mediaSrc=catalog/xloto/xloto-play-banner-animated-16x9.gif
  &targetUrl=https://play.google.com/store/apps/details?id=com.packapps.xloto
  &targetOpen=external
```

## Vídeo — parâmetros finos

| Parâmetro | Narrated | Silent loop |
|-----------|----------|-------------|
| `videoAutoplay` | `true` | `true` |
| `videoMuted` | **`false`** | `true` |
| `videoLoop` | `false` | `true` |
| `videoControls` | `false` (ou `true` se quiser barra nativa) | `false` |

**Mobile:** alguns browsers bloqueiam autoplay com som até interação do usuário. O host já abriu o anúncio com um clique — na prática costuma funcionar; se falhar, o viewer mostra **Ativar som** quando estiver mudo.

## Quem produz o quê

| Peça | Dono sugerido |
|------|----------------|
| Banner / GIF / MP4 mux (criativo + VO) | Nexcreation / cliente (job `nxc-2026-0036`) |
| Viewer, countdown, CTA, `targetUrl` | **Ads-module-for-web** (Nextech) |

Ver demo: [`../samples/xloto-play-ads-module-demo.html`](../samples/xloto-play-ads-module-demo.html).