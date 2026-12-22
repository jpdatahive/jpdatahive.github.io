import type { ProjectItem } from './types';

/**
 * MODULAR PROJECTS REGISTRY — Production Client Cases + Open-Source Benchmarks
 *
 * - `origem: 'production'`  -> Real enterprise deliveries (NDA-safe architecture & verified operational metrics).
 * - `origem: 'benchmark'`   -> Open-source reference systems backed by executable Python code & automated tests.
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
      en: 'Beekeeper — Self-Service Operations App',
      pt: 'Beekeeper — App Operacional Self-Service',
    },
    destaque_home: true,
    ano: '2026',
    domain: { en: 'Retail Ops / Databricks', pt: 'Operações / Databricks' },
    signal: 'green',
    status: { en: 'PRODUCTION · DAILY USE', pt: 'PRODUÇÃO · USO DIÁRIO' },
    trilha: 'production',
    trilha_label: { en: 'PRODUCTION · CLIENT', pt: 'PRODUÇÃO · CLIENTE' },
    tags: ['Databricks Apps', 'FastAPI', 'Databricks SQL', 'Self-Service UI'],
    problema: {
      en: 'Web app built on Databricks Apps for 10 support analysts to run bulk store lookups, check multi-distributor contracts, export user store bases, and search the product catalog — replacing slow 1-by-1 manual queries.',
      pt: 'App web em Databricks Apps usado por 10 analistas de suporte para consultar lojas em lote, cruzar contratos entre distribuidoras, exportar bases por usuário e pesquisar o catálogo de produtos — substituindo consultas manuais feitas uma a uma.',
    },
    arquitetura: {
      en: 'I built Beekeeper as a FastAPI web app running directly on Databricks Apps over Unity Catalog SQL, organized into four self-service tools: (1) bulk CNPJ lookup that normalizes input, flags registered vs. missing stores, and exports a ready-to-upload file with store code, user, distributor, and action; (2) contract intersection across 2+ selected distributors; (3) full CNPJ export by user ID in XLSX or CSV; and (4) online product catalog search by SKU, description, or EAN.',
      pt: 'Criei o Beekeeper em FastAPI rodando direto no Databricks Apps sobre consultas SQL no Unity Catalog, reunindo quatro ferramentas em um só lugar: (1) consulta em massa de CNPJs — já normalizados, indicando quais estão ou não cadastrados e gerando o arquivo pronto para subir na plataforma (código da loja, usuário, distribuidora e ação); (2) interseção de contratos entre 2 ou mais distribuidoras; (3) exportação em XLSX/CSV de todos os CNPJs ligados a um ID de usuário; e (4) catálogo online pesquisável por SKU, descrição ou EAN.',
    },
    metrica: {
      en: '1-by-1 → thousands at once · 4 self-service modules · 10 support analysts.',
      pt: '1 a 1 → milhares de uma vez · 4 módulos self-service · 10 analistas de suporte.',
    },
    metrica_destaque: {
      en: '1 → 1000s BATCH · 4 MODULES · 10 ANALYSTS',
      pt: '1 → MILHARES EM LOTE · 4 MÓDULOS · 10 ANALISTAS',
    },
    metrica_label_1: { en: 'Batch Scale', pt: 'Escala em Lote' },
    metrica_val_1: { en: '1 → 1000s', pt: '1 → milhares' },
    metrica_label_2: { en: 'Support Team', pt: 'Equipe de Suporte' },
    metrica_val_2: { en: '10 analysts', pt: '10 analistas' },
    links: {
      codigo_nda: true,
      estudo_ou_demo: '/projetos/bees-self-service-databricks-app',
    },
    estudo: {
      contexto: {
        en: 'A team of 10 support analysts constantly needed to look up store CNPJs in a platform that only allowed one search at a time and required exact punctuation. On top of that, analysts had to copy a specific store code from each result just to add or remove users. Tasks like checking which stores had contracts across multiple distributors, exporting all stores linked to a user, or searching products by description and EAN were either manual or impossible in the platform.',
        pt: 'Um time de 10 analistas de suporte precisava consultar CNPJs de lojas o dia todo em uma plataforma que só aceitava busca 1 a 1 e exigia pontuação exata. Além disso, para adicionar ou remover usuários em uma loja, era preciso consultar o CNPJ e copiar manualmente um código específico. Outras rotinas — como cruzar contratos entre distribuidoras, exportar todos os CNPJs de um usuário ou buscar produtos por descrição e EAN — não existiam na plataforma.',
      },
      fronteira_deterministica: [
        {
          en: '100% of the app: automatic CNPJ cleanup, parameterized SQL queries over Unity Catalog, and clear separation of registered vs. missing stores.',
          pt: '100% da aplicação: limpeza automática de CNPJs, consultas SQL parametrizadas no Unity Catalog e separação clara entre lojas cadastradas e ausentes.',
        },
        {
          en: 'Exact platform upload file generation (store code, user, distributor, add/remove action) and full user-to-CNPJ exports in XLSX or CSV.',
          pt: 'Geração no layout exato do arquivo de carga (código da loja, usuário, distribuidora e ação de adicionar/remover) e exportação completa por usuário em XLSX ou CSV.',
        },
        {
          en: 'Contract intersection across 2+ selected distributors and online catalog search by SKU, description, or EAN.',
          pt: 'Interseção de contratos entre 2 ou mais distribuidoras selecionadas e busca no catálogo online por SKU, descrição ou EAN.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Nowhere in this app — and that was intentional. Store codes, contract matches, and user uploads need 100% precision, not guesses.',
          pt: 'Em nenhum ponto deste app — de propósito. Códigos de loja, contratos e arquivos de carga exigem exatidão total, não palpites.',
        },
      ],
      diagrama_ascii: `[10 Support Analysts · Beekeeper UI (4 Modules)]
   ├── 1. Bulk CNPJ Lookup (auto-normalize + registered/missing check)
   ├── 2. Multi-Distributor Contract Intersection (2+ vendors × CNPJs)
   ├── 3. User ID → Full Linked CNPJ Base Export (XLSX / CSV)
   └── 4. Online Product Catalog Search (SKU · Description · EAN)
                         │
                         ▼
   [FastAPI Backend + Parameterized Databricks SQL / Unity Catalog]
                         │
                         ▼
   [Ready-to-Upload File (Store Code, User, Distributor, Action)]`,
      diagrama_svg: {
        light: '/assets/projects/bees-databricks-app-architecture-light.svg',
        dark: '/assets/projects/bees-databricks-app-architecture-dark.svg',
        ptLight: '/assets/projects/bees-databricks-app-architecture-pt-light.svg',
        ptDark: '/assets/projects/bees-databricks-app-architecture-pt-dark.svg',
        alt: {
          en: 'NDA-safe architecture diagram of Beekeeper: 4-module Databricks App for bulk CNPJ lookups, multi-distributor contract intersection, user-to-CNPJ exports, and product catalog search.',
          pt: 'Diagrama de arquitetura sanitizado sob NDA do Beekeeper: Databricks App em 4 módulos para consultas em lote de CNPJ, interseção de contratos, exportação por usuário e catálogo de produtos.',
        },
        caption: {
          en: 'Beekeeper Architecture (NDA-Safe) — 4 Self-Service Modules → FastAPI + Databricks SQL → Platform Upload & XLSX/CSV',
          pt: 'Arquitetura do Beekeeper (NDA-Safe) — 4 Módulos Self-Service → FastAPI + Databricks SQL → Arquivo de Carga & XLSX/CSV',
        },
      },
      resultados: [
        { valor: { en: '1 → 1000s', pt: '1 → milhares' }, rotulo: { en: 'CNPJs per Run', pt: 'CNPJs por Execução' } },
        { valor: '4', rotulo: { en: 'Self-Service Modules', pt: 'Módulos Self-Service' } },
        { valor: '10', rotulo: { en: 'Support Analysts', pt: 'Analistas de Suporte' } },
        { valor: { en: 'LIVE', pt: 'NO AR' }, rotulo: { en: 'Daily Production Use', pt: 'Uso Diário em Produção' } },
      ],
      metodologia_eval: {
        amostra: {
          en: 'Daily production usage by a team of 10 support analysts running bulk CNPJ lookups, contract intersections, user exports, and catalog searches.',
          pt: 'Uso diário em produção por uma equipe de 10 analistas de suporte executando consultas em massa, cruzamento de contratos, exportações por usuário e buscas no catálogo.',
        },
        dataset: {
          en: 'Live Unity Catalog tables (schemas anonymized under client NDA).',
          pt: 'Tabelas reais no Unity Catalog (schemas sanitizados sob NDA do cliente).',
        },
        trade_offs: [
          {
            en: 'Hosted directly on Databricks Apps instead of external cloud servers — keeping data inside the client environment and avoiding extra security overhead.',
            pt: 'Hospedado direto no Databricks Apps em vez de infraestrutura externa — mantendo os dados no ambiente do cliente e evitando barreiras extras de segurança.',
          },
          {
            en: 'Exported ready-to-upload files instead of writing directly via API so analysts can review every batch before uploading.',
            pt: 'Optei por exportar arquivos prontos para carga em vez de escrever direto via API para o time revisar cada lote antes de subir.',
          },
        ],
        limitacoes: [
          {
            en: 'SQL Warehouse warm-up adds a few seconds to the first query of the day, and export columns must stay aligned whenever the platform updates its upload template.',
            pt: 'O aquecimento do SQL Warehouse adiciona alguns segundos na primeira consulta do dia, e as colunas exportadas precisam acompanhar qualquer mudança no template da plataforma.',
          },
        ],
      },
      licoes: [
        {
          en: 'Sitting next to the support team turned a simple bulk-lookup script into a 4-module daily tool. The best features came straight from watching what people had to copy and paste every day.',
          pt: 'Acompanhar a rotina do suporte transformou uma consulta simples em uma ferramenta diária com 4 módulos. As melhores funcionalidades vieram de observar o que o time copiava e colava todos os dias.',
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
      en: 'Field Photo OCR Audit (~R$ 200k Recovered)',
      pt: 'Auditoria de Fotos em Campo com OCR (~R$ 200 mil)',
    },
    destaque_home: true,
    ano: '2024',
    domain: { en: 'Electrical Utility / CV + OCR', pt: 'Setor Elétrico / CV + OCR' },
    signal: 'green',
    status: { en: 'PRODUCTION · FINANCE AUDITED', pt: 'PRODUÇÃO · AUDITADO' },
    trilha: 'production',
    trilha_label: { en: 'PRODUCTION · CLIENT', pt: 'PRODUÇÃO · CLIENTE' },
    tags: ['Python', 'OpenCV', 'PyTesseract', 'Excel'],
    problema: {
      en: 'Automated audit of 2,000+ pruned-tree photos with measurement watermarks using Python, OpenCV, and PyTesseract — exporting readings to Excel to recalculate billing and recover ~R$ 200k.',
      pt: 'Script em Python, OpenCV e PyTesseract para auditar 2.000+ fotos de árvores podadas com marca d’água de medição — extraindo os dados para Excel para recalcular o faturamento e recuperar ~R$ 200 mil.',
    },
    arquitetura: {
      en: 'I wrote a Python script that iterated through every photo, normalized each image with OpenCV (negative inversion, black-and-white conversion, contrast adjustments) to make the stamp readable, and extracted the raw text with PyTesseract straight into an Excel sheet. After review and billing recalculation, the photos were uploaded to a repository linked directly to each tree and its corrected value.',
      pt: 'Escrevi um script em Python que percorria todas as fotos, aplicava normalização com OpenCV (negativo, P&B e ajuste de contraste) para destacar a marca d’água e extraía o texto bruto com PyTesseract direto para o Excel. Depois da conferência e do cálculo correto, as fotos-evidência subiram para um repositório com a planilha apontando para cada árvore e seu valor corrigido.',
    },
    metrica: {
      en: '~R$ 200k recovered (audited) · 2,000+ photos processed · Led to Innovation transfer.',
      pt: '~R$ 200 mil recuperados (auditado) · 2.000+ fotos processadas · Motivou transição para Inovação.',
    },
    metrica_destaque: {
      en: '~R$ 200k RECOVERED · 2,000+ PHOTOS',
      pt: '~R$ 200 MIL RECUPERADOS · 2.000+ FOTOS',
    },
    metrica_label_1: { en: 'Billing Recovered', pt: 'Valor Recuperado' },
    metrica_val_1: { en: '~R$ 200k', pt: '~R$ 200 mil' },
    metrica_label_2: { en: 'Photos Audited', pt: 'Fotos Auditadas' },
    metrica_val_2: { en: '2,000+', pt: '2.000+' },
    links: {
      codigo_nda: true,
      estudo_ou_demo: '/projetos/sirtec-ocr-field-audit',
    },
    estudo: {
      contexto: {
        en: 'While working in Planning & Control (PCP) — outside IT — I gathered over 2,000 photos of pruned trees from field leads. Each photo had a watermark showing the measurement recorded by the crew. Reviewing all 2,000+ photos by hand to audit a full year of billing was impossible, leaving recurring billing discrepancies unchecked.',
        pt: 'Ainda trabalhando em Planejamento e Controle (PCP), fora de TI, reuni com os responsáveis mais de 2.000 fotos de árvores já podadas. Cada foto trazia uma marca d’água com a medição registrada pelo operário em campo. Conferir mais de 2.000 imagens manualmente para revisar um ano de faturamento era inviável, deixando divergências passarem sem comprovação.',
      },
      fronteira_deterministica: [
        {
          en: 'Spreadsheet reconciliation for the corrected billing math after human review.',
          pt: 'Cálculo corrigido feito na planilha Excel após conferência das leituras extraídas.',
        },
        {
          en: 'Traceable evidence repository linking every audited row directly to its original tree photo and corrected value.',
          pt: 'Repositório organizado ligando cada linha da planilha diretamente à foto original da árvore e ao valor corrigido.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Local OpenCV preprocessing (negative, B&W, contrast) and PyTesseract OCR running at zero API cost to read measurements from noisy outdoor photos.',
          pt: 'Pré-processamento local com OpenCV (negativo, P&B, contraste) e leitura com PyTesseract sem custo de API para extrair medições de fotos tiradas em campo.',
        },
      ],
      diagrama_ascii: `[2,000+ Pruned-Tree Photos (Operator Measurement Watermark)]
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│ OpenCV Normalization (Negative, B&W, Contrast)          │
└─────────────────────────┬───────────────────────────────┘
                          ▼
┌─────────────────────────────────────────────────────────┐
│ PyTesseract OCR → Raw Text Extracted Directly to Excel  │
└─────────────────────────┬───────────────────────────────┘
                          ▼
┌─────────────────────────────────────────────────────────┐
│ Review & Corrected Billing Calculation in Excel         │
└─────────────────────────┬───────────────────────────────┘
                          ▼
  [Evidence Repository + Indexed Sheet (~R$ 200k Audited)]`,
      diagrama_svg: {
        light: '/assets/projects/sirtec-ocr-audit-architecture-light.svg',
        dark: '/assets/projects/sirtec-ocr-audit-architecture-dark.svg',
        ptLight: '/assets/projects/sirtec-ocr-audit-architecture-pt-light.svg',
        ptDark: '/assets/projects/sirtec-ocr-audit-architecture-pt-dark.svg',
        alt: {
          en: 'NDA-safe architecture diagram of the Sirtec Field Photo OCR Audit pipeline normalizing 2,000+ pruned-tree photos and extracting watermark measurements to Excel and an indexed evidence repository.',
          pt: 'Diagrama de arquitetura sanitizado sob NDA da auditoria OCR na Sirtec normalizando mais de 2.000 fotos de árvores podadas e extraindo medições para Excel e repositório de evidências.',
        },
        caption: {
          en: 'Architecture (NDA-Safe) — 2,000+ Pruned-Tree Photos → OpenCV (Negative/B&W) → PyTesseract to Excel → Evidence Repo (~R$ 200k)',
          pt: 'Arquitetura (NDA-Safe) — 2.000+ Fotos de Poda → OpenCV (Negativo/P&B) → PyTesseract para Excel → Repositório de Evidências (~R$ 200 mil)',
        },
      },
      resultados: [
        { valor: { en: '~R$ 200k', pt: '~R$ 200 mil' }, rotulo: { en: 'Billing Recovered', pt: 'Valor Recuperado' } },
        { valor: { en: '2,000+', pt: '2.000+' }, rotulo: { en: 'Field Photos Processed', pt: 'Fotos Processadas' } },
        { valor: { en: '4x / 16m', pt: '4 em 16m' }, rotulo: { en: 'Promotions Triggered', pt: 'Promoções' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '2,000+ pruned-tree photos collected with field leads covering 12 months of services.',
          pt: 'Mais de 2.000 fotos de árvores podadas coletadas junto aos responsáveis cobrindo 12 meses de serviço.',
        },
        dataset: {
          en: 'Real field photo archive linked to an evidence repository and verified by finance.',
          pt: 'Acervo real de fotos de campo vinculado a repositório de evidências e validado pelo financeiro.',
        },
        trade_offs: [
          {
            en: 'Used local OpenCV + PyTesseract instead of paid cloud APIs — zero cost across 2,000+ photos running on a local machine.',
            pt: 'Usei OpenCV + PyTesseract localmente em vez de APIs pagas — custo zero para processar mais de 2.000 fotos.',
          },
          {
            en: 'Exported raw text straight into Excel so every correction was reviewed and backed by its original photo.',
            pt: 'Exportei o texto bruto direto para o Excel para que cada correção fosse conferida e comprovada pela foto original.',
          },
        ],
        limitacoes: [
          {
            en: 'Photos with heavy glare, rain, or low contrast still needed quick manual checking inside the spreadsheet.',
            pt: 'Fotos com muito reflexo, chuva ou pouco contraste ainda precisavam de conferência manual rápida na planilha.',
          },
        ],
      },
      licoes: [
        {
          en: 'High-impact engineering work often starts outside IT — spotting an operational gap, building a pragmatic local script, and backing every number with clear evidence.',
          pt: 'Projetos de alto impacto muitas vezes nascem fora de TI: enxergar um problema real na operação, criar um script simples e sustentar cada número com evidência clara.',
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
      en: 'Corporate Portal Automations & BI Dashboards',
      pt: 'Automações de Portais Corporativos & Dashboards BI',
    },
    destaque_home: false,
    ano: '2025',
    domain: { en: 'Energy Utility / RPA + BI', pt: 'Energia / Automação + BI' },
    signal: 'green',
    status: { en: 'PRODUCTION · ~40H/MO SAVED', pt: 'PRODUÇÃO · ~40H/MÊS SALVAS' },
    trilha: 'production',
    trilha_label: { en: 'PRODUCTION · CLIENT', pt: 'PRODUÇÃO · CLIENTE' },
    tags: ['Python', 'Playwright', 'Power BI', 'Excel'],
    problema: {
      en: '3+ daily headless Playwright automations reading structured spreadsheets to update statuses and upload evidence in corporate portals — saving ~40h/month across the team, alongside Power BI dashboards.',
      pt: '3+ automações diárias em Python + Playwright em segundo plano (headless) lendo planilhas estruturadas para atualizar status e anexar evidências em portais corporativos — economizando ~40h/mês para a equipe, junto a painéis em Power BI.',
    },
    arquitetura: {
      en: 'I built 3+ headless Python and Playwright automations used in daily operations. Each flow reads a structured spreadsheet, validates the required fields, executes the portal updates row by row, and logs the result of every item — paired with Power BI dashboards for management tracking.',
      pt: 'Desenvolvi 3+ automações em Python com Playwright em segundo plano para o dia a dia dos analistas. Cada fluxo lê a planilha estruturada, valida os dados de entrada, executa as alterações de status e uploads de evidência linha a linha e registra o resultado de cada item — em paralelo a painéis em Power BI.',
    },
    metrica: {
      en: '3+ daily automations · ~40h/month saved across the team + Power BI dashboards.',
      pt: '3+ automações diárias · ~40h/mês economizadas para a equipe + painéis em Power BI.',
    },
    metrica_destaque: {
      en: '3+ AUTOMATIONS · ~40H/MO TEAM SAVINGS',
      pt: '3+ AUTOMAÇÕES · ~40H/MÊS P/ EQUIPE',
    },
    metrica_label_1: { en: 'Team Savings', pt: 'Ganho da Equipe' },
    metrica_val_1: { en: '~40h / mo', pt: '~40h / mês' },
    metrica_label_2: { en: 'Daily Flows', pt: 'Fluxos Diários' },
    metrica_val_2: { en: '3+ flows', pt: '3+ fluxos' },
    links: {
      codigo_nda: true,
      estudo_ou_demo: '/projetos/enel-portal-automation-suite',
    },
    estudo: {
      contexto: {
        en: 'Analysts across different daily routines spent roughly 40 hours per month (~2h/day across the team) updating corporate web portals by hand — taking rows from structured spreadsheets to change statuses, attach evidence files, and fill out repetitive forms.',
        pt: 'Analistas de diferentes rotinas somavam cerca de 40 horas por mês (~2h/dia na equipe) atualizando portais corporativos manualmente — pegando dados de planilhas estruturadas para alterar status, anexar evidências e preencher telas repetitivas registro por registro.',
      },
      fronteira_deterministica: [
        {
          en: '100% deterministic: input spreadsheet checks before running so missing IDs or files are caught early.',
          pt: '100% determinístico: checagem da planilha antes de rodar para barrar IDs ou arquivos faltantes antes de abrir o portal.',
        },
        {
          en: 'Explicit Playwright waits, retries, and per-row logs so no record is silently skipped.',
          pt: 'Esperas e tentativas controladas no Playwright e log por linha executada para nada falhar em silêncio.',
        },
      ],
      fronteira_ia: [
        {
          en: 'None. When the input is already a structured spreadsheet and the target is a web portal, clean browser automation is faster, cheaper, and completely predictable.',
          pt: 'Em nenhum lugar. Quando a entrada já é uma planilha estruturada e o destino é um portal, automação de navegador limpa é mais rápida, barata e previsível.',
        },
      ],
      diagrama_ascii: `[Structured Input Spreadsheet + Evidence Files]
                      │ Input Validation
                      ▼
┌─────────────────────────────────────────────┐
│ 3+ Headless Python + Playwright Automations │
│ (Status Updates · Evidence Uploads · Forms) │
└──────────┬───────────────────────┬──────────┘
           │ Per-Row Result        │ Error / Retry
           ▼                       ▼
   [Updated Corporate Portals]  [Per-Row Audit Log]
           │
           ▼
   [Power BI Management Dashboards (~40h/mo)]`,
      diagrama_svg: {
        light: '/assets/projects/enel-portal-automation-architecture-light.svg',
        dark: '/assets/projects/enel-portal-automation-architecture-dark.svg',
        ptLight: '/assets/projects/enel-portal-automation-architecture-pt-light.svg',
        ptDark: '/assets/projects/enel-portal-automation-architecture-pt-dark.svg',
        alt: {
          en: 'NDA-safe architecture diagram of 3+ headless Python and Playwright automations executing status updates and evidence uploads from structured spreadsheets.',
          pt: 'Diagrama de arquitetura sanitizado sob NDA das 3+ automações em Python e Playwright headless executando alterações de status e uploads de evidências a partir de planilhas.',
        },
        caption: {
          en: 'Architecture (NDA-Safe) — Structured Spreadsheet → 3+ Headless Playwright Flows → Portal Updates, Per-Row Logs & Power BI',
          pt: 'Arquitetura (NDA-Safe) — Planilha Estruturada → 3+ Fluxos Playwright Headless → Atualização em Portais, Logs & Power BI',
        },
      },
      resultados: [
        { valor: '3+', rotulo: { en: 'Daily Automations', pt: 'Automações Diárias' } },
        { valor: { en: '~40h/mo', pt: '~40h/mês' }, rotulo: { en: 'Team Hours Saved', pt: 'Horas Salvas (Equipe)' } },
        { valor: '0 LLMs', rotulo: { en: '100% Deterministic', pt: '100% Determinístico' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '3+ daily spreadsheet-to-portal automations saving ~40h/month across the team compared to manual work.',
          pt: '3+ automações diárias de planilha para portal economizando ~40h/mês para a equipe em comparação ao trabalho manual.',
        },
        dataset: {
          en: 'Production spreadsheets executed daily with per-row success/error logs.',
          pt: 'Planilhas operacionais reais executadas diariamente com log de sucesso/erro por linha.',
        },
        trade_offs: [
          {
            en: 'Chose headless Playwright over Selenium/pyautogui for reliable waits, clean file uploads, and stable selectors across 3+ portals.',
            pt: 'Escolhi Playwright headless em vez de Selenium/pyautogui pela estabilidade nas esperas, upload de arquivos e seletores nos 3+ portais.',
          },
        ],
        limitacoes: [
          {
            en: 'Portal layout changes occasionally require updating selectors; per-row logs show immediately which items need re-running.',
            pt: 'Mudanças de tela nos portais exigem ajustes pontuais de seletores; os logs por linha mostram na hora quais registros precisam reprocessar.',
          },
        ],
      },
      licoes: [
        {
          en: 'Knowing when not to use AI is just as important as knowing when to use it. Reliable scripts and clear logs delivered immediate daily time savings.',
          pt: 'Saber quando não usar IA é tão importante quanto saber quando usar. Scripts confiáveis e logs claros entregaram ganho imediato no dia a dia.',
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
      en: 'Agentic Document Triage & ERP Reconciliation',
      pt: 'Triagem de Documentos com IA & Conciliação ERP',
    },
    destaque_home: true,
    ano: '2026',
    domain: { en: 'ERP / Operations', pt: 'ERP / Operações' },
    signal: 'green',
    status: { en: 'OPEN-SOURCE · CI PASS', pt: 'OPEN-SOURCE · CI OK' },
    trilha: 'applied-ai',
    trilha_label: { en: 'APPLIED AI', pt: 'IA APLICADA' },
    tags: ['FastAPI + HTMX', 'Pydantic v2', 'SQLite HITL', 'Docker'],
    problema: {
      en: 'Open-source pipeline that uses an LLM only to read messy supplier PDFs, while deterministic Python code validates CNPJs, checks totals and contract limits, routes exceptions to human review, and exports closed ERP batches.',
      pt: 'Pipeline open-source que usa LLM apenas para ler PDFs variados de fornecedores, enquanto código Python determinístico valida CNPJs, confere totais e limites contratuais, envia exceções para revisão humana e exporta lotes fechados para o ERP.',
    },
    arquitetura: {
      en: 'Built with Python, FastAPI, HTMX, and SQLite. The LLM extracts raw fields from PDFs; deterministic code then normalizes values, converts boxes to units, validates CNPJs, checks vendor/SKU sheets, and blocks duplicates. Clean documents auto-approve; anything suspicious goes to a split-screen human review queue before generating an immutable ERP batch (CSV/XLSX).',
      pt: 'Construído em Python, FastAPI, HTMX e SQLite. O LLM extrai os dados brutos do PDF; em seguida, o código determinístico normaliza campos, converte caixas em unidades, valida CNPJs, cruza com planilhas de fornecedores/SKUs e bloqueia duplicidades. Documentos corretos são aprovados; qualquer divergência cai em uma tela de revisão humana lado a lado antes de gerar lotes ERP imutáveis (CSV/XLSX).',
    },
    metrica: {
      en: 'CI Test Suite (16 golden cases, 72 pytest tests): 100% routing accuracy · 0% false auto-approvals.',
      pt: 'Testes automáticos no CI (16 casos de referência, 72 testes pytest): 100% de acerto no roteamento · 0% de aprovação automática indevida.',
    },
    metrica_destaque: {
      en: '0.0% FALSE APPROVE · 16/16 CI TESTS',
      pt: '0,0% APROVAÇÃO INDEVIDA · 16/16 TESTES CI',
    },
    metrica_label_1: { en: 'False Auto-Approve', pt: 'Aprovação Indevida' },
    metrica_val_1: '0.0%',
    metrica_label_2: { en: 'CI Tests (N=16)', pt: 'Testes CI (N=16)' },
    metrica_val_2: { en: '100.0%', pt: '100,0%' },
    links: {
      github: 'https://github.com/jpdatahive/agentic-doc-triage',
      estudo_ou_demo: '/projetos/agentic-doc-triage',
      demo_externa: '',
    },
    estudo: {
      contexto: {
        en: 'Back-office teams receive supplier PDFs (invoices, purchase orders, service orders) in completely different layouts and packaging units (boxes vs. units). Checking them one by one is slow, while letting an LLM approve them directly risks silent math errors, duplicate invoices, and broken ERP imports.',
        pt: 'Times administrativos recebem PDFs de fornecedores (notas fiscais, pedidos, ordens de serviço) com layouts e unidades diferentes (caixas vs. unidades). Conferir um a um é lento, mas deixar um LLM aprovar direto gera risco de erros silenciosos de conta, notas duplicadas e falhas na carga do ERP.',
      },
      fronteira_deterministica: [
        {
          en: 'Normalization, box-to-unit conversion, CNPJ check digits, and cross-checks against vendor (12) and SKU (36) reference sheets.',
          pt: 'Normalização, conversão de caixas em unidades, validação de CNPJ e cruzamento com cadastros de fornecedores (12) e SKUs (36).',
        },
        {
          en: 'Line-item math checks, contract ceiling limits, and SHA-256 duplicate blocking — never trusting self-reported LLM confidence.',
          pt: 'Conferência matemática por item, limites contratuais e bloqueio de duplicidade por SHA-256 — sem confiar em nota de confiança dada pelo próprio LLM.',
        },
        {
          en: 'Closed ERP batches in SQLite to prevent double exports, plus an automated CI test suite (16 golden cases, 72 tests) blocking any false auto-approval.',
          pt: 'Lotes ERP fechados em SQLite para impedir reexportação duplicada, somados a testes automáticos no CI (16 casos de referência, 72 testes) barrando qualquer aprovação automática indevida.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Only where layouts vary: extracting fields from unstructured PDFs via any OpenAI-compatible model (Ollama, Gemini, Groq, OpenRouter).',
          pt: 'Apenas onde o layout varia: extrair campos de PDFs desestruturados usando qualquer modelo compatível com OpenAI (Ollama, Gemini, Groq, OpenRouter).',
        },
        {
          en: 'At most one targeted retry when a validation check fails — never guessing or inventing missing totals.',
          pt: 'No máximo uma nova tentativa guiada quando alguma validação falha — sem chutar ou inventar valores.',
        },
      ],
      diagrama_ascii: `[Supplier PDFs + Vendor/SKU Sheets]
                         │
                         ▼
┌───────────────────────────────────────────────────┐
│ 1. Read PDF (pdfplumber + SHA-256) + LLM Extract  │ (Flexible AI Layer)
└────────────────────────┬──────────────────────────┘
                         ▼
┌───────────────────────────────────────────────────┐
│ 2. Normalize (Dates, CNPJ, Box↔Unit Math)         │ (Fixed Python Rules)
│ 3. Validate (CNPJ, Totals, Contract Limits)       │
└──────┬─────────────────┬──────────────────┬───────┘
       │ Retry (max 1)   │ All Checks Pass  │ Discrepancy Found
       ▼                 │                  ▼
[Re-read PDF] ──────► (2)│        [Human Review UI] (Split-Screen HTMX)
                         ▼                  ▼
                  [AUTO_APPROVED / HUMAN_APPROVED]     (Invalid / Dup ──► REJECTED)
                         │
                         ▼
         [Closed ERP Batch · Immutable CSV/XLSX + Audit Log]`,
      diagrama_svg: {
        light: '/assets/projects/agentic-doc-triage-architecture-light.svg',
        dark: '/assets/projects/agentic-doc-triage-architecture-dark.svg',
        ptLight: '/assets/projects/agentic-doc-triage-architecture-pt-light.svg',
        ptDark: '/assets/projects/agentic-doc-triage-architecture-pt-dark.svg',
        alt: {
          en: 'Architecture diagram of Agentic Document Triage showing LLM extraction, deterministic validation, human review, and closed ERP batch exports.',
          pt: 'Diagrama de arquitetura do Agentic Document Triage mostrando extração via LLM, validação determinística, revisão humana e lotes fechados para ERP.',
        },
        caption: {
          en: 'Architecture Flow — PDF Upload → LLM Extraction → Fixed Validation Rules → Human Review / Closed ERP Batches',
          pt: 'Fluxo de Arquitetura — Upload PDF → Extração LLM → Validação por Regras Fixas → Revisão Humana / Lotes ERP Fechados',
        },
      },
      resultados: [
        { valor: { en: '0.0%', pt: '0,0%' }, rotulo: { en: 'False Auto-Approve', pt: 'Aprovação Indevida' } },
        { valor: '16 / 16', rotulo: { en: 'Reference Cases Passed', pt: 'Casos de Referência OK' } },
        { valor: '72', rotulo: { en: 'Pytest Automated Tests', pt: 'Testes Pytest' } },
        { valor: 'max=1', rotulo: { en: 'Retry Limit', pt: 'Limite de Retentativa' } },
      ],
      metodologia_eval: {
        amostra: {
          en: 'CI runs 72 pytest tests and 16 golden cases on every push (12 structured PDFs, 2 messy PDFs via recorded cassettes, 1 retry recovery case, and 1 math-hallucination trap), plus an optional live LLM suite.',
          pt: 'O CI roda 72 testes pytest e 16 casos de referência a cada push (12 PDFs estruturados, 2 PDFs desestruturados via cassetes gravados, 1 caso de recuperação em retry e 1 armadilha de erro de conta), além de uma suíte opcional com LLMs ao vivo.',
        },
        dataset: {
          en: 'Reproducible test suite with 12 vendors, 36 SKUs, 12 structured PDFs, and 4 messy unstructured PDFs.',
          pt: 'Suíte reproduzível com 12 fornecedores, 36 SKUs, 12 PDFs estruturados e 4 PDFs desestruturados.',
        },
        trade_offs: [
          {
            en: 'Used the lean OpenAI-compatible SDK instead of heavy frameworks so it switches easily between Ollama, Gemini, Groq, and OpenRouter via .env.',
            pt: 'Usei o SDK enxuto compatível com OpenAI em vez de frameworks pesados para trocar facilmente entre Ollama, Gemini, Groq e OpenRouter via .env.',
          },
          {
            en: 'Auto-approval requires passing 100% of deterministic checks rather than trusting a confidence score from the LLM.',
            pt: 'A auto-aprovação exige 100% das checagens determinísticas aprovadas em vez de confiar em score de confiança do próprio LLM.',
          },
          {
            en: 'Used SQLite + Jinja2/HTMX for a clean Light/Dark review UI with zero frontend build step.',
            pt: 'Usei SQLite + Jinja2/HTMX para entregar uma interface Light/Dark limpa sem etapa de build frontend.',
          },
        ],
        limitacoes: [
          {
            en: 'v1.0 reads text-based PDFs via pdfplumber; OCR/vision fallback for scanned image PDFs is planned for v1.1.',
            pt: 'A v1.0 lê PDFs com texto via pdfplumber; fallback de OCR/visão para PDFs escaneados como imagem está planejado para a v1.1.',
          },
          {
            en: 'SQLite is great for local runs and single-node setups; high-concurrency production loads would switch to Postgres.',
            pt: 'SQLite é ótimo para rodar localmente e em nó único; alta concorrência em produção migraria para Postgres.',
          },
        ],
      },
      midia: {
        titulo: {
          en: 'Full Walkthrough — Multi-PDF Upload → Split-Screen Human Review → Closed ERP Batch Export',
          pt: 'Fluxo Completo — Upload Multi-PDF → Revisão Humana Lado a Lado → Exportação de Lotes ERP',
        },
        instrucao: {
          en: 'Live recording from jpdatahive/agentic-doc-triage (Light & Dark Mode).',
          pt: 'Gravação real de jpdatahive/agentic-doc-triage (Light & Dark Mode).',
        },
        asset_path: '/assets/projects/agentic-doc-triage-demo-en-light.gif',
        asset_path_dark: '/assets/projects/agentic-doc-triage-demo-en-dark.gif',
        asset_path_pt: '/assets/projects/agentic-doc-triage-demo-pt-light.gif',
        asset_path_pt_dark: '/assets/projects/agentic-doc-triage-demo-pt-dark.gif',
        disponivel: true,
        alt: {
          en: 'Animated walkthrough of Agentic Document Triage showing multi-PDF upload, human review queue, split-screen review, and ERP batch export.',
          pt: 'Demonstração animada do Agentic Document Triage mostrando upload multi-PDF, fila de revisão humana, revisão lado a lado e exportação de lotes ERP.',
        },
      },
      licoes: [
        {
          en: 'Treating human review as a normal step — not a failure — is what turns a fragile AI demo into a workflow finance teams can actually trust.',
          pt: 'Tratar a revisão humana como etapa normal do processo — e não como falha — é o que transforma uma demo frágil de IA em um fluxo confiável para o financeiro.',
        },
      ],
    },
  },
];

export const featuredProjects = projects.filter((p) => p.destaque_home);
