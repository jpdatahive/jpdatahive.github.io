import type { ProjectItem } from './types';

/**
 * MODULAR PROJECTS REGISTRY — Production Client Cases + Open-Source Benchmarks
 *
 * - `origem: 'production'`  -> Real enterprise deliveries (NDA-safe architecture & verified operational metrics).
 * - `origem: 'benchmark'`   -> Open-source reference systems backed by executable Python code & reproducible evals.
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
      diagrama_svg: {
        light: '/assets/projects/bees-databricks-app-architecture-light.svg',
        dark: '/assets/projects/bees-databricks-app-architecture-dark.svg',
        ptLight: '/assets/projects/bees-databricks-app-architecture-pt-light.svg',
        ptDark: '/assets/projects/bees-databricks-app-architecture-pt-dark.svg',
        alt: {
          en: 'NDA-safe architecture diagram of the AB InBev (BEES) Self-Service Databricks Ops App and Agentic ERP Sheets pipeline.',
          pt: 'Diagrama de arquitetura sanitizado sob NDA do Databricks App Self-Service e fluxo agêntico para planilhas ERP na AB InBev (BEES).',
        },
        caption: {
          en: 'NDA-Safe Architecture — Self-Service UI → FastAPI Databricks App → Unity Catalog SQL & Bounded Agentic Extractor → ERP-Ready XLSX',
          pt: 'Arquitetura Sanitizada (NDA) — UI Self-Service → FastAPI Databricks App → Unity Catalog SQL & Extrator Agêntico Delimitado → XLSX para ERP',
        },
      },
      resultados: [
        { valor: '1 → 1000s', rotulo: { en: 'Records per Batch Run', pt: 'Registros por Execução' } },
        { valor: '10 / 10', rotulo: { en: 'Analysts Adopted Daily', pt: 'Analistas em Uso Diário' } },
        { valor: '~30s → 1x', rotulo: { en: 'Lookup Friction Eliminated', pt: 'Atrito de Consulta Eliminado' } },
        { valor: 'LIVE', rotulo: { en: 'Production Status', pt: 'Status em Produção' } },
      ],
      metodologia_eval: {
        amostra: {
          en: 'Daily production usage across 10/10 support analysts running batch CNPJ lookups (scaling from 1 record per ~30s to thousands per run) and recurring PDF-to-ERP extractions.',
          pt: 'Uso diário em produção por 10/10 analistas de suporte executando consultas em lote de CNPJ (de 1 registro a cada ~30s para milhares por execução) e extrações recorrentes de PDFs para ERP.',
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
            en: 'SQL Warehouse warm-up latency and heterogeneous vendor PDF layouts require deterministic schema checks and analyst confirmation on low-confidence rows before ERP upload.',
            pt: 'Latência inicial do SQL Warehouse e variações de layout em PDFs de fornecedores exigem checagens determinísticas de schema e confirmação humana em casos ambíguos antes da carga no ERP.',
          },
        ],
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
      diagrama_svg: {
        light: '/assets/projects/sirtec-ocr-audit-architecture-light.svg',
        dark: '/assets/projects/sirtec-ocr-audit-architecture-dark.svg',
        ptLight: '/assets/projects/sirtec-ocr-audit-architecture-pt-light.svg',
        ptDark: '/assets/projects/sirtec-ocr-audit-architecture-pt-dark.svg',
        alt: {
          en: 'NDA-safe architecture diagram of the Sirtec Computer Vision & OCR Field Billing Audit pipeline reconciling watermarked photos against ERP billing tables.',
          pt: 'Diagrama de arquitetura sanitizado sob NDA da auditoria de faturamento em campo com OpenCV e PyTesseract na Sirtec conciliada contra o ERP.',
        },
        caption: {
          en: 'NDA-Safe Architecture — Watermarked Field Photos → Local OpenCV + PyTesseract OCR → Deterministic ERP Billing Audit (~R$ 200k)',
          pt: 'Arquitetura Sanitizada (NDA) — Fotos de Campo com Marca d’Água → OpenCV + PyTesseract Local → Auditoria Determinística no ERP (~R$ 200 mil)',
        },
      },
      resultados: [
        { valor: '~R$ 200k', rotulo: { en: 'Audited Financial Recovery', pt: 'Recuperação Financeira Auditada' } },
        { valor: '100%', rotulo: { en: '1-Year Backlog Covered', pt: 'Cobertura do Backlog (1 Ano)' } },
        { valor: '4x / 16m', rotulo: { en: 'Career Promotions Triggered', pt: 'Promoções em 16 Meses' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '100% coverage of a 12-month field archive comprising thousands of watermarked tree-pruning photos reconciled against ERP billing tables.',
          pt: 'Cobertura de 100% de um acervo de 12 meses com milhares de fotos de poda com marca d’água conciliadas contra tabelas de faturamento no ERP.',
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
      diagrama_svg: {
        light: '/assets/projects/enel-portal-automation-architecture-light.svg',
        dark: '/assets/projects/enel-portal-automation-architecture-dark.svg',
        ptLight: '/assets/projects/enel-portal-automation-architecture-pt-light.svg',
        ptDark: '/assets/projects/enel-portal-automation-architecture-pt-dark.svg',
        alt: {
          en: 'NDA-safe architecture diagram of the Enel deterministic Python and Playwright web portal automation feeding Power BI executive KPI dashboards.',
          pt: 'Diagrama de arquitetura sanitizado sob NDA da automação determinística em Python e Playwright na Enel alimentando dashboards Power BI.',
        },
        caption: {
          en: 'NDA-Safe Architecture — Legacy Portals → Python + Playwright (0 LLMs) → Deterministic Normalization → Power BI Executive KPI Suite',
          pt: 'Arquitetura Sanitizada (NDA) — Portais Legados → Python + Playwright (0 LLMs) → Normalização Determinística → Suíte de KPIs Power BI',
        },
      },
      resultados: [
        { valor: '~40h/mo', rotulo: { en: 'Manual Ops Hours Saved', pt: 'Horas Manuais Economizadas' } },
        { valor: '~2h/day', rotulo: { en: 'Daily Routine Eliminated', pt: 'Rotina Diária Eliminada' } },
        { valor: '0 LLMs', rotulo: { en: 'Pragmatic Deterministic Fit', pt: 'Solução 100% Determinística' } },
      ],
      metodologia_eval: {
        amostra: {
          en: 'Daily recurring corporate web portal extraction and consolidation routines benchmarked against prior manual analyst execution (~2h/day, ~40h/month saved).',
          pt: 'Rotinas diárias recorrentes de extração e consolidação em portais corporativos medidas contra a execução manual anterior (~2h/dia, ~40h/mês economizadas).',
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
      en: 'Agentic Document Triage & ERP Reconciliation Pipeline',
      pt: 'Triagem Agêntica de Documentos & Conciliação ERP',
    },
    destaque_home: true,
    ano: '2026',
    domain: { en: 'ERP / Operations', pt: 'ERP / Operações' },
    signal: 'green',
    status: { en: 'OPEN-SOURCE · CI EVAL PASS', pt: 'OPEN-SOURCE · EVAL CI OK' },
    trilha: 'applied-ai',
    trilha_label: { en: 'APPLIED AI & OPS', pt: 'IA APLICADA & OPS' },
    tags: ['FastAPI + HTMX', 'Pydantic v2', 'SQLite HITL', 'Docker'],
    problema: {
      en: 'Productizes supplier PDF triage (invoices, POs, service orders) by separating LLM extraction from 100% deterministic normalization, CSV/XLSX cross-referencing, CNPJ mod-11 checks, HITL review, and closed ERP batch exports.',
      pt: 'Produtiza a triagem de PDFs de fornecedores (notas fiscais, pedidos, OS) separando extração via LLM de normalização 100% determinística, cruzamento CSV/XLSX, validação CNPJ mód. 11, fila HITL e despacho fechado para ERP.',
    },
    arquitetura: {
      en: 'Python 3.12+ (uv) + FastAPI + Jinja2/HTMX split-screen HITL UI + pdfplumber/SHA-256 ingestion + pluggable OpenAI-compatible or offline cassette extractors + deterministic normalization, box↔unit math & validation gate feeding closed SQLite ERP batches (CSV/XLSX).',
      pt: 'Python 3.12+ (uv) + FastAPI + interface HITL split-screen em Jinja2/HTMX + ingestão pdfplumber/SHA-256 + extratores plugáveis (LLM OpenAI-compatible ou cassetes offline) + gate determinístico de normalização, conversão caixa↔unidade e validação gerando lotes ERP fechados em SQLite (CSV/XLSX).',
    },
    metrica: {
      en: 'CI Regression Gate (N=16 golden cases, 72 pytest tests): Routing Accuracy 100.0% · Expected Issue Recall 100.0% · False Auto-Approve 0.0% (max_retries=1).',
      pt: 'Eval Gate de CI (N=16 casos golden, 72 testes pytest): Acurácia de Roteamento 100,0% · Recall de Divergências 100,0% · Falso Auto-Approve 0,0% (max_retries=1).',
    },
    metrica_destaque: {
      en: '0.0% FALSE APPROVE · 16/16 ROUTING (CI EVAL)',
      pt: '0,0% FALSO APPROVE · 16/16 ROTEAMENTO (EVAL CI)',
    },
    metrica_label_1: { en: 'False Auto-Approve', pt: 'Falso Auto-Approve' },
    metrica_val_1: '0.0%',
    metrica_label_2: { en: 'CI Eval (N=16)', pt: 'Eval CI (N=16)' },
    metrica_val_2: '100.0%',
    links: {
      github: 'https://github.com/jpdatahive/agentic-doc-triage',
      estudo_ou_demo: '/projetos/agentic-doc-triage',
      demo_externa: '',
    },
    estudo: {
      contexto: {
        en: 'B2B back-office teams receive supplier PDFs (invoices, purchase orders, packing lists, service orders) with inconsistent layouts and packaging units (boxes vs. units vs. items-per-box) that must be reconciled against vendor master data, SKU catalogs, and contract ceilings before ERP import. Running documents 1-by-1 in chat UIs breaks down at scale with silent cross-referencing hallucinations, duplicate invoices, and zero auditability.',
        pt: 'Times de back-office B2B recebem PDFs de fornecedores (notas fiscais, pedidos, romaneios, ordens de serviço) com layouts e unidades de embalagem inconsistentes (caixas vs. unidades vs. itens/caixa) que precisam ser conciliados contra cadastros de fornecedores, catálogos de SKUs e tetos contratuais antes da carga no ERP. Rodar 1 a 1 em chats quebra em escala por alucinações silenciosas, duplicidade e falta de auditabilidade.',
      },
      fronteira_deterministica: [
        {
          en: '100% deterministic normalization (dates, CNPJs, cost centers, box↔unit packaging math) and CSV/XLSX cross-referencing against 12-vendor master data and 36-SKU catalog.',
          pt: 'Normalização 100% determinística (datas, CNPJs, centros de custo, conversão caixa↔unidade) e cruzamento CSV/XLSX contra cadastro de 12 fornecedores e catálogo de 36 SKUs.',
        },
        {
          en: 'Modulo-11 CNPJ validation, line-item arithmetic guardrails, contract ceiling checks, and SHA-256 duplicate blocking with evidence-based routing (zero self-reported LLM confidence).',
          pt: 'Validação CNPJ módulo 11, guardrails aritméticos por item, tetos contratuais e bloqueio de duplicidade por SHA-256 com roteamento baseado em evidência (zero confiança autorreportada pelo LLM).',
        },
        {
          en: 'Bounded self-correction cap (max_retries=1), immutable closed ERP batches (BATCH-YYYYMMDD-NNN) in SQLite, and zero-cost CI regression gate blocking release if false auto-approval rises above 0.0%.',
          pt: 'Autocorreção limitada (max_retries=1), lotes ERP fechados e imutáveis (BATCH-YYYYMMDD-NNN) em SQLite e eval regression gate de CI bloqueando deploy caso qualquer falso auto-approve supere 0,0%.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Unstructured extraction of vendor fields, line items, and totals from heterogeneous supplier PDFs (optionally guided by per-vendor MappingHints) via an OpenAI-compatible SDK (Ollama, Gemini, Groq, OpenRouter).',
          pt: 'Extração não estruturada de fornecedor, itens e totais a partir de PDFs heterogêneos (opcionalmente guiada por MappingHints por fornecedor) via SDK OpenAI-compatible (Ollama, Gemini, Groq, OpenRouter).',
        },
        {
          en: 'Single targeted re-inspection of the source PDF (max_retries=1) triggered strictly on recoverable extraction or arithmetic discrepancies — never fabricating amounts.',
          pt: 'Reinspeção direcionada única do PDF fonte (max_retries=1) disparada estritamente em divergências recuperáveis de extração ou aritmética — sem jamais fabricar valores.',
        },
      ],
      diagrama_ascii: `[PDF(s) + Reference CSV/XLSX + Optional MappingHints]
                         │
                         ▼
┌───────────────────────────────────────────────────┐
│ 1. Ingest (pdfplumber + SHA-256) + 2. LLM Extract │ (Agentic Edge)
└────────────────────────┬──────────────────────────┘
                         ▼
┌───────────────────────────────────────────────────┐
│ 3. Normalize (Dates, CNPJ, Box↔Unit Math)         │ (100% Deterministic)
│ 4. Reconcile & Validate (Mod-11, Math, Ceilings)  │
└──────┬─────────────────┬──────────────────┬───────┘
       │ Recoverable     │ Clean            │ Over Ceiling / Unresolved
       │ (retries < 1)   │                  ▼
       ▼                 │        [NEEDS_HUMAN_REVIEW] ──► Split-Screen HTMX UI
[5. Self-Correct] ──► (3)│                  │ (Approve + Re-validate)
                         ▼                  ▼
                  [AUTO_APPROVED / HUMAN_APPROVED]     (INVALID_CNPJ / DUP ──► REJECTED)
                         │
                         ▼
         [Closed ERP Batch · Immutable CSV/XLSX + Audit History]`,
      diagrama_svg: {
        light: '/assets/projects/agentic-doc-triage-architecture-light.svg',
        dark: '/assets/projects/agentic-doc-triage-architecture-dark.svg',
        ptLight: '/assets/projects/agentic-doc-triage-architecture-pt-light.svg',
        ptDark: '/assets/projects/agentic-doc-triage-architecture-pt-dark.svg',
        alt: {
          en: 'End-to-end architecture diagram of Agentic Document Triage & ERP Reconciliation Pipeline showing LLM extraction boundary, deterministic normalization/validation, bounded self-correction, HITL review, and immutable ERP batch dispatch.',
          pt: 'Diagrama de arquitetura ponta a ponta do Agentic Document Triage & ERP Reconciliation Pipeline mostrando a fronteira de extração via LLM, normalização/validação determinística, autocorreção limitada, revisão HITL e despacho imutável de lotes ERP.',
        },
        caption: {
          en: 'Architecture Flow — PDF Ingestion → LLM Extraction Boundary → Deterministic Reconciliation & Validation → HITL / Closed ERP Batches',
          pt: 'Fluxo de Arquitetura — Ingestão PDF → Fronteira de Extração LLM → Conciliação & Validação Determinística → HITL / Lotes ERP Fechados',
        },
      },
      resultados: [
        { valor: '0.0%', rotulo: { en: 'False Auto-Approve (Hard Gate)', pt: 'Falso Auto-Approve (Hard Gate)' } },
        { valor: '16 / 16', rotulo: { en: 'Routing & Issue Recall (100%)', pt: 'Roteamento & Recall (100%)' } },
        { valor: '72', rotulo: { en: 'Pytest Unit & API Tests', pt: 'Testes Pytest (Unit + API)' } },
        { valor: 'max=1', rotulo: { en: 'Bounded Self-Correction', pt: 'Autocorreção Limitada' } },
      ],
      metodologia_eval: {
        amostra: {
          en: 'Two-tier harness: Level 1 CI Regression Gate runs on every push over N=16 golden cases (12 structured PDFs, 2 messy unstructured PDFs via recorded LLM cassettes, 1 multi-attempt self_correct recovery cassette, and 1 LLM line-item arithmetic hallucination cassette) plus 72 pytest tests. Level 2 Live LLM Eval Suite benchmarks 4 messy unstructured PDFs head-to-head against the offline regex baseline.',
          pt: 'Harness em dois níveis: Nível 1 (CI Regression Gate) roda a cada push sobre N=16 casos golden (12 PDFs estruturados, 2 PDFs desestruturados via cassetes LLM gravados, 1 cassete de recuperação self_correct e 1 cassete de alucinação aritmética de item) somado a 72 testes pytest. Nível 2 (Live LLM Eval Suite) compara LLMs reais contra o baseline regex em 4 PDFs bagunçados.',
        },
        dataset: {
          en: 'Reproducible synthetic + adversarial fixture suite (12-vendor CSV, 36-SKU XLSX catalog, 12 structured PDFs, 4 messy unstructured PDFs with swapped borderless columns, prose letters, and competing footer totals).',
          pt: 'Suíte sintética + adversarial reproduzível (CSV com 12 fornecedores, catálogo XLSX com 36 SKUs, 12 PDFs estruturados e 4 PDFs desestruturados com colunas trocadas sem borda, cartas em prosa e totais conflitantes).',
        },
        trade_offs: [
          {
            en: 'Chose the lean OpenAI-compatible SDK (with LLM_BASE_URL) over LangChain/litellm (ADR-01): a single structured extraction + at most 1 retry needs minimal dependencies and switches between local Ollama, Gemini, Groq, and OpenRouter via .env.',
            pt: 'Optei pelo SDK enxuto OpenAI-compatible (com LLM_BASE_URL) em vez de LangChain/litellm (ADR-01): uma extração estruturada + no máximo 1 retry dispensa frameworks pesados e alterna entre Ollama local, Gemini, Groq e OpenRouter via .env.',
          },
          {
            en: 'Enforced evidence-based routing with zero self-reported LLM confidence (ADR-03): auto-approval requires passing 100% of deterministic checks rather than trusting a poorly calibrated confidence float.',
            pt: 'Adotei roteamento baseado em evidência com zero confiança autorreportada pelo LLM (ADR-03): auto-aprovação exige 100% das checagens determinísticas aprovadas em vez de confiar em score mal calibrado do modelo.',
          },
          {
            en: 'Built closed ERP batches (erp_batches) in SQLite with Jinja2/HTMX (ADR-04) to prevent double-exporting invoices while delivering a Light/Dark operational UI with zero frontend build toolchain.',
            pt: 'Modelei lotes ERP fechados (erp_batches) em SQLite com Jinja2/HTMX (ADR-04) para impedir reexportação duplicada de notas, entregando UI operacional Light/Dark sem toolchain de build frontend.',
          },
        ],
        limitacoes: [
          {
            en: 'v1.0 ingests text-based PDFs via pdfplumber; OCR / multimodal vision fallback for scanned image-only PDFs and a stdio MCP JSON-RPC 2.0 server are tracked in the v1.1 backlog.',
            pt: 'A v1.0 processa PDFs textuais via pdfplumber; fallback de OCR/visão multimodal para PDFs escaneados como imagem e servidor MCP JSON-RPC 2.0 (stdio) estão mapeados no backlog da v1.1.',
          },
          {
            en: 'SQLite is ideal for zero-infra local runs and single-node deployments; high-concurrency multi-worker production loads would migrate the audit store to Postgres.',
            pt: 'SQLite é ideal para execução local sem infraestrutura e deploy single-node; cargas concorrentes multi-worker em produção migrariam o audit store para Postgres.',
          },
        ],
      },
      midia: {
        titulo: {
          en: 'End-to-End Walkthrough — Multi-PDF Upload → Split-Screen HITL Review → Closed ERP Batch Dispatch & Audit History',
          pt: 'Fluxo Completo — Upload Multi-PDF → Revisão HITL Split-Screen → Despacho de Lotes ERP & Histórico de Auditoria',
        },
        instrucao: {
          en: 'Live workflow recording from jpdatahive/agentic-doc-triage (Light & Dark Mode).',
          pt: 'Gravação real do fluxo completo de jpdatahive/agentic-doc-triage (Light & Dark Mode).',
        },
        asset_path: '/assets/projects/agentic-doc-triage-demo-en-light.gif',
        asset_path_dark: '/assets/projects/agentic-doc-triage-demo-en-dark.gif',
        asset_path_pt: '/assets/projects/agentic-doc-triage-demo-pt-light.gif',
        asset_path_pt_dark: '/assets/projects/agentic-doc-triage-demo-pt-dark.gif',
        disponivel: true,
        alt: {
          en: 'Animated walkthrough of the Agentic Document Triage & ERP Reconciliation web UI showing multi-PDF upload, HITL queue, split-screen review, ERP batch dispatch, and dark mode audit history.',
          pt: 'Demonstração animada da interface web de Triagem Agêntica de Documentos e Conciliação ERP mostrando upload multi-PDF, fila HITL, revisão split-screen, despacho de lotes ERP e histórico em modo escuro.',
        },
      },
      licoes: [
        {
          en: 'Treating human escalation as a first-class state—paired with closed ERP batches and split-screen source evidence—turns fragile prompt demos into auditable financial workflows.',
          pt: 'Tratar a escalada humana como estado de primeira classe — combinada com lotes ERP fechados e evidência lado a lado — transforma demos frágeis de prompt em fluxos financeiros auditáveis.',
        },
      ],
    },
  },
];

export const featuredProjects = projects.filter((p) => p.destaque_home);
