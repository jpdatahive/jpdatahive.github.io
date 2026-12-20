# JP // FDE — Portfolio (`jpdatahive.github.io`)

Bilingual (**EN** default + **PT-BR** toggle with shareable `?lang=` URLs) static portfolio built with **Astro**, following a custom editorial visual identity (Paper White `#E9E5DA`, Ink Black `#1A1511`, Akira Red `#DB152C`, Paper Gray `#575549`, Status Green `#176D4B`; **Big Shoulders Display** + **IBM Plex Sans** + **JetBrains Mono**) with Light/Dark mode (`prefers-color-scheme` aware).

## Routes

- `/` — Hybrid showcase Home (`Hero + CTAs + Impact Strip + Bilingual DecisionInspector`, `#tese`, `#fieldwork`, `#sobre`, `#mosaico`, `#contato`)
- `/tese` — Full engineering manifesto, deterministic-vs-AI boundary matrix, and published Field Notes (`NOTE.01`)
- `/fieldwork` — Filterable catalog separating **Production Client Cases** (`PROD.01`–`PROD.03`) from **Open-Source Benchmarks** (`SYS.01`)
- `/projetos/<slug>` — Technical case study per project (visual evidence, localized Light/Dark architecture SVGs, deterministic vs. AI boundary, evaluation rigor/trade-offs/limitations)
- `/sobre` — Full personal/career bio, portrait card, career timeline, field recommendations, capability playbook, FAQ, and CV PDFs
- `/mosaico` — Filterable bento gallery (experiments, visual/data, personal dossier, field notes)
- `/404` — Custom bilingual 404 page
- `/sitemap.xml` & `/robots.txt` — Auto-generated crawler endpoints

## Remaining Content Checklist

See [`TODO.md`](./TODO.md) for the remaining personal assets and content items (final CV PDFs, editorial portrait, LinkedIn recommendations, and future open-source benchmarks).

## Commands

```bash
npm install
npm run dev       # Local dev server (http://localhost:4321)
npm run check     # Astro + TypeScript check
npm run build     # Static production build in dist/
npm run preview   # Preview built site locally
```

## GitHub Pages Deployment

A GitHub Actions workflow is included in `.github/workflows/deploy.yml` (runs `npm run check` + `npm run build` before deploying). Push to `main` and ensure **Settings → Pages → Source: GitHub Actions** is enabled.
