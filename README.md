# Gabriel Matozo

Site pessoal estático em HTML, CSS e JavaScript puro, hospedado no GitHub Pages.

**[gabrielmatozo.github.io](https://gabrielmatozo.github.io)**

## Sobre

Portfólio focado em desenvolvimento Backend em Python, Prevenção a Fraudes Financeiras, Triagem Forense, Resposta a Incidentes (CSIRT) e AppSec.

## O que tem no projeto

- CSS nativo organizado em `@layer`, cores `oklch()` com fallback sRGB, Container Queries (`@container`), Scroll-Driven Animations (`animation-timeline: scroll()` e `view()`), `:user-invalid` e `@starting-style`
- View Transitions API na troca de tema, paleta de comandos nativa com `<dialog>` (`Ctrl+K` / `Cmd+K`), painel interativo de resumo técnico e cópia rápida de e-mail
- Seção de projetos sincronizada automaticamente com os repositórios públicos do GitHub (snapshot diário via `.github/workflows/sync-github.yml` + atualização ao vivo via GitHub API com cache e fallback estático)
- Suporte a Português, Inglês e Espanhol com download direto do CV em PDF (funciona sem JavaScript)
- Contraste WCAG AA em tema claro e escuro, navegação por teclado, focus trap com `inert` no menu mobile, `prefers-reduced-motion` e leitura completa sem JavaScript
- `Content-Security-Policy` sem `'unsafe-inline'`, `Referrer-Policy` e zero uso de `innerHTML`

## Estrutura

```
├── .github/workflows/sync-github.yml
├── index.html
├── 404.html
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── .nojekyll
└── assets/
    ├── css/styles.css
    ├── data/repos.json
    ├── js/
    │   ├── theme-init.js
    │   ├── config.js
    │   ├── i18n.js
    │   └── main.js
    ├── images/
    │   ├── favicon.svg
    │   ├── apple-touch-icon.png
    │   └── og-cover.png
    └── docs/
        ├── gabriel-matozo-cv.pdf
        ├── gabriel-matozo-cv-en.pdf
        └── gabriel-matozo-cv-es.pdf
```

## Licença

MIT
