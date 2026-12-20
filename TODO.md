# TODO — Portfólio `jpdatahive.github.io`

Lista do que falta para concluir a versão final do portfólio, organizada por prioridade.

---

## Alta Prioridade (Requer seus arquivos pessoais)

- [ ] **Substituir os PDFs placeholder de currículo**
  - Substituir `public/cv/Joao_Pedro_Bonfim_CV_EN.pdf` e `public/cv/Joao_Pedro_Bonfim_CV_PT.pdf` pelas versões finais (atualmente ambos são arquivos placeholder de ~810 bytes).
  - Remover o comentário `TODO` em `src/data/profile.ts` (`profile.contacts`).
- [ ] **Adicionar retrato editorial**
  - Salvar a foto em `public/assets/portrait.jpg`.
  - Alterar `profile.portrait.disponivel` de `false` para `true` em `src/data/profile.ts`.
- [ ] **Tornar o repositório público e ativar o GitHub Pages**
  - O job `build` (`npm run check` + `npm run build`) já passa no GitHub Actions, mas o job `deploy` falha porque o repositório está **privado** (no plano gratuito do GitHub, o GitHub Pages só funciona em repositórios públicos).
  - Quando estiver pronto para publicar: alterar a visibilidade para **Public** em **Settings → General → Danger Zone**, ativar **Settings → Pages → Source: GitHub Actions** e reexecutar o workflow.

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
