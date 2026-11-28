# Ads-module-for-web

Iframe fullscreen para páginas HTML estáticas. UX tipo **interstitial / rewarded** mobile: countdown antes de liberar o botão fechar. Configuração **hardcoded** na query string do `viewer.html`. Sem servidor, sem rede de anúncios.

**Versão:** ver `ADS_MODULE_VERSION` em `dist/viewer.js`.

## Instalação rápida

1. Copie a pasta `dist/` (ou o zip `ads-module-for-web-vX.Y.Z.zip`) para ao lado do seu `index.html`, por exemplo `./ads-module-for-web/`.
2. No `<head>` da LP:

```html
<link rel="stylesheet" href="./ads-module-for-web/host-snippet.css">
```

3. Iframe (inicialmente oculto):

```html
<iframe
  id="meu-anuncio"
  class="ads-module-for-web"
  hidden
  src="./ads-module-for-web/viewer.html?closeAfter=30&mediaType=image&mediaSrc=./ads-module-for-web/examples/media/placeholder-banner.svg"
  title="Anúncio"
  allow="autoplay; fullscreen"
  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
></iframe>
```

4. Botão para exibir (opcional — padrão gate manual):

```html
<button type="button" onclick="document.getElementById('meu-anuncio').hidden = false">
  Ver oferta
</button>
```

5. (Opcional) Esconder o iframe quando o usuário fechar:

```html
<script>
  window.addEventListener('message', function (ev) {
    if (ev.data && ev.data.type === 'ads-module:closed') {
      var el = document.getElementById('meu-anuncio');
      if (el) el.hidden = true;
    }
  });
</script>
```

## Catálogo hardcoded (`dist/catalog/`)

Criativos de exemplo versionados no próprio pacote (sem API):

```text
dist/catalog/
  manifest.json
  banner/sample-banner.jpg
  html/sample-promo.html
  video/sample-ads-module.mp4
```

**Sample interativo:** sirva `dist/` e abra `samples/catalog-showcase.html` (três botões → um tipo de mídia cada).

## Documentação (`dist/documentation/`)

| Arquivo | Uso |
|---------|-----|
| [QUICKSTART.md](dist/documentation/QUICKSTART.md) | Como embedar na LP |
| [CONFIG-REFERENCE.md](dist/documentation/CONFIG-REFERENCE.md) | Parâmetros obrigatórios (`mediaType`, `mediaSrc`, `targetUrl`, `targetOpen`) |
| [HOST-INTEGRATION.md](dist/documentation/HOST-INTEGRATION.md) | `postMessage` fechar + clique |

**v1.1.0+:** botão CTA + clique na mídia → `targetUrl`. Padrão `targetOpen=same`; use `external` para Play/App Store.

## Wizard

Abra `dist/tools/setup-wizard.html` no navegador (duplo clique ou servidor estático local). Ele gera o snippet completo.

## Parâmetros

Documentação completa: [`dist/CONFIG.md`](dist/CONFIG.md).

## Tipos de mídia

| `mediaType` | Uso |
|-------------|-----|
| `image` | Banner, GIF via `<img>` |
| `video` | MP4/WebM (`playsinline`, autoplay muted por padrão) |
| `html` | Fragmento HTML **same-origin** (fetch de `mediaSrc`) |
| `iframe` | URL externa embutida (pode falhar por `X-Frame-Options`) |

## Sandbox do iframe no host

O host deve permitir `allow-scripts allow-same-origin` no `sandbox` do iframe que carrega `viewer.html`, senão o countdown não roda.

## Desenvolvimento

```bash
./scripts/package-zip.sh
```

Gera `ads-module-for-web-v*.zip` na raiz do repo.

## Licença

Ver [LICENSE.md](LICENSE.md). Uso interno Nextech e clientes com GO.