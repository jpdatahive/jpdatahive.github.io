# JP // FDE — Portfolio (`jpdatahive.github.io`)

Bilingual (**EN** default + **PT-BR** toggle with shareable `?lang=` URLs) static portfolio built with **Astro**, following the visual identity specification in [`identity/`](./identity/) (Paper White `#E9E5DA`, Ink Black `#1A1511`, Akira Red `#DB152C`, Paper Gray `#575549`, Status Green `#176D4B`; **Big Shoulders Display** + **IBM Plex Sans** + **JetBrains Mono**) with Light/Dark mode (`prefers-color-scheme` aware).

## Routes

- `/` — Hybrid showcase Home (`Hero + CTAs + Impact Strip + Bilingual DecisionInspector`, `#tese`, `#fieldwork`, `#sobre`, `#mosaico`, `#contato`)
- `/tese` — Full engineering manifesto, deterministic-vs-AI boundary matrix, and published Field Notes (`NOTE.01`)
- `/fieldwork` — Filterable catalog separating **Production Client Cases** (`PROD.01`–`PROD.03`) from **Open-Source Benchmarks** (`SYS.01`–`SYS.05`)
- `/projetos/<slug>` — Technical case study per project (visual evidence slot, architecture, ASCII dataflow, deterministic vs. AI boundary, evaluation rigor/trade-offs/limitations)
- `/sobre` — Full personal/career bio, portrait card, career timeline, field recommendations, capability playbook, FAQ, and CV PDFs
- `/mosaico` — Filterable bento gallery (experiments, visual/data, personal dossier, field notes)
- `/404` — Custom bilingual 404 page
- `/sitemap.xml` & `/robots.txt` — Auto-generated crawler endpoints

## Checklist: Placeholders to Replace with Your Real Assets

1. **CV PDFs (Required before sharing):** replace placeholder files at `public/cv/Joao_Pedro_Bonfim_CV_EN.pdf` and `public/cv/Joao_Pedro_Bonfim_CV_PT.pdf`.
2. **Exact GitHub Repo URLs:** verify/update `links.github` for `SYS.01`–`SYS.05` in `src/data/projects.ts` and remove `github_placeholder: true`. Optionally add live `demo_externa` links.
3. **Real Project Screenshots / GIFs (NDA-safe):** drop sanitized visuals into `public/assets/projects/` (`bees-app.png`, `sirtec-ocr.png`, `enel-automation.png`, `agentic-doc-triage.png`, `ai-ops-hub.png`, `grid-risk-roi.png`, `saas-churn-studio.png`, `hospital-surge.png`) and set `midia.disponivel = true` in `src/data/projects.ts`. Also replace `MSC.05` in `src/data/mosaic.ts`.
4. **Exact Evaluation Sample Sizes (`N`):** replace `[TODO: ...]` entries inside `metodologia_eval.amostra` in `src/data/projects.ts` with exact real numbers.
5. **Editorial Portrait Photo:** save your portrait at `public/assets/portrait.jpg` and set `portrait.disponivel = true` in `src/data/profile.ts`.
6. **LinkedIn Recommendations:** replace the 2 placeholder entries in `profile.testimonials` (`src/data/profile.ts`) with real manager/peer quotes and remove `isPlaceholder: true`.
7. **Optional:** add your Cal.com / Calendly link to `profile.contacts.calendar` in `src/data/profile.ts`, and enable Cloudflare Web Analytics in `src/layouts/BaseLayout.astro`.

## Commands

```bash
npm install
npm run dev       # Local dev server (http://localhost:4321)
npm run check     # Astro + TypeScript check
npm run build     # Static production build in dist/
npm run preview   # Preview built site locally
```

## GitHub Pages Deployment

A GitHub Actions workflow is included in `.github/workflows/deploy.yml` (runs `npm run check` + `npm run build` before deploying). Push to `main` and enable **Settings → Pages → Source: GitHub Actions**.
