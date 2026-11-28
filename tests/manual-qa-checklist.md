# Manual QA — Ads-module-for-web v1.0.0

```text
product_id: PRD-ntc-2026-0007
order_id: ord-ntc-2026-0054
```

## Ambiente

- [ ] Servir pasta `dist/` com servidor estático (`python3 -m http.server` ou Live Server)
- [ ] Abrir `examples/host-ena12h-demo.html`

## Desktop (Chrome / Firefox)

- [ ] Botão exibe iframe fullscreen
- [ ] Countdown decrementa a cada 1s
- [ ] Fechar inativo até `closeAfter` esgotar
- [ ] Após liberar: X/label funcionam; Esc fecha
- [ ] `postMessage` esconde iframe na demo
- [ ] `closeAfter=0` na URL manual: fechar imediato

## Mobile (Chrome Android / Safari iOS) — marcar quando testado em device

- [ ] Safe area: chrome não cola no notch
- [ ] `100dvh` cobre viewport
- [ ] Toque no fechar após countdown

## mediaType

- [ ] `image` + placeholder SVG
- [ ] `video` + arquivo local (colocar sample.mp4 temporário)
- [ ] `html` + fragmento local same-origin
- [ ] `iframe` + URL externa (anotar se bloqueado por X-Frame-Options)

## Wizard

- [ ] `tools/setup-wizard.html` gera snippet sem erro
- [ ] Snippet colado funciona em página de teste

## Artefato

- [ ] `./scripts/package-zip.sh` gera zip na raiz
- [ ] Zip extraído funciona igual

## Evidência

| Data | Tester | Resultado |
|------|--------|-----------|
| 2026-11-28 | dev (automated smoke) | Demo + parser OK via static server; device rows pending human |