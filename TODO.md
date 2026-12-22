# TODO — Portfólio `jpdatahive.github.io`

Lista do que falta para futuras atualizações do portfólio.

---

## Alta Prioridade (Opcional — Requer arquivos pessoais)

- [ ] **Adicionar retrato editorial**
  - Salvar a foto em `public/assets/portrait.jpg` (recebe máscara tonal editorial automaticamente).
  - Alterar `profile.portrait.disponivel` de `false` para `true` em `src/data/profile.ts`.

---

## Média Prioridade (Conteúdo & Prova Social)

- [ ] **Adicionar recomendações reais do LinkedIn**
  - Preencher `profile.testimonials` em `src/data/profile.ts` (atualmente vazio `[]`, o que oculta a seção *Recomendações* em `/sobre`).
- [ ] **Publicar mais projetos open-source (`SYS.02+`)**
  - Adicionar novos sistemas de referência em `src/data/projects.ts` — especialmente na trilha `decision-ml`, que hoje tem `0` projetos no filtro de `/fieldwork`.
  - *(Opcional)* Adicionar link de demo hospedada em `links.demo_externa` do `SYS.01` (`agentic-doc-triage`).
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
- [x] Remover asset não utilizado (`public/assets/jp-logo-red.png`) e código/CSS residual de placeholders
- [x] Gerar diagramas de arquitetura NDA-safe bilíngues (EN/PT, Light/Dark) em SVG para `PROD.01` (Beekeeper), `PROD.02` (Sirtec) e `PROD.03` (Enel)
- [x] Substituir os PDFs placeholder em `public/cv/` pelas versões finais (EN e PT-BR) e limpar comentário `TODO` em `src/data/profile.ts`
- [x] Tornar o repositório público, configurar GitHub Pages para **GitHub Actions** e publicar `https://jpdatahive.github.io` no ar
- [x] Adicionar as 6 fotos pessoais em `public/assets/photos/` com reel dinâmico e lightbox unificado no mosaico
- [x] Alinhar títulos, stack, leitura atual, SVGs e documentação removendo itens sem uso (`Hybrid RAG`, `MCP`, `Webhooks`, `FDE` como cargo atual e bloco vazio de IA em projetos 100% determinísticos)
