# João Pedro Bonfim — Portfolio (`jpdatahive.github.io`)

Bilingual (**EN** default + **PT-BR** toggle with shareable `?lang=` URLs) static portfolio built with **Astro**, following a custom editorial visual identity (Paper White `#E9E5DA`, Ink Black `#1A1511`, Akira Red `#DB152C`, Paper Gray `#575549`, Status Green `#176D4B`; **Big Shoulders Display** + **IBM Plex Sans** + **JetBrains Mono**) with Light/Dark mode (`prefers-color-scheme` aware).

## Routes

- `/` — Home (`Hero + DecisionInspector + Impact Strip`, `#tese`, `#fieldwork`, `#sobre`, `#mosaico`, `#contato`)
- `/tese` — Deterministic-vs-AI thesis, operating principles, boundary matrix, and Field Note (`NOTE.01`)
- `/fieldwork` — Filterable catalog separating **Production Client Cases** (`PROD.01`–`PROD.03`) from **Open-Source** (`SYS.01`)
- `/projetos/<slug>` — Case study per project (demo media, localized Light/Dark architecture SVGs, deterministic rules vs. AI, decisions & limitations)
- `/sobre` — Career bio, timeline, capabilities, reading shelf & setup, and CV PDFs
- `/mosaico` — Filterable bento mosaic (technical artifacts + dynamic personal photo reel)
- `/404` — Custom bilingual 404 page
- `/sitemap.xml` & `/robots.txt` — Auto-generated crawler endpoints

## Remaining Content Checklist

See [`TODO.md`](./TODO.md) for optional future enhancements (editorial portrait, LinkedIn recommendations, and additional open-source benchmarks).

## Commands

```bash
npm install
npm run dev       # Local dev server (http://localhost:4321)
npm run check     # Astro + TypeScript check
npm run build     # Static production build in dist/
npm run preview   # Preview built site locally
```

## GitHub Pages Deployment

A GitHub Actions workflow is included in `.github/workflows/deploy.yml` (runs `npm run check` + `npm run build` before deploying to GitHub Pages).
