# Slides by Barros

Landing page one-page para o estúdio de apresentações de Erica Barros.

- `index.html` — página final, pronta a publicar (fontes embutidas, sem dependências externas).
- `template.html` — código-fonte editável (as fontes entram como placeholders `__ARCHIVO_FONT_B64__` / `__BIGSHOULDERS_FONT_B64__`).
- `fonts/` — ficheiros `.woff2` de origem (Archivo, Big Shoulders Display).
- `build.js` — gera `index.html` a partir de `template.html` + `fonts/`. Corre com `node build.js` sempre que editares `template.html`.
- `PRODUCT.md` / `DESIGN.md` — contexto de produto e sistema de design (gerados com a skill Impeccable).

## Editar

1. Edita `template.html`.
2. Corre `node build.js`.
3. Publica/faz commit de `index.html` actualizado.

## Por preencher

Ainda ficam como placeholders no site: e-mail, foto da Erica, métricas da barra de estatísticas, exemplos reais de slides e logótipos de clientes.
