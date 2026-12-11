# Gabriel Matozo

Site pessoal estático em HTML, CSS e JavaScript puro, hospedado no GitHub Pages.

**[gabrielmatozo.github.io](https://gabrielmatozo.github.io)**

## Sobre

Portfólio focado em desenvolvimento Backend em Python, Prevenção a Fraudes Financeiras, Triagem Forense, Resposta a Incidentes (CSIRT) e AppSec.

## O que tem no projeto

- CSS nativo organizado em `@layer`, cores `oklch()` com fallback sRGB, Container Queries (`@container`), Scroll-Driven Animations (`animation-timeline: scroll()` e `view()`), `:user-invalid` e `@starting-style`
- View Transitions API na troca de tema, paleta de comandos nativa com `<dialog>` e ARIA Combobox (`Ctrl+K` / `Cmd+K`), painel interativo de resumo técnico e cópia rápida de e-mail
- Seção de projetos sincronizada automaticamente com os repositórios públicos do GitHub (snapshot diário paginado via `.github/workflows/sync-github.yml` + atualização ao vivo via GitHub API com cache e fallback estático)
- Suporte a Português, Inglês e Espanhol (incluindo `?lang=pt|en|es`) com download direto dos CVs em PDF (1 página A4 padronizada)
- Contraste WCAG AA em texto e bordas (`>= 3:1` em controles) nos temas claro e escuro, navegação por teclado, focus trap com `inert` no menu mobile, `@media print` legível, `prefers-reduced-motion` e leitura completa sem JavaScript
- Validação automática no CI (`.github/workflows/validate.yml`), `Content-Security-Policy` sem `'unsafe-inline'`, `Referrer-Policy` e zero uso de `innerHTML`

## Estrutura

```
├── .github/workflows/
│   ├── sync-github.yml
│   └── validate.yml
├── index.html
├── 404.html
├── favicon.ico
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
    │   ├── icon-192.png
    │   ├── icon-512.png
    │   └── og-cover.png
    └── docs/
        ├── gabriel-matozo-cv.pdf
        ├── gabriel-matozo-cv-en.pdf
        └── gabriel-matozo-cv-es.pdf
```

## Licença

MIT
