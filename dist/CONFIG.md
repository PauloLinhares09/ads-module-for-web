# CONFIG — query string do viewer.html

Todos os parâmetros vão na URL do iframe: `viewer.html?closeAfter=30&mediaType=image&mediaSrc=...`

Use `encodeURIComponent` em valores com espaços ou `&`.

| Parâmetro | Tipo | Default | Descrição |
|-----------|------|---------|-----------|
| `closeAfter` | número 0–120 | `30` | Segundos até liberar fechar |
| `showCountdown` | `true`/`false` | `true` | Exibe texto do countdown |
| `countdownLabel` | string | `Fechar em {s} s` | `{s}` = segundos restantes |
| `closeStyle` | `x`, `label`, `both` | `both` | Aparência do botão fechar |
| `closeLabel` | string | `Fechar` | Texto do botão |
| `mediaType` | `image`, `video`, `html`, `iframe` | — | **Obrigatório** |
| `mediaSrc` | string (URL ou path) | — | **Obrigatório** |
| `videoAutoplay` | boolean | `true` | Vídeo mudo + autoplay |
| `videoControls` | boolean | `false` | Controles nativos |
| `overlayColor` | cor CSS | `#000000` | Fundo do viewer |
| `locale` | `pt`, `en` | `pt` | Mensagens de erro |

## Paths relativos

`mediaSrc` é resolvido em relação à URL de `viewer.html`, não à página host. Ex.: host em `/lp/index.html` e viewer em `/lp/ads-module-for-web/viewer.html` → use `mediaSrc=examples/media/banner.jpg` (relativo à pasta do viewer) ou caminho absoluto a partir do site.

## postMessage

Ao fechar, o viewer envia:

```json
{ "type": "ads-module:closed", "version": "1.0.0" }
```

Opcional no host — ver README.

## Catálogo

Paths prontos (relativos ao `viewer.html`):

- `catalog/banner/sample-banner.jpg` — `mediaType=image`
- `catalog/html/sample-promo.html` — `mediaType=html`
- `catalog/video/sample-ads-module.mp4` — `mediaType=video`