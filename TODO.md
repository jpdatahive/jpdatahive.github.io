# TODO — Portfólio `jpdatahive.github.io`

Lista do que falta para concluir a versão final do portfólio, organizada por prioridade.

---

## Alta Prioridade (Requer seus arquivos pessoais)

- [ ] **Adicionar retrato editorial**
  - Salvar a foto em `public/assets/portrait.jpg`.
  - Alterar `profile.portrait.disponivel` de `false` para `true` em `src/data/profile.ts`.

---

## Média Prioridade (Conteúdo & Prova Social)

- [ ] **Adicionar recomendações reais do LinkedIn**
  - Preencher `profile.testimonials` em `src/data/profile.ts` (atualmente vazio `[]`, o que oculta a seção *Field Recommendations* em `/sobre`).
- [ ] **Publicar mais projetos open-source (`SYS.02+`)**
  - Adicionar novos sistemas de referência em `src/data/projects.ts` — especialmente na trilha `decision-ml`, que hoje tem `0` projetos no filtro de `/fieldwork`.
  - *(Opcional)* Adicionar link de demo hospedada em `links.demo_externa` do `SYS.01` (`agentic-doc-triage`).
- [ ] **Enriquecer a galeria `/mosaico`**
  - Adicionar evidências visuais/projetos reais em `src/data/mosaic.ts` (hoje os 6 tiles são componentes visuais gerados).
- [ ] **Publicar novas Field Notes (`NOTE.02+`)**
  - Expandir `thesis.fieldNotes` em `src/data/thesis.ts` além de `NOTE.01`.

---

## Baixa Prioridade (Opcional)

- [ ] **Link de agendamento (Cal.com / Calendly)**
  - Preencher `profile.contacts.calendar` em `src/data/profile.ts` para exibir o botão de agendamento no rodapé.
- [ ] **Analytics privacy-friendly**
  - Ativar o script do Cloudflare Web Analytics (ou alternativa) em `src/layouts/BaseLayout.astro`.
- [ ] **Limpeza de histórico antigo no Git (Opcional)**
  - `identity/` e `inspo/` já foram removidos do branch atual e adicionados ao `.gitignore`; se quiser removê-los também dos commits anteriores no GitHub, rode `git filter-repo --invert-paths --path identity --path inspo` e faça force-push.
- [ ] **Testar compartilhamento social (Open Graph)**
  - Validar a prévia de `https://jpdatahive.github.io` (`public/og-image.jpg`) no LinkedIn Post Inspector e WhatsApp.

---

## Concluído

- [x] Remover `identity/` e `inspo/` do repositório Git e adicionar ao `.gitignore` (mantendo localmente)
- [x] Remover asset não utilizado (`public/assets/jp-logo-red.png`) e código/CSS residual de placeholders (`github_placeholder`, `isPlaceholder`, `.portrait-placeholder`, `media-placeholder`)
- [x] Gerar diagramas de arquitetura NDA-safe bilíngues (EN/PT, Light/Dark) em SVG para `PROD.01` (BEES), `PROD.02` (Sirtec) e `PROD.03` (Enel)
- [x] Atualizar `README.md` e comentário de contagem em `src/data/mosaic.ts`
- [x] Commit, push para `origin/main` e validação do `build` (`npm run check` + `npm run build`) no GitHub Actions
- [x] Substituir os PDFs placeholder em `public/cv/` pelas versões finais (EN e PT-BR, 1 página ATS) alinhadas ao portfólio e remover comentário `TODO` em `src/data/profile.ts`
- [x] Tornar o repositório público, configurar GitHub Pages para **GitHub Actions** (`build_type: workflow`) e publicar `https://jpdatahive.github.io` no ar (HTTP 200)
- [x] Reordenar `projects.ts` com `agentic-doc-triage` (`SYS.01`) em 1º lugar e destacar todos os 4 itens na Home e no `DecisionInspector` (1 open-source + 3 estudos de caso, incluindo Enel)
- [x] Atualizar syntax highlighting do JSON no `DecisionInspector` (Light & Dark WCAG AA: chaves cobalto, strings âmbar/dourado incluindo arrays, números vermelho Akira, status verde em badge e pontuação discreta)
- [x] Adicionar transições suaves e rotação automática no `DecisionInspector` (barra de progresso por aba, pausa no hover/foco/fora da tela, botão Play/Pause e respeito a `prefers-reduced-motion`)
- [x] Separar o Hero ("cabeçalho" da página) do `DecisionInspector` com enquadramento próprio na primeira dobra, indicador de rolagem e revelação suave na rolagem (`IntersectionObserver`)
