import type { ProjectItem } from './types';

/**
 * MODULAR PROJECTS REGISTRY — Production Client Cases + Open-Source Benchmarks
 *
 * - `origem: 'production'`  -> Real enterprise deliveries (NDA-safe architecture + placeholders for sanitized visuals).
 * - `origem: 'benchmark'`   -> Open-source reference systems backed by executable Python code & reproducible evals.
 *
 * TODO (Checklist para você preencher com materiais dos projetos reais):
 * 1. Substitua os placeholders `midia` colocando prints/GIFs sanitizados em `public/assets/projects/` e mudando `disponivel: true`.
 * 2. Verifique/ajuste as URLs exatas de `links.github` dos 5 sistemas open-source (`SYS.01`–`SYS.05`) e remova `github_placeholder: true`.
 * 3. Nos campos `metodologia_eval.amostra`, substitua os placeholders `[TODO: N=...]` pelos tamanhos exatos das suas suítes de eval.
 */
export const projects: ProjectItem[] = [
  // =========================================================================
  // PRODUCTION CLIENT WORK (REAL DELIVERIES — NDA-SAFE)
  // =========================================================================
  {
    id: 'PROD.01',
    slug: 'bees-self-service-databricks-app',
    origem: 'production',
    cliente: 'AB InBev (BEES) via NTT Data',
    titulo: {
      en: 'Self-Service Databricks Ops App & Agentic ERP Sheets',
      pt: 'Databricks App Self-Service & Fluxo Agêntico para Planilhas ERP',
    },
    destaque_home: true,
    ano: '2026',
    domain: { en: 'Retail Ops / Databricks', pt: 'Operações / Databricks' },
    signal: 'green',
    status: { en: 'PRODUCTION · DAILY USE', pt: 'PRODUÇÃO · USO DIÁRIO' },
    trilha: 'production',
    trilha_label: { en: 'PRODUCTION · CLIENT', pt: 'PRODUÇÃO · CLIENTE' },
    tags: ['Databricks Apps', 'FastAPI', 'Databricks SQL', 'AI Agents'],
    problema: {
      en: 'Replaced ~30s manual 1-by-1 CNPJ lookups and risky notebook edits for ~10 support analysts with a self-service batch Databricks App + daily agentic PDF-to-ERP pipelines.',
      pt: 'Substituiu consultas manuais 1 a 1 (~30s) e edições arriscadas em notebooks para ~10 analistas por um Databricks App self-service em lote + fluxos diários de PDFs para ERP com agentes de IA.',
    },
    arquitetura: {
      en: 'FastAPI web layer hosted on Databricks Apps querying Unity Catalog via parameterized Databricks SQL, exporting formatted ERP-ready XLSX files, paired with an agentic document-extraction pipeline with deterministic schema checks.',
      pt: 'Camada web FastAPI hospedada em Databricks Apps consultando Unity Catalog via Databricks SQL parametrizado, exportando XLSX formatados para ERP, somada a pipeline agêntico de extração documental com validação determinística.',
    },
    metrica: {
      en: 'Single-record (~30s) → thousands in batch · 10/10 support analysts active daily.',
      pt: 'Consulta 1 a 1 (~30s) → milhares em lote · 10/10 analistas ativos diariamente.',
    },
    metrica_destaque: {
      en: '1 → 1000s BATCH · 10/10 ANALYSTS DAILY',
      pt: '1 → MILHARES EM LOTE · 10/10 ANALISTAS/DIA',
    },
    metrica_label_1: { en: 'Batch Scale', pt: 'Escala em Lote' },
    metrica_val_1: '1 → 1000s',
    metrica_label_2: { en: 'Daily Adoption', pt: 'Adoção Diária' },
    metrica_val_2: '10 / 10 ops',
    links: {
      codigo_nda: true,
      estudo_ou_demo: '/projetos/bees-self-service-databricks-app',
    },
    estudo: {
      contexto: {
        en: 'Support analysts on AB InBev’s BEES operation ran single-record CNPJ lookups taking ~30 seconds each and occasionally edited raw Databricks notebooks to run ad-hoc queries—creating cluster errors, copy-paste drift, and bottlenecks during peak hours. In parallel, recurring unstructured PDFs and images had to be manually transcribed into standardized ERP spreadsheets.',
        pt: 'Analistas de suporte na operação BEES (AB InBev) executavam consultas manuais 1 a 1 de CNPJ (~30s cada) e recorriam a edições diretas em notebooks Databricks — gerando falhas de cluster, erros de copiar/colar e gargalos em horários de pico. Em paralelo, PDFs e imagens desestruturados precisavam ser transcritos manualmente para planilhas padronizadas de ERP.',
      },
      fronteira_deterministica: [
        {
          en: 'Parameterized Databricks SQL templates preventing query tampering, SQL injection, and notebook misconfiguration.',
          pt: 'Templates parametrizados de Databricks SQL impedindo alteração acidental de queries e erros de configuração de cluster.',
        },
        {
          en: 'Strict column contracts, CNPJ formatting/validation, and deterministic XLSX generation matching ERP upload templates.',
          pt: 'Contratos estritos de colunas, normalização/validação de CNPJ e geração determinística de XLSX no layout exato do ERP.',
        },
        {
          en: 'Git + CI/CD release discipline keeping operational tools versioned and reproducible.',
          pt: 'Disciplina de Git + CI/CD mantendo as ferramentas operacionais versionadas e reproduzíveis.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Daily agentic workflows extracting heterogeneous fields from unstructured PDFs and operational images into structured rows.',
          pt: 'Fluxos agênticos diários extraindo campos heterogêneos de PDFs e imagens operacionais para linhas estruturadas.',
        },
        {
          en: 'Confidence flagging so ambiguous documents surface for analyst confirmation before ERP import.',
          pt: 'Sinalização de confiança para que documentos ambíguos passem por confirmação do analista antes da carga no ERP.',
        },
      ],
      diagrama_ascii: `[~10 Support Analysts · Browser UI]
                 │ Upload Batch CNPJ List / PDFs
                 ▼
┌────────────────────────────────────────┐
│ Databricks App (FastAPI + Guardrails)  │
└──────────┬──────────────────┬──────────┘
           │ Parameterized    │ Unstructured Docs
           ▼                  ▼
  [Databricks SQL / UC]  [Agentic Extractor + Schema Check]
           │                  │
           └────────┬─────────┘
                    ▼
        [Validated ERP-Ready XLSX Download]`,
      resultados: [
        { valor: '1 → 1000s', rotulo: { en: 'Records per Batch Run', pt: 'Registros por Execução' } },
        { valor: '10 / 10', rotulo: { en: 'Analysts Adopted Daily', pt: 'Analistas em Uso Diário' } },
        { valor: '~30s → 1x', rotulo: { en: 'Lookup Friction Eliminated', pt: 'Atrito de Consulta Eliminado' } },
        { valor: 'LIVE', rotulo: { en: 'Production Status', pt: 'Status em Produção' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '[TODO: inserir volume real aproximado — ex.: média de X mil CNPJs/semana e Y documentos/dia em uso real pela operação]',
          pt: '[TODO: inserir volume real aproximado — ex.: média de X mil CNPJs/semana e Y documentos/dia em uso real pela operação]',
        },
        dataset: {
          en: 'Live enterprise operational traffic (architecture & metrics anonymized under client NDA).',
          pt: 'Tráfego operacional corporativo real (arquitetura e métricas sanitizadas sob NDA do cliente).',
        },
        trade_offs: [
          {
            en: 'Chose a focused Databricks App (FastAPI) directly on top of Databricks SQL instead of standing up external cloud infrastructure—cutting security approval time and keeping data inside the client perimeter.',
            pt: 'Optei por um Databricks App focado (FastAPI) direto sobre Databricks SQL em vez de subir infraestrutura externa — reduzindo o tempo de aprovação de segurança e mantendo os dados no perímetro do cliente.',
          },
          {
            en: 'Output remained ERP-ready XLSX rather than direct ERP API writes so analysts keep full auditability and sign-off before ledger ingestion.',
            pt: 'A saída foi mantida em XLSX pronto para ERP em vez de escrita direta via API para preservar auditabilidade e validação humana antes da carga.',
          },
        ],
        limitacoes: [
          {
            en: '[TODO: descrever 1 limitação real encontrada e como foi contornada — ex.: cold start do SQL Warehouse ou variação de layout de PDFs]',
            pt: '[TODO: descrever 1 limitação real encontrada e como foi contornada — ex.: cold start do SQL Warehouse ou variação de layout de PDFs]',
          },
        ],
      },
      midia: {
        titulo: {
          en: 'Sanitized UI Mockup / Workflow Screenshot (Placeholder)',
          pt: 'Print / Mockup Sanitizado da Interface (Placeholder)',
        },
        instrucao: {
          en: 'Place a sanitized/redacted UI screenshot or wireframe of the Databricks App in public/assets/projects/bees-app.png and set disponivel: true in src/data/projects.ts.',
          pt: 'Adicione um print sanitizado (sem dados sensíveis) ou wireframe fiel do Databricks App em public/assets/projects/bees-app.png e altere disponivel: true em src/data/projects.ts.',
        },
        asset_path: '/assets/projects/bees-app.png',
        disponivel: false,
      },
      licoes: [
        {
          en: 'Non-technical analysts should never have to touch notebooks or cluster settings—wrapping SQL in a 1-click self-service interface is what turns a script into a daily product.',
          pt: 'Analistas não técnicos não deveriam mexer em notebooks ou clusters — encapsular SQL numa interface self-service de 1 clique é o que transforma um script em produto diário.',
        },
      ],
    },
  },
  {
    id: 'PROD.02',
    slug: 'sirtec-ocr-field-audit',
    origem: 'production',
    cliente: 'Sirtec Sistemas Elétricos',
    titulo: {
      en: 'Computer Vision & OCR Field Billing Audit (~R$ 200k)',
      pt: 'Auditoria de Faturamento em Campo com Visão Computacional & OCR (~R$ 200 mil)',
    },
    destaque_home: true,
    ano: '2024',
    domain: { en: 'Electrical Utility / CV + OCR', pt: 'Setor Elétrico / CV + OCR' },
    signal: 'green',
    status: { en: 'PRODUCTION · FINANCE AUDITED', pt: 'PRODUÇÃO · AUDITADO' },
    trilha: 'production',
    trilha_label: { en: 'PRODUCTION · CLIENT', pt: 'PRODUÇÃO · CLIENTE' },
    tags: ['Python', 'OpenCV', 'PyTesseract', 'ERP Reconciliation'],
    problema: {
      en: 'Proactively spotted billing discrepancies across 12 months of tree-pruning services and built an OpenCV + PyTesseract pipeline auditing thousands of watermarked field photos — recovering ~R$ 200k.',
      pt: 'Identificação proativa de divergências de faturamento em 12 meses de poda e criação de pipeline OpenCV + PyTesseract auditando milhares de fotos com marca d’água — recuperando ~R$ 200 mil.',
    },
    arquitetura: {
      en: 'Automated OpenCV image preprocessing (ROI crop, adaptive thresholding, watermark isolation) + PyTesseract OCR extraction + deterministic reconciliation against ERP work orders and billing tables.',
      pt: 'Pré-processamento OpenCV (recorte de ROI, limiarização adaptativa, isolamento de marca d’água) + extração OCR via PyTesseract + conciliação determinística contra ordens de serviço e tabelas de faturamento do ERP.',
    },
    metrica: {
      en: '~R$ 200k audited billing recovery · 100% 1-year backlog reconciled · Led to Innovation transfer.',
      pt: '~R$ 200 mil recuperados (auditado) · 100% do backlog de 1 ano conciliado · Motivou transição para Inovação.',
    },
    metrica_destaque: {
      en: '~R$ 200k AUDITED RECOVERY · 100% BACKLOG',
      pt: '~R$ 200 MIL RECUPERADOS · 100% DO BACKLOG',
    },
    metrica_label_1: { en: 'Audited Recovery', pt: 'Economia Auditada' },
    metrica_val_1: '~R$ 200k',
    metrica_label_2: { en: 'Backlog Audited', pt: 'Backlog Auditado' },
    metrica_val_2: '100% (12m)',
    links: {
      codigo_nda: true,
      estudo_ou_demo: '/projetos/sirtec-ocr-field-audit',
    },
    estudo: {
      contexto: {
        en: 'While working in Planning & Control (PCP) outside IT, I noticed tree-pruning field evidence photos carried stamped watermarks (coordinates, timestamps, service IDs) that were only spot-checked manually. Auditing 12 months of thousands of images by hand was operationally impossible, hiding systematic billing leakage.',
        pt: 'Atuando em Planejamento e Controle (PCP) fora de TI, notei que fotos de evidência de poda continham marcas d’água (coordenadas, data/hora, IDs de serviço) verificadas apenas por amostragem manual. Auditar 12 meses de milhares de imagens na mão era inviável, ocultando desvios sistemáticos de faturamento.',
      },
      fronteira_deterministica: [
        {
          en: 'Regex & schema validation on extracted timestamps, GPS coordinates, and work-order IDs before cross-joining with ERP billing records.',
          pt: 'Validação por regex e schema sobre data/hora, coordenadas GPS e IDs extraídos antes do cruzamento com o faturamento do ERP.',
        },
        {
          en: 'Explicit discrepancy rules flagging duplicate photos, out-of-window dates, and mismatched service counts for finance sign-off.',
          pt: 'Regras explícitas de divergência sinalizando fotos duplicadas, datas fora da janela e quantitativos incompatíveis para validação financeira.',
        },
      ],
      fronteira_ia: [
        {
          en: 'OpenCV preprocessing pipeline (grayscale, contrast enhancement, morphological cleanup) tuned for noisy outdoor field photography.',
          pt: 'Pipeline de pré-processamento OpenCV (escala de cinza, contraste, limpeza morfológica) calibrado para fotos externas ruidosas de campo.',
        },
        {
          en: 'PyTesseract OCR targeting watermark regions with confidence scoring to isolate unreadable frames for manual inspection.',
          pt: 'OCR com PyTesseract focado na região da marca d’água com score de confiança para separar quadros ilegíveis para revisão manual.',
        },
      ],
      diagrama_ascii: `[Thousands of Watermarked Field Photos (12m)]
                      │
                      ▼
┌───────────────────────────────────────────┐
│ OpenCV Preprocess (ROI + Thresholding)    │
└─────────────────────┬─────────────────────┘
                      ▼
┌───────────────────────────────────────────┐
│ PyTesseract OCR + Confidence Filter       │
└──────────┬────────────────────┬───────────┘
           │ High Conf          │ Low Conf
           ▼                    ▼
 [ERP Billing Join & Audit]  [Manual Check]
           │
           ▼
   [~R$ 200k Discrepancies Verified]`,
      resultados: [
        { valor: '~R$ 200k', rotulo: { en: 'Audited Financial Recovery', pt: 'Recuperação Financeira Auditada' } },
        { valor: '100%', rotulo: { en: '1-Year Backlog Covered', pt: 'Cobertura do Backlog (1 Ano)' } },
        { valor: '4x / 16m', rotulo: { en: 'Career Promotions Triggered', pt: 'Promoções em 16 Meses' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '[TODO: inserir número aproximado de fotos auditadas — ex.: ~X.000 fotos de campo de 12 meses + taxa de leitura OCR]',
          pt: '[TODO: inserir número aproximado de fotos auditadas — ex.: ~X.000 fotos de campo de 12 meses + taxa de leitura OCR]',
        },
        dataset: {
          en: 'Real field operations photographic archive reconciled against corporate ERP billing records (verified by finance).',
          pt: 'Acervo fotográfico real de operações em campo conciliado contra faturamento no ERP corporativo (validado pelo financeiro).',
        },
        trade_offs: [
          {
            en: 'Used local OpenCV + PyTesseract instead of paid cloud Vision APIs—achieving zero marginal API cost across thousands of images and running completely inside the company workstation.',
            pt: 'Optei por OpenCV + PyTesseract locais em vez de APIs pagas de visão em nuvem — custo marginal zero sobre milhares de fotos e execução 100% local.',
          },
          {
            en: 'Flagged low-confidence OCR rows for human verification rather than auto-contesting invoices, ensuring 100% defensible audit reports.',
            pt: 'Separei registros de OCR com baixa confiança para checagem humana em vez de contestar notas automaticamente, garantindo relatórios 100% defensáveis.',
          },
        ],
        limitacoes: [
          {
            en: 'Severe glare, rain droplets, or cropped stamps on low-res mobile photos still required a small human review bucket (~5–10% of frames).',
            pt: 'Reflexo intenso, chuva ou carimbos cortados em fotos móveis de baixa resolução ainda exigiam uma pequena fila de revisão manual (~5–10% dos quadros).',
          },
        ],
      },
      midia: {
        titulo: {
          en: 'Anonymized OCR Watermark Extraction Example (Placeholder)',
          pt: 'Exemplo Sanitizado de Extração OCR com Marca d’Água (Placeholder)',
        },
        instrucao: {
          en: 'Add an anonymized before/after OpenCV thresholding + OCR bounding-box image (e.g., synthetic sample photo) at public/assets/projects/sirtec-ocr.png and set disponivel: true.',
          pt: 'Adicione uma imagem antes/depois sanitizada (ou foto sintética demonstrando o recorte OpenCV + OCR) em public/assets/projects/sirtec-ocr.png e altere disponivel: true.',
        },
        asset_path: '/assets/projects/sirtec-ocr.png',
        disponivel: false,
      },
      licoes: [
        {
          en: 'The highest-ROI engineering problems rarely arrive as Jira tickets—they live in unexamined operational archives waiting for someone who understands both the field and the code.',
          pt: 'Os problemas de maior ROI raramente chegam como tickets no Jira — vivem em acervos operacionais não auditados esperando alguém que entenda tanto o campo quanto o código.',
        },
      ],
    },
  },
  {
    id: 'PROD.03',
    slug: 'enel-portal-automation-suite',
    origem: 'production',
    cliente: 'Enel via NTT Data',
    titulo: {
      en: 'Corporate Web Portal Automation & Management KPI Suite',
      pt: 'Automação de Portais Corporativos & Suíte de KPIs Gerenciais',
    },
    destaque_home: false,
    ano: '2025',
    domain: { en: 'Energy Utility / RPA + BI', pt: 'Energia / Automação + BI' },
    signal: 'green',
    status: { en: 'PRODUCTION · ~40H/MO SAVED', pt: 'PRODUÇÃO · ~40H/MÊS SALVAS' },
    trilha: 'production',
    trilha_label: { en: 'PRODUCTION · CLIENT', pt: 'PRODUÇÃO · CLIENTE' },
    tags: ['Python', 'Playwright', 'Power BI', 'Excel Automation'],
    problema: {
      en: 'Mapped repetitive legacy web portal routines with business teams and shipped resilient Python + Playwright pipelines saving ~2h/day (~40h/month), paired with centralized Power BI management dashboards.',
      pt: 'Mapeamento de rotinas repetitivas em portais legados junto às áreas de negócio e entrega de pipelines resilientes em Python + Playwright economizando ~2h/dia (~40h/mês), somados a dashboards Power BI.',
    },
    arquitetura: {
      en: 'Headless Python + Playwright automation pipelines with explicit wait states, retry/error logging, and structured CSV/Excel outputs feeding recurring Power BI executive KPI models.',
      pt: 'Pipelines Python + Playwright com esperas explícitas, retry/logs estruturados e saídas padronizadas alimentando modelos recorrentes de KPIs executivos em Power BI.',
    },
    metrica: {
      en: '~2 hours/day (~40h/month) reclaimed for business analysts + centralized KPI visibility.',
      pt: '~2 horas/dia (~40h/mês) devolvidas aos analistas + visibilidade centralizada de KPIs.',
    },
    metrica_destaque: {
      en: '~40H/MO RECLAIMED · DAILY PIPELINES',
      pt: '~40H/MÊS ECONOMIZADAS · PIPELINES DIÁRIOS',
    },
    metrica_label_1: { en: 'Time Reclaimed', pt: 'Tempo Economizado' },
    metrica_val_1: '~40h / mo',
    metrica_label_2: { en: 'Daily Savings', pt: 'Ganho Diário' },
    metrica_val_2: '~2h / day',
    links: {
      codigo_nda: true,
      estudo_ou_demo: '/projetos/enel-portal-automation-suite',
    },
    estudo: {
      contexto: {
        en: 'Business teams spent roughly two hours every day navigating slow corporate web portals, downloading fragmented reports, and manually stitching Excel tables ahead of management reviews.',
        pt: 'Equipes de negócio gastavam cerca de duas horas por dia navegando em portais corporativos lentos, baixando relatórios fragmentados e consolidando planilhas Excel manualmente para ritos gerenciais.',
      },
      fronteira_deterministica: [
        {
          en: 'Explicit Playwright selector contracts, timeout/retry guards, and structured execution logs preventing silent partial downloads.',
          pt: 'Contratos explícitos de seletores Playwright, guardas de timeout/retry e logs estruturados evitando downloads parciais silenciosos.',
        },
        {
          en: 'Deterministic data-cleaning scripts normalizing portal exports before refreshing Power BI semantic models.',
          pt: 'Scripts determinísticos de limpeza normalizando exportações dos portais antes da atualização dos modelos semânticos no Power BI.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Intentionally kept 100% deterministic — no LLM needed where structured browser workflows and clean data modeling solve the bottleneck faster and cheaper.',
          pt: 'Intencionalmente mantido 100% determinístico — sem LLM onde automação estruturada de navegador e modelagem limpa resolvem o gargalo mais rápido e barato.',
        },
      ],
      diagrama_ascii: `[Legacy Corporate Web Portals]
              │ Scheduled Python + Playwright
              ▼
┌────────────────────────────────────┐
│ Resilient Scraper + Retry + Logs   │
└─────────────────┬──────────────────┘
                  ▼
┌────────────────────────────────────┐
│ Normalization & Validation Layer   │
└─────────────────┬──────────────────┘
                  ▼
    [Power BI Executive KPI Suite]`,
      resultados: [
        { valor: '~40h/mo', rotulo: { en: 'Manual Ops Hours Saved', pt: 'Horas Manuais Economizadas' } },
        { valor: '~2h/day', rotulo: { en: 'Daily Routine Eliminated', pt: 'Rotina Diária Eliminada' } },
        { valor: '0 LLMs', rotulo: { en: 'Pragmatic Deterministic Fit', pt: 'Solução 100% Determinística' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '[TODO: inserir quantidade de portais/rotinas automatizadas e frequência — ex.: X rotinas diárias rodando há Y meses]',
          pt: '[TODO: inserir quantidade de portais/rotinas automatizadas e frequência — ex.: X rotinas diárias rodando há Y meses]',
        },
        dataset: {
          en: 'Production corporate portal workflows measured against prior manual baseline timing (~2h/day).',
          pt: 'Rotinas reais em portais corporativos medidas contra o tempo manual anterior (~2h/dia).',
        },
        trade_offs: [
          {
            en: 'Chose Playwright over Selenium/pyautogui for reliable network-idle waits and deterministic DOM locators, dramatically reducing flaky breaks.',
            pt: 'Escolhi Playwright em vez de Selenium/pyautogui pela confiabilidade de esperas de rede e locators determinísticos no DOM, reduzindo quebras intermitentes.',
          },
        ],
        limitacoes: [
          {
            en: 'Upstream portal DOM changes still require periodic selector maintenance; structured failure alerts ensure rapid fixes instead of stale dashboards.',
            pt: 'Mudanças no DOM dos portais exigem manutenção eventual de seletores; alertas estruturados de falha garantem correção rápida em vez de dashboards desatualizados.',
          },
        ],
      },
      midia: {
        titulo: {
          en: 'Sanitized Pipeline / Dashboard Architecture (Placeholder)',
          pt: 'Diagrama / Print Sanitizado do Dashboard (Placeholder)',
        },
        instrucao: {
          en: 'Add a sanitized Power BI layout wireframe or Playwright run log screenshot at public/assets/projects/enel-automation.png and set disponivel: true.',
          pt: 'Adicione um print sanitizado (com dados fictícios) do dashboard Power BI ou log do Playwright em public/assets/projects/enel-automation.png e altere disponivel: true.',
        },
        asset_path: '/assets/projects/enel-automation.png',
        disponivel: false,
      },
      licoes: [
        {
          en: 'Knowing when NOT to use AI is core to Forward Deployed Engineering: clean browser automation + trustworthy BI delivered immediate weekly ROI with zero hallucination surface.',
          pt: 'Saber quando NÃO usar IA é parte central de Forward Deployed Engineering: automação limpa + BI confiável entregaram ROI semanal imediato sem superfície de alucinação.',
        },
      ],
    },
  },

  // =========================================================================
  // OPEN-SOURCE REFERENCE SYSTEMS & BENCHMARKS
  // =========================================================================
  {
    id: 'SYS.01',
    slug: 'agentic-doc-triage',
    origem: 'benchmark',
    titulo: {
      en: 'Agentic Document Triage & ERP Validation',
      pt: 'Triagem Agêntica de Documentos & Validação ERP',
    },
    destaque_home: true,
    ano: '2026',
    domain: { en: 'ERP / Operations', pt: 'ERP / Operações' },
    signal: 'ink',
    status: { en: 'OPEN-SOURCE · EVAL PASSED', pt: 'OPEN-SOURCE · EVAL OK' },
    trilha: 'applied-ai',
    trilha_label: { en: 'APPLIED AI & OPS', pt: 'IA APLICADA & OPS' },
    tags: ['FastAPI', 'MCP JSON-RPC 2.0', 'HITL Queue', 'Docker'],
    problema: {
      en: 'Stateful agent graph extracting invoices & service orders, validating CNPJ (mod-11) against ERP contracts with bounded self-correction and HITL governance.',
      pt: 'Grafo agêntico extraindo notas fiscais e OS, validando CNPJ (mód. 11) contra contratos ERP com autocorreção limitada e governança HITL.',
    },
    arquitetura: {
      en: 'FastAPI orchestration + MCP JSON-RPC 2.0 tool server + deterministic CNPJ mod-11 & contract validation gate feeding a SQLite HITL review queue and ERP CSV exporter.',
      pt: 'Orquestração FastAPI + servidor MCP JSON-RPC 2.0 + gate determinístico de CNPJ (mód. 11) e contratos alimentando fila SQLite HITL e exportador CSV para ERP.',
    },
    metrica: {
      en: 'Offline Eval Suite: Routing Accuracy 100.0% · False Auto-Approve 0.0% (bounded retry max=2).',
      pt: 'Suíte Offline de Evals: Acurácia de Roteamento 100,0% · Falso Auto-Approve 0,0% (retry max=2).',
    },
    metrica_destaque: {
      en: '0.0% FALSE APPROVE · 100% ROUTING (EVAL)',
      pt: '0,0% FALSO APPROVE · 100% ROTEAMENTO (EVAL)',
    },
    metrica_label_1: { en: 'False Auto-Approve', pt: 'Falso Auto-Approve' },
    metrica_val_1: '0.0%',
    metrica_label_2: { en: 'Eval Routing Acc.', pt: 'Acurácia (Eval)' },
    metrica_val_2: '100.0%',
    links: {
      /** TODO: Confirme/ajuste o nome exato do repositório no GitHub e remova github_placeholder: true */
      github: 'https://github.com/jpdatahive/agentic-doc-triage',
      github_placeholder: true,
      estudo_ou_demo: '/projetos/agentic-doc-triage',
      /** Opcional: adicione URL de demo ao vivo se publicar */
      demo_externa: '',
    },
    estudo: {
      contexto: {
        en: 'Operations teams receive invoices, service orders, and noisy OCR scans that must be reconciled before touching ERP ledgers. Silent bad writes create costly accounting drift; naive end-to-end LLM extraction cannot guarantee arithmetic or tax-ID integrity.',
        pt: 'Equipes operacionais recebem notas fiscais, ordens de serviço e digitalizações OCR ruidosas que precisam ser conciliadas antes de tocar o ERP. Escritas incorretas silenciosas geram passivos caros.',
      },
      fronteira_deterministica: [
        {
          en: 'Strict CNPJ mod-11 algorithmic validation and active ERP contract lookup before any record can pass.',
          pt: 'Validação algorítmica estrita de CNPJ (módulo 11) e batimento contra contratos ERP ativos antes de aprovar qualquer registro.',
        },
        {
          en: 'Bounded self-correction cap (max=2) preventing infinite agent loops, paired with typed Pydantic schemas.',
          pt: 'Limite rígido de autocorreção (max=2) impedindo loops infinitos, combinado com schemas Pydantic estritos.',
        },
        {
          en: 'Automated offline eval regression gate blocking release if false auto-approval rises above 0.0%.',
          pt: 'Eval regression gate offline bloqueando deploy caso qualquer falso auto-approve supere 0,0%.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Unstructured extraction of vendor fields, dates, and line totals from heterogeneous PDFs and OCR scans.',
          pt: 'Extração não estruturada de fornecedor, datas e totais a partir de PDFs heterogêneos e OCR.',
        },
        {
          en: 'Targeted re-extraction attempts guided by structured validator error messages.',
          pt: 'Re-extrações direcionadas guiadas pelas mensagens estruturadas do validador determinístico.',
        },
      ],
      diagrama_ascii: `[Invoice PDF / OS Scan]
          │
          ▼
┌──────────────────────────────┐   (Agentic Edge)
│ Extractor + Bounded Retry(2) │ ──► Typed JSON Payload
└──────────────┬───────────────┘
               │ MCP JSON-RPC 2.0 Tools
               ▼
┌──────────────────────────────┐   (Deterministic Gate)
│ CNPJ Mod-11 + ERP Contracts  │ ──► Schema & Math Checks
└──────┬────────────────┬──────┘
       │ Pass           │ Escalate
       ▼                ▼
[ERP-Ready CSV]   [SQLite HITL Queue]`,
      resultados: [
        { valor: '0.0%', rotulo: { en: 'False Auto-Approve (Eval)', pt: 'Falso Auto-Approve (Eval)' } },
        { valor: '100.0%', rotulo: { en: 'Routing Accuracy (Eval)', pt: 'Acurácia de Roteamento (Eval)' } },
        { valor: 'max=2', rotulo: { en: 'Bounded Retry Loop', pt: 'Limite de Autocorreção' } },
        { valor: 'PASS', rotulo: { en: 'Offline Eval Gate', pt: 'Eval Gate Offline' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '[TODO: preencher tamanho exato da suíte — ex.: N=XX casos offline incluindo válidos, CNPJ corrompido, contrato vencido e soma divergente]',
          pt: '[TODO: preencher tamanho exato da suíte — ex.: N=XX casos offline incluindo válidos, CNPJ corrompido, contrato vencido e soma divergente]',
        },
        dataset: {
          en: 'Offline reproducible synthetic + adversarial benchmark suite designed to stress-test tax-ID corruption, OCR noise, and expired ERP contracts.',
          pt: 'Suíte de benchmark sintética + adversarial reproduzível offline, desenhada para testar corrupção de CNPJ, ruído OCR e contratos ERP vencidos.',
        },
        trade_offs: [
          {
            en: 'Used SQLite for the HITL queue so reviewers can run the entire stack locally via Docker Compose without managing external brokers; migrates cleanly to Postgres/SQS at high throughput.',
            pt: 'SQLite na fila HITL permite rodar toda a stack localmente via Docker Compose sem brokers externos; migra facilmente para Postgres/SQS em alto volume.',
          },
          {
            en: 'Prioritized 0.0% false auto-approval over maximum auto-approval rate—sending borderline invoices to human review rather than risking ledger corruption.',
            pt: 'Priorizou 0,0% de falso auto-approve acima da taxa máxima de automação — enviando casos limítrofes para revisão humana em vez de arriscar corrupção no ERP.',
          },
        ],
        limitacoes: [
          {
            en: 'Eval scores reflect the curated offline test suite; production deployment requires continuous drift sampling on real vendor PDF templates.',
            pt: 'As métricas refletem a suíte offline curada; em produção real, exige amostragem contínua de drift sobre novos templates de fornecedores.',
          },
        ],
      },
      midia: {
        titulo: {
          en: 'Eval Runner & HITL Queue Screenshot / GIF (Placeholder)',
          pt: 'Print / GIF da Fila HITL & Saída do Eval (Placeholder)',
        },
        instrucao: {
          en: 'Capture a screenshot or short GIF of pytest/eval output + HITL queue UI and save at public/assets/projects/agentic-doc-triage.png (then set disponivel: true).',
          pt: 'Capture um print ou GIF curto do eval rodando + interface da fila HITL e salve em public/assets/projects/agentic-doc-triage.png (e altere disponivel: true).',
        },
        asset_path: '/assets/projects/agentic-doc-triage.png',
        disponivel: false,
      },
      licoes: [
        {
          en: 'Treating human escalation as a first-class state—not an error—unlocked immediate trust from finance stakeholders.',
          pt: 'Tratar a escalada humana como estado de primeira classe—não como erro—destravou confiança imediata da área financeira.',
        },
      ],
    },
  },
  {
    id: 'SYS.02',
    slug: 'ai-ops-automation-hub',
    origem: 'benchmark',
    titulo: {
      en: 'AI Operations & Knowledge-Grounded Automation Hub',
      pt: 'Hub de Operações com IA & Automação Baseada em Conhecimento',
    },
    destaque_home: false,
    ano: '2026',
    domain: { en: 'Support / Webhooks', pt: 'Suporte / Webhooks' },
    signal: 'gray',
    status: { en: 'OPEN-SOURCE · EVAL PASSED', pt: 'OPEN-SOURCE · EVAL OK' },
    trilha: 'applied-ai',
    trilha_label: { en: 'APPLIED AI & OPS', pt: 'IA APLICADA & OPS' },
    tags: ['BM25 + RRF', 'Safety Policy Gate', 'Circuit Breaker', 'SQLite Trace'],
    problema: {
      en: 'Operational automation hub pairing Hybrid RAG (BM25 + vector + RRF) with verifiable citations, policy-gated tool calling, idempotent webhooks, and circuit breakers.',
      pt: 'Hub operacional unindo Hybrid RAG (BM25 + vetorial + RRF) com citações verificáveis, tool-calling protegido por política, webhooks idempotentes e circuit breakers.',
    },
    arquitetura: {
      en: 'Hybrid BM25 + dense retrieval fused via Reciprocal Rank Fusion, wrapped by deterministic safety policy gates, exponential backoff, idempotency keys, and SQLite execution tracing.',
      pt: 'Busca híbrida BM25 + vetorial fundida via Reciprocal Rank Fusion, protegida por policy gates determinísticos, backoff exponencial, chaves de idempotência e tracing em SQLite.',
    },
    metrica: {
      en: 'Offline Eval Suite: Recall@3 100.0% · Grounded Citations 100.0% · Safety Policy Block 100.0%.',
      pt: 'Suíte Offline de Evals: Recall@3 100,0% · Citações Verificadas 100,0% · Bloqueio de Política 100,0%.',
    },
    metrica_destaque: {
      en: '100% POLICY BLOCK · 100% RECALL@3 (EVAL)',
      pt: '100% BLOQUEIO POLÍTICA · 100% RECALL@3 (EVAL)',
    },
    metrica_label_1: { en: 'Safety Policy Block', pt: 'Bloqueio de Política' },
    metrica_val_1: '100.0%',
    metrica_label_2: { en: 'Recall@3 & Citations', pt: 'Recall@3 & Citações' },
    metrica_val_2: '100.0%',
    links: {
      /** TODO: Confirme/ajuste o nome exato do repositório no GitHub e remova github_placeholder: true */
      github: 'https://github.com/jpdatahive/ai-ops-automation-hub',
      github_placeholder: true,
      estudo_ou_demo: '/projetos/ai-ops-automation-hub',
      demo_externa: '',
    },
    estudo: {
      contexto: {
        en: 'Support and operations hubs fail in two ways: hallucinated runbook guidance without citations, and fragile webhook automations that duplicate side effects during upstream outages.',
        pt: 'Hubs de suporte e operações falham de duas formas: respostas sem citação de runbook e automações frágeis que duplicam efeitos colaterais em instabilidades.',
      },
      fronteira_deterministica: [
        {
          en: 'Deterministic safety policy gate blocking unauthorized or destructive tool invocations across all adversarial test cases.',
          pt: 'Safety policy gate determinístico bloqueando chamadas de ferramentas não autorizadas ou destrutivas em todos os casos adversariais.',
        },
        {
          en: 'Idempotent webhook keys, exponential backoff, circuit breakers, and full SQLite trace logging.',
          pt: 'Chaves idempotentes em webhooks, backoff exponencial, circuit breakers e tracing completo em SQLite.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Hybrid retrieval (BM25 lexical + dense embeddings + RRF) surfacing exact runbook clauses with mandatory citations.',
          pt: 'Recuperação híbrida (BM25 lexical + embeddings + RRF) trazendo cláusulas exatas de runbooks com citação obrigatória.',
        },
      ],
      diagrama_ascii: `[Webhook / Ticket Event]
          │ Idempotency Key Check
          ▼
┌──────────────────────────────┐
│ Hybrid RAG (BM25 + Dense RRF)│ ──► Grounded Citations (Eval)
└──────────────┬───────────────┘
               ▼
┌──────────────────────────────┐
│ Safety Policy Gate + Breaker │ ──► Block Unsafe Calls
└──────────────┬───────────────┘
               ▼
   [Downstream Action + SQLite Trace]`,
      resultados: [
        { valor: '100.0%', rotulo: { en: 'Recall@3 (Eval Suite)', pt: 'Recall@3 (Suíte Eval)' } },
        { valor: '100.0%', rotulo: { en: 'Grounded Citations', pt: 'Citações Ancoradas' } },
        { valor: '100.0%', rotulo: { en: 'Safety Policy Block', pt: 'Bloqueio de Política' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '[TODO: preencher N de queries de runbook, testes adversariais de policy block e falhas injetadas de webhook]',
          pt: '[TODO: preencher N de queries de runbook, testes adversariais de policy block e falhas injetadas de webhook]',
        },
        dataset: {
          en: 'Offline operational runbook corpus + adversarial prompt/tool-call test suite with simulated webhook retries.',
          pt: 'Corpus offline de runbooks operacionais + suíte adversarial de tool-calling com falhas simuladas de webhook.',
        },
        trade_offs: [
          {
            en: 'Paired BM25 with Reciprocal Rank Fusion instead of vector-only search so exact error codes (e.g., HTTP/ERP IDs) are never lost to semantic smoothing.',
            pt: 'Combinei BM25 com Reciprocal Rank Fusion em vez de busca puramente vetorial para que códigos exatos de erro/ERP nunca se percam por suavização semântica.',
          },
        ],
        limitacoes: [
          {
            en: 'Evaluated on a controlled runbook corpus; larger multi-tenant corpora require chunking governance and periodic index freshness checks.',
            pt: 'Avaliado em corpus controlado de runbooks; corpora multi-tenant maiores exigem governança de chunking e atualização contínua de índices.',
          },
        ],
      },
      midia: {
        titulo: {
          en: 'Trace Inspector & Retrieval Output Screenshot (Placeholder)',
          pt: 'Print do Trace SQLite & Busca Híbrida (Placeholder)',
        },
        instrucao: {
          en: 'Add a screenshot of SQLite trace output or RAG citation view at public/assets/projects/ai-ops-hub.png and set disponivel: true.',
          pt: 'Adicione um print do trace SQLite ou resposta com citações em public/assets/projects/ai-ops-hub.png e altere disponivel: true.',
        },
        asset_path: '/assets/projects/ai-ops-hub.png',
        disponivel: false,
      },
      licoes: [
        {
          en: 'Pairing BM25 lexical matching with RRF eliminates the exact-code blind spots common in vector-only RAG.',
          pt: 'Combinar BM25 lexical com RRF elimina os pontos cegos em códigos exatos comuns em RAG puramente vetorial.',
        },
      ],
    },
  },
  {
    id: 'SYS.03',
    slug: 'grid-risk-roi',
    origem: 'benchmark',
    titulo: {
      en: 'Electrical Grid Failure Risk & Maintenance ROI',
      pt: 'Risco de Falha em Rede Elétrica & ROI de Manutenção',
    },
    destaque_home: true,
    ano: '2026',
    domain: { en: 'Electrical Utility', pt: 'Energia Elétrica' },
    signal: 'ink',
    status: { en: 'OPEN-SOURCE · SIMULATED ROI', pt: 'OPEN-SOURCE · ROI SIMULADO' },
    trilha: 'decision-ml',
    trilha_label: { en: 'DECISION ROI & ML', pt: 'ML DE DECISÃO & ROI' },
    tags: ['Temporal Split', 'Cost-Sensitive Threshold', 'ROI Simulator', 'Mini-PRD'],
    problema: {
      en: 'Predicts 7-day feeder failures with leakage-free temporal splits and optimizes dispatch thresholds against DEC/FEC regulatory penalties vs. field crew cost.',
      pt: 'Prevê falhas em alimentadores (7 dias) com split temporal sem vazamento e otimiza limiares de despacho frente a multas DEC/FEC vs. custo de equipe.',
    },
    arquitetura: {
      en: 'Leakage-free temporal ML pipeline + cost-sensitive decision optimizer balancing preventive crew cost against regulatory outage penalties + interactive ROI simulator.',
      pt: 'Pipeline ML com split temporal sem vazamento + otimizador de limiar sensível a custo balanceando equipe preventiva vs. multas regulatórias + simulador interativo de ROI.',
    },
    metrica: {
      en: 'Temporal ROC-AUC 0.9067 · Simulated Total Cost Delta -40.6% (R$ 561k net savings vs. naive cutoff).',
      pt: 'ROC-AUC Temporal 0,9067 · Redução Simulada de Custo Total -40,6% (R$ 561 mil vs. corte ingênuo).',
    },
    metrica_destaque: {
      en: '-40.6% COST (R$ 561k SIM.) · AUC 0.9067',
      pt: '-40,6% CUSTO (R$ 561k SIM.) · AUC 0,9067',
    },
    metrica_label_1: { en: 'Simulated Cost Delta', pt: 'Redução Custo (Sim.)' },
    metrica_val_1: '-40.6%',
    metrica_label_2: { en: 'Temporal ROC-AUC', pt: 'ROC-AUC Temporal' },
    metrica_val_2: '0.9067',
    links: {
      /** TODO: Confirme/ajuste o nome exato do repositório no GitHub e remova github_placeholder: true */
      github: 'https://github.com/jpdatahive/grid-risk-roi',
      github_placeholder: true,
      estudo_ou_demo: '/projetos/grid-risk-roi',
      demo_externa: '',
    },
    estudo: {
      contexto: {
        en: 'Utility dispatch teams face an asymmetric financial reality: sending a preventive crew costs far less than emergency outages and DEC/FEC regulatory penalties, yet dispatching blindly exhausts limited field crews.',
        pt: 'Equipes de despacho elétrico enfrentam uma realidade assimétrica: enviar uma equipe preventiva custa muito menos que falhas emergenciais e multas DEC/FEC, mas despachar sem critério esgota a capacidade de campo.',
      },
      fronteira_deterministica: [
        {
          en: 'Strict temporal train/validation/test split guaranteeing zero future leakage across feeder telemetry.',
          pt: 'Split temporal estrito garantindo zero vazamento futuro na telemetria dos alimentadores.',
        },
        {
          en: 'Explicit cost-matrix optimizer mapping probability thresholds directly to BRL net impact.',
          pt: 'Otimizador explícito de matriz de custo mapeando limiares de probabilidade direto para impacto líquido em reais.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Gradient-boosted 7-day feeder failure probability scorer trained on weather, load, and maintenance history.',
          pt: 'Modelo de probabilidade de falha em 7 dias treinado em clima, carga e histórico de manutenção.',
        },
      ],
      diagrama_ascii: `[Feeder Telemetry + Weather + History]
                 │ Strict Temporal Split
                 ▼
┌─────────────────────────────────┐
│ 7-Day Failure Risk Model        │ ──► ROC-AUC 0.9067
└────────────────┬────────────────┘
                 ▼
┌─────────────────────────────────┐
│ DEC/FEC vs Crew Cost Optimizer  │ ──► Optimal Dispatch Threshold
└────────────────┬────────────────┘
                 ▼
   [Crew Dispatch Queue · -40.6% Sim. Cost]`,
      resultados: [
        { valor: '0.9067', rotulo: { en: 'Temporal ROC-AUC', pt: 'ROC-AUC Temporal' } },
        { valor: '-40.6%', rotulo: { en: 'Simulated Cost Delta', pt: 'Redução Simulada de Custo' } },
        { valor: 'R$ 561k', rotulo: { en: 'Simulated Net Savings', pt: 'Economia Líquida Simulada' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '[TODO: preencher período/N de registros da série temporal e premissas de custo equipe vs. multa DEC/FEC]',
          pt: '[TODO: preencher período/N de registros da série temporal e premissas de custo equipe vs. multa DEC/FEC]',
        },
        dataset: {
          en: 'Synthetic domain-modeled utility feeder telemetry benchmark (inspired by real Brazilian electrical distribution economics).',
          pt: 'Benchmark sintético modelado para telemetria de alimentadores elétricos (inspirado na economia real de distribuição de energia no Brasil).',
        },
        trade_offs: [
          {
            en: 'Optimized the operating threshold directly on expected BRL cost instead of default 0.5 accuracy—explicitly surfacing crew-capacity constraints.',
            pt: 'Otimizei o limiar operacional diretamente no custo esperado em reais em vez do corte padrão de 0,5 — explicitando restrições de capacidade de equipes.',
          },
        ],
        limitacoes: [
          {
            en: 'Savings (R$ 561k) are simulated under explicit cost-matrix assumptions; real utility rollout requires calibrating against SCADA outage logs and regional ANEEL penalty tiers.',
            pt: 'A economia (R$ 561k) é simulada sob premissas explícitas da matriz de custo; implantação real exige calibração com logs SCADA e faixas regulatórias da ANEEL.',
          },
        ],
      },
      midia: {
        titulo: {
          en: 'ROI Simulator & Cost-Curve Chart (Placeholder)',
          pt: 'Print do Simulador de ROI & Curva de Custo (Placeholder)',
        },
        instrucao: {
          en: 'Export the threshold-vs-BRL cost curve or simulator UI screenshot to public/assets/projects/grid-risk-roi.png and set disponivel: true.',
          pt: 'Exporte o gráfico de limiar vs. custo em reais ou print do simulador para public/assets/projects/grid-risk-roi.png e altere disponivel: true.',
        },
        asset_path: '/assets/projects/grid-risk-roi.png',
        disponivel: false,
      },
      licoes: [
        {
          en: 'Tuning the operating threshold directly on BRL cost outperformed default 0.5 probability cutoffs by a wide margin.',
          pt: 'Calibrar o limiar operacional diretamente no custo em reais superou com folga o corte padrão de 0,5.',
        },
      ],
    },
  },
  {
    id: 'SYS.04',
    slug: 'saas-churn-decision-studio',
    origem: 'benchmark',
    titulo: {
      en: 'SaaS Churn Intelligence & Retention ROI Studio',
      pt: 'Inteligência de Churn SaaS & Estúdio de ROI de Retenção',
    },
    destaque_home: false,
    ano: '2026',
    domain: { en: 'B2B SaaS / Product', pt: 'SaaS B2B / Produto' },
    signal: 'ink',
    status: { en: 'OPEN-SOURCE · SIMULATED ROI', pt: 'OPEN-SOURCE · ROI SIMULADO' },
    trilha: 'decision-ml',
    trilha_label: { en: 'DECISION ROI & ML', pt: 'ML DE DECISÃO & ROI' },
    tags: ['ENRV Optimization', 'Root-Cause Drivers', 'Mini-PRD', 'ROI Simulator'],
    problema: {
      en: 'Diagnoses B2B churn root causes, quantifies MRR/LTV at risk, and selects the optimal retention playbook via Expected Net Retention Value (ENRV).',
      pt: 'Diagnostica causa raiz de churn B2B, quantifica MRR/LTV em risco e escolhe o playbook ideal via Expected Net Retention Value (ENRV).',
    },
    arquitetura: {
      en: 'Churn risk + root-cause attribution pipeline paired with an Expected Net Retention Value (ENRV) policy selector avoiding margin burn on unnecessary discounts.',
      pt: 'Pipeline de risco de churn + atribuição de causa raiz combinado com seletor de política ENRV evitando queimar margem com descontos desnecessários.',
    },
    metrica: {
      en: 'ROC-AUC 0.8328 · R$ 988k Simulated Net LTV Retained over 12 months.',
      pt: 'ROC-AUC 0,8328 · R$ 988 mil de LTV Líquido Retido Simulado em 12 meses.',
    },
    metrica_destaque: {
      en: 'R$ 988k NET LTV (SIM.) · AUC 0.8328',
      pt: 'R$ 988k LTV LÍQUIDO (SIM.) · AUC 0,8328',
    },
    metrica_label_1: { en: 'Simulated Net LTV', pt: 'LTV Líquido (Sim.)' },
    metrica_val_1: 'R$ 988k',
    metrica_label_2: { en: 'ROC-AUC', pt: 'ROC-AUC' },
    metrica_val_2: '0.8328',
    links: {
      /** TODO: Confirme/ajuste o nome exato do repositório no GitHub e remova github_placeholder: true */
      github: 'https://github.com/jpdatahive/saas-churn-decision-studio',
      github_placeholder: true,
      estudo_ou_demo: '/projetos/saas-churn-decision-studio',
      demo_externa: '',
    },
    estudo: {
      contexto: {
        en: 'Blanket retention discounts destroy gross margin by subsidizing customers who would have renewed anyway. Customer Success teams need ranked root-cause drivers paired with economically optimal actions.',
        pt: 'Descontos genéricos de retenção corroem margem subsidiando clientes que já renovariam. Times de CS precisam de causas raiz priorizadas com ações economicamente ótimas.',
      },
      fronteira_deterministica: [
        {
          en: 'Expected Net Retention Value (ENRV) decision policy comparing intervention cost against expected saved LTV.',
          pt: 'Política de decisão ENRV comparando custo de intervenção contra LTV esperado salvo.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Churn propensity model with per-account feature attributions guiding CS playbooks.',
          pt: 'Modelo de propensão a churn com atribuição por conta guiando playbooks de CS.',
        },
      ],
      diagrama_ascii: `[Account Usage + Billing + Support]
                 │
                 ▼
┌─────────────────────────────────┐
│ Churn Scorer + Root-Cause Rank  │ ──► ROC-AUC 0.8328
└────────────────┬────────────────┘
                 ▼
┌─────────────────────────────────┐
│ ENRV Playbook Optimizer         │ ──► No-Offer / CS Call / Targeted Offer
└────────────────┬────────────────┘
                 ▼
      [R$ 988k Sim. Net LTV Retained]`,
      resultados: [
        { valor: '0.8328', rotulo: { en: 'ROC-AUC', pt: 'ROC-AUC' } },
        { valor: 'R$ 988k', rotulo: { en: 'Simulated Net LTV (12m)', pt: 'LTV Líquido Simulado (12m)' } },
        { valor: 'PASS', rotulo: { en: 'Eval Gate', pt: 'Eval Gate' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '[TODO: preencher N de contas B2B simuladas e premissas de taxa de uplift por playbook]',
          pt: '[TODO: preencher N de contas B2B simuladas e premissas de taxa de uplift por playbook]',
        },
        dataset: {
          en: 'Synthetic B2B SaaS cohort dataset with modeled usage decay, billing friction, and support ticket signals.',
          pt: 'Dataset sintético de coortes SaaS B2B com queda de uso, atrito de cobrança e sinais de suporte.',
        },
        trade_offs: [
          {
            en: 'Separated churn risk prediction from intervention selection (ENRV policy) so finance can update discount/CS-hour costs without retraining ML models.',
            pt: 'Separei a previsão de risco da política de intervenção (ENRV) para finanças ajustar custos de desconto/hora de CS sem retreinar modelos.',
          },
        ],
        limitacoes: [
          {
            en: 'Treatment uplift is simulated; production deployment requires randomized holdout A/B groups to measure true incremental retention.',
            pt: 'O uplift de intervenção é simulado; em produção real, requer grupos de controle A/B para medir retenção incremental verdadeira.',
          },
        ],
      },
      midia: {
        titulo: {
          en: 'ENRV Studio Interface Screenshot (Placeholder)',
          pt: 'Print do Estúdio ENRV (Placeholder)',
        },
        instrucao: {
          en: 'Save a screenshot of the churn decision studio UI at public/assets/projects/saas-churn-studio.png and set disponivel: true.',
          pt: 'Salve um print da interface do estúdio de churn em public/assets/projects/saas-churn-studio.png e altere disponivel: true.',
        },
        asset_path: '/assets/projects/saas-churn-studio.png',
        disponivel: false,
      },
      licoes: [
        {
          en: 'Framing retention around ENRV immediately aligns Data Science with Finance and Customer Success leadership.',
          pt: 'Enquadrar retenção em torno do ENRV alinha imediatamente Ciência de Dados com Finanças e Customer Success.',
        },
      ],
    },
  },
  {
    id: 'SYS.05',
    slug: 'hospital-surge-early-warning',
    origem: 'benchmark',
    titulo: {
      en: 'Hospital ICU Surge Warning & Calibrated Triage',
      pt: 'Alerta de Sobrecarga em UTI & Triagem Calibrada',
    },
    destaque_home: false,
    ano: '2026',
    domain: { en: 'Public Health (ICU)', pt: 'Saúde Pública (UTI)' },
    signal: 'red',
    status: { en: 'OPEN-SOURCE · EVAL PASSED', pt: 'OPEN-SOURCE · EVAL OK' },
    trilha: 'decision-ml',
    trilha_label: { en: 'DECISION ROI & ML', pt: 'ML DE DECISÃO & ROI' },
    tags: ['Walk-Forward CV', 'ECE 0.0273', '10:1 Cost Matrix', 'What-If Simulator'],
    problema: {
      en: 'Walk-forward weekly ICU bed demand forecasting with 90% prediction intervals and probability-calibrated clinical triage under 10:1 asymmetric error cost.',
      pt: 'Previsão semanal walk-forward de demanda de leitos de UTI com IC 90% e triagem clínica calibrada sob custo assimétrico 10:1.',
    },
    arquitetura: {
      en: 'Walk-forward cross-validated time-series forecaster + calibrated clinical risk classifier (ECE 0.0273) + interactive bed-capacity what-if simulator.',
      pt: 'Previsão temporal com validação walk-forward + classificador clínico calibrado (ECE 0,0273) + simulador interativo what-if de capacidade.',
    },
    metrica: {
      en: 'Forecast MAE -26.4% vs baseline · Recall 94.6% · Calibration ECE 0.0273.',
      pt: 'MAE -26,4% vs baseline · Recall 94,6% · Calibração ECE 0,0273.',
    },
    metrica_destaque: {
      en: 'MAE -26.4% · RECALL 94.6% · ECE 0.0273',
      pt: 'MAE -26,4% · RECALL 94,6% · ECE 0,0273',
    },
    metrica_label_1: { en: 'Forecast MAE vs Base', pt: 'MAE vs Baseline' },
    metrica_val_1: '-26.4%',
    metrica_label_2: { en: 'Recall · Calibration', pt: 'Recall · Calibração' },
    metrica_val_2: '94.6% · ECE 2.7%',
    links: {
      /** TODO: Confirme/ajuste o nome exato do repositório no GitHub e remova github_placeholder: true */
      github: 'https://github.com/jpdatahive/hospital-surge-early-warning',
      github_placeholder: true,
      estudo_ou_demo: '/projetos/hospital-surge-early-warning',
      demo_externa: '',
    },
    estudo: {
      contexto: {
        en: 'In ICU triage and capacity planning, missing a high-risk surge event carries a severe asymmetric penalty (10:1). Hospital directors need trustworthy probability calibration and 90% prediction intervals, not point guesses.',
        pt: 'Em triagem e planejamento de UTI, perder um evento de sobrecarga tem penalidade severa (10:1). Diretores precisam de probabilidades calibradas e intervalos de predição de 90%.',
      },
      fronteira_deterministica: [
        {
          en: 'Walk-forward weekly backtesting and explicit 10:1 asymmetric cost matrix enforcing high-recall clinical alerts.',
          pt: 'Backtesting semanal walk-forward e matriz de custo assimétrico 10:1 garantindo alto recall clínico.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Probability-calibrated demand & triage models delivering ECE 0.0273 and 90% empirical coverage.',
          pt: 'Modelos calibrados de demanda e triagem entregando ECE 0,0273 e cobertura empírica de 90%.',
        },
      ],
      diagrama_ascii: `[Weekly Admissions + Seasonal Signals]
                 │ Walk-Forward CV
                 ▼
┌─────────────────────────────────┐
│ Bed Demand Forecast (90% PI)    │ ──► MAE -26.4% vs base
└────────────────┬────────────────┘
                 ▼
┌─────────────────────────────────┐
│ Calibrated Triage (10:1 Matrix) │ ──► Recall 94.6% · ECE 0.0273
└─────────────────────────────────┘`,
      resultados: [
        { valor: '-26.4%', rotulo: { en: 'Forecast MAE vs baseline', pt: 'Redução de MAE vs baseline' } },
        { valor: '94.6%', rotulo: { en: 'High-Risk Recall', pt: 'Recall em Alto Risco' } },
        { valor: '0.0273', rotulo: { en: 'Calibration Error (ECE)', pt: 'Erro de Calibração (ECE)' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '[TODO: preencher número de semanas de backtest walk-forward e N de episódios de triagem avaliados]',
          pt: '[TODO: preencher número de semanas de backtest walk-forward e N de episódios de triagem avaliados]',
        },
        dataset: {
          en: 'Public/synthetic hospital ICU admission series evaluated strictly with expanding walk-forward cross-validation.',
          pt: 'Série pública/sintética de internações em UTI avaliada estritamente com validação cruzada walk-forward.',
        },
        trade_offs: [
          {
            en: 'Prioritized probability calibration (ECE) and 90% prediction intervals over squeezing raw ROC-AUC—since capacity decisions depend on honest uncertainty bounds.',
            pt: 'Priorizei calibração de probabilidade (ECE) e intervalos de predição de 90% acima de espremer ROC-AUC bruto — pois decisões de leitos dependem de incerteza confiável.',
          },
        ],
        limitacoes: [
          {
            en: 'Clinical decision support only (non-diagnostic benchmark); hospital deployment requires local epidemiological validation and regulatory review.',
            pt: 'Benchmark de apoio à decisão operacional (não diagnóstico); uso hospitalar real exige validação epidemiológica local e revisão regulatória.',
          },
        ],
      },
      midia: {
        titulo: {
          en: 'Walk-Forward Forecast & Calibration Reliability Plot (Placeholder)',
          pt: 'Gráfico de Previsão Walk-Forward & Calibração (Placeholder)',
        },
        instrucao: {
          en: 'Add the 90% prediction interval & reliability curve plot at public/assets/projects/hospital-surge.png and set disponivel: true.',
          pt: 'Adicione o gráfico de intervalos de 90% e curva de calibração em public/assets/projects/hospital-surge.png e altere disponivel: true.',
        },
        asset_path: '/assets/projects/hospital-surge.png',
        disponivel: false,
      },
      licoes: [
        {
          en: 'Calibration (ECE) matters as much as discrimination (AUC) whenever downstream operators make capacity commitments from predicted probabilities.',
          pt: 'Calibração (ECE) importa tanto quanto discriminação (AUC) sempre que gestores comprometem recursos reais com base em probabilidades.',
        },
      ],
    },
  },
];

export const featuredProjects = projects.filter((p) => p.destaque_home);
