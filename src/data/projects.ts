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
      en: 'Self-Service Databricks Ops App (Batch CNPJ, Contracts & Catalog)',
      pt: 'Databricks App Self-Service (CNPJ em Lote, Contratos & Catálogo)',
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
      en: 'Replaced 1-by-1 formatted CNPJ lookups (~30s each) and manual store-code copying for ~10 support analysts with a 4-module self-service Databricks App (batch lookup + platform upload export, multi-vendor contract intersection, user-to-CNPJ export, and SKU/EAN/description catalog search).',
      pt: 'Substituiu consultas manuais 1 a 1 de CNPJ com pontuação obrigatória (~30s cada) e cópia manual de código da loja para ~10 analistas por um Databricks App self-service em 4 módulos (consulta em lote com arquivo pronto de carga, interseção de contratos, exportação por ID de usuário e catálogo por SKU/EAN/descrição).',
    },
    arquitetura: {
      en: 'FastAPI web app hosted on Databricks Apps querying Unity Catalog via parameterized Databricks SQL, normalizing raw CNPJs automatically, separating registered vs. unregistered stores, and exporting platform-ready XLSX/CSV files across 4 operational workflows.',
      pt: 'Aplicação web FastAPI hospedada em Databricks Apps consultando Unity Catalog via Databricks SQL parametrizado, normalizando CNPJs automaticamente, separando cadastrados vs. não cadastrados e exportando arquivos XLSX/CSV prontos para carga nos 4 fluxos operacionais.',
    },
    metrica: {
      en: '1-by-1 (~30s) → thousands in batch · 4 self-service modules · 10/10 support analysts active daily.',
      pt: '1 a 1 (~30s) → milhares em lote · 4 módulos self-service · 10/10 analistas ativos diariamente.',
    },
    metrica_destaque: {
      en: '1 → 1000s BATCH · 4 MODULES · 10/10 OPS DAILY',
      pt: '1 → MILHARES EM LOTE · 4 MÓDULOS · 10/10 OPS/DIA',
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
        en: 'Around 10 support analysts on AB InBev’s BEES operation constantly needed to look up store CNPJs in an operational platform that neither supported bulk queries nor normalized punctuation (-, /, .). Beyond slow 1-by-1 lookups (~30s each), analysts had to copy a specific store code to add/remove users or update store profiles—and had no native way to intersect multi-vendor contracts, export all CNPJs linked to a user ID, or search products by description and EAN.',
        pt: 'Cerca de 10 analistas de suporte na operação BEES (AB InBev) precisavam consultar CNPJs de lojas constantemente em uma plataforma que não permitia consultas em massa nem normalizava pontuação (-, /, .). Além da consulta lenta 1 a 1 (~30s), era preciso copiar um código específico da loja para adicionar/remover usuários ou ajustar perfis — e não havia forma nativa de cruzar contratos entre distribuidoras, exportar a base de CNPJs de um usuário ou buscar produtos por descrição e EAN.',
      },
      fronteira_deterministica: [
        {
          en: 'Automatic CNPJ normalization (stripping/standardizing punctuation) and parameterized Databricks SQL templates over Unity Catalog, flagging registered vs. unregistered CNPJs explicitly.',
          pt: 'Normalização automática de CNPJ (removendo/padronizando pontuação) e templates parametrizados de Databricks SQL sobre Unity Catalog, sinalizando explicitamente CNPJs cadastrados vs. não cadastrados.',
        },
        {
          en: 'Direct generation of platform-ready upload files (store code, user, linked distributor, add/remove user action) and XLSX/CSV exports of a user ID’s entire CNPJ base.',
          pt: 'Geração direta de arquivos prontos para subir na plataforma (código da loja, usuário, distribuidora atrelada, ação de adicionar/remover usuário) e exportação em XLSX/CSV de toda a base de CNPJs de um ID de usuário.',
        },
        {
          en: 'Deterministic multi-vendor contract intersection (2+ selected distributors × CNPJ list) and indexed catalog search across SKU, product description, and EAN.',
          pt: 'Interseção determinística de contratos entre 2+ vendors (distribuidoras) selecionados para uma lista de CNPJs, além de busca no catálogo online por SKU, descrição e EAN.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Intentionally kept 100% deterministic inside the Databricks App — exact store codes, contract intersections, and platform upload schemas require zero ambiguity (while separate daily AI agent workflows handle unstructured PDFs and images).',
          pt: 'Intencionalmente mantido 100% determinístico dentro do Databricks App — códigos de loja, interseções de contrato e layouts de carga exigem precisão exata (enquanto fluxos agênticos separados tratam PDFs e imagens desestruturados no dia a dia).',
        },
      ],
      diagrama_ascii: `[~10 Support Analysts · Databricks App UI (4 Modules)]
   ├── 1. Batch CNPJ Lookup (auto-normalize + registered/unregistered check)
   ├── 2. Multi-Vendor Contract Intersection (2+ distributors × CNPJs)
   ├── 3. User ID → Full Linked CNPJ Base Export (XLSX / CSV)
   └── 4. Online Product Catalog Search (SKU · Description · EAN)
                         │
                         ▼
   [FastAPI Backend + Parameterized Databricks SQL / Unity Catalog]
                         │
                         ▼
   [Platform-Ready Upload File (Store Code, User, Distributor, Action)]`,
      diagrama_svg: {
        light: '/assets/projects/bees-databricks-app-architecture-light.svg',
        dark: '/assets/projects/bees-databricks-app-architecture-dark.svg',
        ptLight: '/assets/projects/bees-databricks-app-architecture-pt-light.svg',
        ptDark: '/assets/projects/bees-databricks-app-architecture-pt-dark.svg',
        alt: {
          en: 'NDA-safe architecture diagram of the AB InBev (BEES) 4-module Self-Service Databricks Ops App: Batch CNPJ upload export, multi-vendor contract intersection, user-to-CNPJ export, and online product catalog search.',
          pt: 'Diagrama de arquitetura sanitizado sob NDA do Databricks App Self-Service de 4 módulos na AB InBev (BEES): consulta em lote de CNPJs com arquivo de carga, interseção de contratos, exportação por usuário e catálogo online.',
        },
        caption: {
          en: 'NDA-Safe Architecture — 4 Self-Service Ops Modules → FastAPI + Parameterized Databricks SQL (Unity Catalog) → Platform-Ready Upload & XLSX/CSV',
          pt: 'Arquitetura Sanitizada (NDA) — 4 Módulos Self-Service → FastAPI + Databricks SQL Parametrizado (Unity Catalog) → Arquivo de Carga & XLSX/CSV',
        },
      },
      resultados: [
        { valor: '1 → 1000s', rotulo: { en: 'CNPJs per Batch Run', pt: 'CNPJs por Execução' } },
        { valor: '4', rotulo: { en: 'Self-Service Ops Modules', pt: 'Módulos Self-Service' } },
        { valor: '10 / 10', rotulo: { en: 'Analysts Adopted Daily', pt: 'Analistas em Uso Diário' } },
        { valor: 'LIVE', rotulo: { en: 'Production Status', pt: 'Status em Produção' } },
      ],
      metodologia_eval: {
        amostra: {
          en: 'Daily production usage across ~10 support analysts running bulk CNPJ lookups, multi-vendor contract intersections, user-base exports, and online catalog searches.',
          pt: 'Uso diário em produção por ~10 analistas de suporte executando consultas em massa de CNPJ, interseções de contratos entre distribuidoras, exportações por usuário e buscas no catálogo.',
        },
        dataset: {
          en: 'Live enterprise Unity Catalog tables (store, contract, user, and product catalog schemas anonymized under client NDA).',
          pt: 'Tabelas corporativas reais no Unity Catalog (schemas de lojas, contratos, usuários e catálogo sanitizados sob NDA do cliente).',
        },
        trade_offs: [
          {
            en: 'Built as a focused Databricks App (FastAPI) directly over Databricks SQL instead of external cloud infrastructure—cutting security approval time and keeping all store/contract data inside the client perimeter.',
            pt: 'Construído como um Databricks App focado (FastAPI) direto sobre Databricks SQL em vez de subir infraestrutura externa — reduzindo aprovações de segurança e mantendo os dados de lojas/contratos no perímetro do cliente.',
          },
          {
            en: 'Generated platform-ready upload files (store code, user, distributor, add/remove action) rather than direct write API calls so analysts retain explicit review and upload control.',
            pt: 'Optei por gerar arquivos prontos para carga na plataforma (código da loja, usuário, distribuidora, ação adicionar/remover) em vez de escrita direta via API para preservar revisão e controle dos analistas.',
          },
        ],
        limitacoes: [
          {
            en: 'Initial SQL Warehouse cold-start latency on first morning queries and strict adherence to upstream platform upload column formats require schema regression checks whenever platform templates change.',
            pt: 'Latência inicial de cold-start do SQL Warehouse nas primeiras consultas do dia e dependência do layout de carga da plataforma exigem checagem de schema sempre que o template muda.',
          },
        ],
      },
      licoes: [
        {
          en: 'Watching analysts copy store codes one by one revealed four high-leverage gaps (batch upload files, vendor contract intersection, user-base export, and catalog search) that turned a single utility into a daily operational hub.',
          pt: 'Acompanhar os analistas copiando códigos de loja um a um revelou quatro gargalos de alto impacto (carga em lote, interseção de contratos, exportação por usuário e busca de catálogo) que transformaram um utilitário em um hub operacional diário.',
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
      en: 'Collected 2,000+ pruned-tree field photos stamped with operator measurements and built an OpenCV + PyTesseract pipeline normalizing each image and extracting raw watermark text into Excel for billing recalculation and evidence indexing — recovering ~R$ 200k.',
      pt: 'Coleta de mais de 2.000 fotos de árvores podadas com marca d’água da medição feita pelo operário e criação de script OpenCV + PyTesseract normalizando as imagens e extraindo o texto bruto para Excel, embasando o recálculo e o repositório de evidências — recuperando ~R$ 200 mil.',
    },
    arquitetura: {
      en: 'Python batch script iterating across 2,000+ field photos with OpenCV image normalization (negative inversion, B&W/grayscale, thresholding) + PyTesseract raw text extraction into Excel for audited billing recalculation, linked directly to an evidence repository per tree.',
      pt: 'Script Python em lote iterando por mais de 2.000 fotos com normalização OpenCV (negativo, P&B/escala de cinza, limiarização) + extração OCR do texto bruto via PyTesseract direto para planilha Excel, onde o cálculo corrigido era validado e vinculado ao repositório de evidências por árvore.',
    },
    metrica: {
      en: '~R$ 200k audited billing recovery · 2,000+ field photos processed · Led to Innovation transfer.',
      pt: '~R$ 200 mil recuperados (auditado) · 2.000+ fotos de campo processadas · Motivou transição para Inovação.',
    },
    metrica_destaque: {
      en: '~R$ 200k AUDITED RECOVERY · 2,000+ PHOTOS',
      pt: '~R$ 200 MIL RECUPERADOS · 2.000+ FOTOS',
    },
    metrica_label_1: { en: 'Audited Recovery', pt: 'Economia Auditada' },
    metrica_val_1: '~R$ 200k',
    metrica_label_2: { en: 'Photos Audited', pt: 'Fotos Auditadas' },
    metrica_val_2: '2,000+',
    links: {
      codigo_nda: true,
      estudo_ou_demo: '/projetos/sirtec-ocr-field-audit',
    },
    estudo: {
      contexto: {
        en: 'While working in Planning & Control (PCP) outside IT, I partnered with field leads to collect over 2,000 photos of pruned trees stamped with watermarks containing the measurement recorded by the field operator. Inspecting 2,000+ images manually to audit a full year of tree-pruning billing was operationally impossible, leaving systematic billing discrepancies unverified.',
        pt: 'Atuando em Planejamento e Controle (PCP) fora de TI, fiz a coleta junto aos responsáveis de mais de 2.000 fotos de árvores já podadas contendo uma marca d’água com a medição feita pelo operário em campo. Conferir manualmente mais de 2.000 imagens para auditar um ano inteiro de serviços de poda era inviável, deixando divergências sistemáticas de faturamento sem comprovação.',
      },
      fronteira_deterministica: [
        {
          en: 'Deterministic spreadsheet reconciliation computing the corrected billing value per tree from the extracted measurements after human review.',
          pt: 'Conciliação determinística em planilha Excel calculando o valor corrigido por árvore a partir das medições extraídas após análise.',
        },
        {
          en: 'Traceable evidence repository where the final Excel audit sheet pointed directly to each tree’s photo evidence and corrected value for finance sign-off.',
          pt: 'Repositório rastreável de evidências onde a planilha final apontava diretamente para a foto de cada árvore com o respectivo valor corrigido para aprovação financeira.',
        },
      ],
      fronteira_ia: [
        {
          en: 'OpenCV image normalization script iterating over 2,000+ photos (negative inversion, B&W/grayscale conversion, contrast & thresholding) to isolate watermark text from noisy outdoor backgrounds.',
          pt: 'Script OpenCV iterando sobre mais de 2.000 fotos aplicando normalização (negativo, P&B, contraste e limiarização) para destacar o texto da marca d’água sobre fundos externos ruidosos.',
        },
        {
          en: 'PyTesseract OCR extracting raw watermark text directly into structured Excel rows so analysts could audit measurements at scale.',
          pt: 'OCR com PyTesseract extraindo o texto bruto da marca d’água diretamente para linhas de uma planilha Excel para análise em escala.',
        },
      ],
      diagrama_ascii: `[2,000+ Pruned-Tree Photos (Operator Measurement Watermark)]
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│ OpenCV Normalization (Negative, B&W, Contrast/Thresh)   │
└─────────────────────────┬───────────────────────────────┘
                          ▼
┌─────────────────────────────────────────────────────────┐
│ PyTesseract OCR → Raw Text Extracted Directly to Excel  │
└─────────────────────────┬───────────────────────────────┘
                          ▼
┌─────────────────────────────────────────────────────────┐
│ Analysis & Corrected Billing Calculation in Excel       │
└─────────────────────────┬───────────────────────────────┘
                          ▼
  [Evidence Repository + Indexed Sheet (~R$ 200k Audited)]`,
      diagrama_svg: {
        light: '/assets/projects/sirtec-ocr-audit-architecture-light.svg',
        dark: '/assets/projects/sirtec-ocr-audit-architecture-dark.svg',
        ptLight: '/assets/projects/sirtec-ocr-audit-architecture-pt-light.svg',
        ptDark: '/assets/projects/sirtec-ocr-audit-architecture-pt-dark.svg',
        alt: {
          en: 'NDA-safe architecture diagram of the Sirtec Computer Vision & OCR Field Billing Audit pipeline normalizing 2,000+ pruned-tree photos and extracting watermark measurements to Excel and an indexed evidence repository.',
          pt: 'Diagrama de arquitetura sanitizado sob NDA da auditoria OCR na Sirtec normalizando mais de 2.000 fotos de árvores podadas e extraindo medições da marca d’água para Excel e repositório de evidências.',
        },
        caption: {
          en: 'NDA-Safe Architecture — 2,000+ Pruned-Tree Photos → OpenCV Normalization (Negative/B&W) → PyTesseract Raw Text to Excel → Evidence Repo (~R$ 200k)',
          pt: 'Arquitetura Sanitizada (NDA) — 2.000+ Fotos de Poda → Normalização OpenCV (Negativo/P&B) → OCR PyTesseract para Excel → Repositório de Evidências (~R$ 200 mil)',
        },
      },
      resultados: [
        { valor: '~R$ 200k', rotulo: { en: 'Audited Financial Recovery', pt: 'Recuperação Financeira Auditada' } },
        { valor: '2,000+', rotulo: { en: 'Field Photos Processed', pt: 'Fotos de Campo Processadas' } },
        { valor: '4x / 16m', rotulo: { en: 'Career Promotions Triggered', pt: 'Promoções em 16 Meses' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '2,000+ pruned-tree field photos collected with operational leads over a 12-month period, normalized via OpenCV and extracted into an indexed Excel audit workbook.',
          pt: 'Mais de 2.000 fotos de árvores podadas coletadas junto aos responsáveis em um recorte de 12 meses, normalizadas via OpenCV e extraídas para planilha Excel de auditoria.',
        },
        dataset: {
          en: 'Real field operations archive of 2,000+ tree-pruning photos with operator measurement watermarks, linked to an evidence repository and validated by finance.',
          pt: 'Acervo real de campo com mais de 2.000 fotos de poda contendo marca d’água de medição do operário, vinculadas a repositório de evidências e validadas pelo financeiro.',
        },
        trade_offs: [
          {
            en: 'Used local OpenCV (negative/B&W normalization) + PyTesseract instead of paid cloud Vision APIs—achieving zero marginal API cost across 2,000+ images on a local workstation.',
            pt: 'Optei por OpenCV (normalização em negativo/P&B) + PyTesseract locais em vez de APIs pagas em nuvem — custo marginal zero sobre mais de 2.000 fotos rodando localmente.',
          },
          {
            en: 'Exported raw OCR text straight into Excel for human-verified billing recalculation and paired each row with its evidence file in a shared repository, ensuring 100% defensible audit trails.',
            pt: 'Exportei o texto bruto do OCR direto para o Excel para recálculo validado e vinculei cada linha ao arquivo de evidência em repositório, garantindo 100% de rastreabilidade na auditoria.',
          },
        ],
        limitacoes: [
          {
            en: 'Severe glare, rain droplets, or low-contrast stamps on mobile field photos still required manual verification of ambiguous rows inside the audit spreadsheet.',
            pt: 'Reflexo intenso, chuva ou baixo contraste em fotos móveis de campo ainda exigiam conferência manual de linhas ambíguas na planilha de auditoria.',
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
      en: 'Built 3+ daily headless Python + Playwright automations consuming structured spreadsheets to execute status updates, attach evidence, and update records across corporate portals — saving ~2h/day (~40h/month) alongside Power BI KPI dashboards.',
      pt: 'Criação de 3+ automações diárias em Python + Playwright headless lendo planilhas estruturadas para executar alterações de status, anexar evidências e atualizar registros em portais corporativos — economizando ~2h/dia (~40h/mês), somadas a dashboards Power BI.',
    },
    arquitetura: {
      en: 'Structured spreadsheet intake → row-by-row headless Python + Playwright execution (status updates, evidence attachments, form submissions) with explicit waits, retry guards, and per-row execution logs, alongside recurring Power BI KPI models.',
      pt: 'Ingestão de planilha estruturada → execução linha a linha em Python + Playwright headless (alteração de status, upload de evidências e atualizações em portal) com esperas explícitas, retry e logs por registro, em paralelo a modelos de KPIs em Power BI.',
    },
    metrica: {
      en: '3+ daily portal automations · ~2 hours/day (~40h/month) reclaimed for analysts + centralized Power BI KPIs.',
      pt: '3+ automações diárias em portais · ~2 horas/dia (~40h/mês) devolvidas aos analistas + KPIs centralizados em Power BI.',
    },
    metrica_destaque: {
      en: '3+ AUTOMATIONS · ~40H/MO RECLAIMED',
      pt: '3+ AUTOMAÇÕES · ~40H/MÊS ECONOMIZADAS',
    },
    metrica_label_1: { en: 'Time Reclaimed', pt: 'Tempo Economizado' },
    metrica_val_1: '~40h / mo',
    metrica_label_2: { en: 'Daily Pipelines', pt: 'Automações Diárias' },
    metrica_val_2: '3+ flows',
    links: {
      codigo_nda: true,
      estudo_ou_demo: '/projetos/enel-portal-automation-suite',
    },
    estudo: {
      contexto: {
        en: 'Analysts across multiple daily processes spent roughly two hours every day taking structured spreadsheets and manually repeating portal actions record by record—updating statuses, uploading evidence attachments, and filling recurring forms across corporate web portals.',
        pt: 'Analistas em diferentes processos diários gastavam cerca de duas horas por dia pegando planilhas estruturadas e repetindo ações manuais registro a registro em portais corporativos — alterando status, anexando evidências e atualizando formulários.',
      },
      fronteira_deterministica: [
        {
          en: 'Strict spreadsheet schema validation before execution so missing IDs, invalid statuses, or missing evidence file paths are caught before touching the portal.',
          pt: 'Validação estrita do schema da planilha antes da execução para barrar IDs ausentes, status inválidos ou caminhos de evidência faltantes antes de abrir o portal.',
        },
        {
          en: 'Explicit Playwright DOM locators, network-idle waits, retry guards, and per-row audit logs recording success/failure for every processed item across 3+ daily automations.',
          pt: 'Locators DOM explícitos no Playwright, esperas de rede, guardas de retry e logs auditáveis linha a linha registrando sucesso/erro para cada item nas 3+ automações diárias.',
        },
      ],
      fronteira_ia: [
        {
          en: 'Intentionally kept 100% deterministic — no LLM needed where structured spreadsheet inputs and resilient headless browser workflows solve the bottleneck faster and with zero hallucination risk.',
          pt: 'Intencionalmente mantido 100% determinístico — sem LLM onde planilhas estruturadas e automação headless resiliente resolvem o gargalo mais rápido e sem risco de alucinação.',
        },
      ],
      diagrama_ascii: `[Structured Input Spreadsheet + Evidence Files]
                      │ Row-by-Row Validation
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
   [Power BI Executive KPI Dashboards (~40h/mo)]`,
      diagrama_svg: {
        light: '/assets/projects/enel-portal-automation-architecture-light.svg',
        dark: '/assets/projects/enel-portal-automation-architecture-dark.svg',
        ptLight: '/assets/projects/enel-portal-automation-architecture-pt-light.svg',
        ptDark: '/assets/projects/enel-portal-automation-architecture-pt-dark.svg',
        alt: {
          en: 'NDA-safe architecture diagram of the Enel deterministic Python and Playwright headless automations consuming structured spreadsheets to execute status updates and evidence uploads across corporate portals.',
          pt: 'Diagrama de arquitetura sanitizado sob NDA das 3+ automações determinísticas em Python e Playwright headless na Enel lendo planilhas estruturadas para atualizar status e anexar evidências em portais.',
        },
        caption: {
          en: 'NDA-Safe Architecture — Structured Spreadsheet → 3+ Headless Playwright Flows (Status Updates & Evidence Uploads) → Portal Execution & Per-Row Logs',
          pt: 'Arquitetura Sanitizada (NDA) — Planilha Estruturada → 3+ Fluxos Playwright Headless (Status & Evidências) → Execução em Portais & Logs por Linha',
        },
      },
      resultados: [
        { valor: '3+', rotulo: { en: 'Daily Portal Automations', pt: 'Automações Diárias em Portais' } },
        { valor: '~40h/mo', rotulo: { en: 'Manual Ops Hours Saved', pt: 'Horas Manuais Economizadas' } },
        { valor: '0 LLMs', rotulo: { en: 'Pragmatic Deterministic Fit', pt: 'Solução 100% Determinística' } },
      ],
      metodologia_eval: {
        amostra: {
          en: '3+ daily recurring spreadsheet-to-portal automation flows (status updates, evidence uploads, and form updates) benchmarked against prior manual analyst execution (~2h/day, ~40h/month saved).',
          pt: '3+ fluxos diários recorrentes de planilha para portal (alteração de status, upload de evidências e atualizações) medidos contra a execução manual anterior (~2h/dia, ~40h/mês economizadas).',
        },
        dataset: {
          en: 'Production operational spreadsheets executed daily against corporate portals, tracked via per-row execution logs and compared to manual baseline timing (~2h/day).',
          pt: 'Planilhas operacionais reais executadas diariamente em portais corporativos, rastreadas via logs por registro e comparadas ao tempo manual anterior (~2h/dia).',
        },
        trade_offs: [
          {
            en: 'Chose headless Playwright over Selenium/pyautogui for reliable network-idle waits, file-upload handling, and deterministic DOM locators across 3+ distinct portal workflows.',
            pt: 'Escolhi Playwright headless em vez de Selenium/pyautogui pela confiabilidade de esperas de rede, upload de arquivos e locators DOM determinísticos nas 3+ rotinas de portais.',
          },
        ],
        limitacoes: [
          {
            en: 'Upstream portal DOM changes require periodic selector maintenance; per-row failure logs isolate affected items immediately without silently skipping records.',
            pt: 'Mudanças no DOM dos portais exigem manutenção eventual de seletores; logs de falha por registro isolam imediatamente os itens afetados sem pular linhas silenciosamente.',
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
