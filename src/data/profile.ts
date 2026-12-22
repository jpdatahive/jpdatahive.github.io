import type { LocalizedText, PersonalProfile, StackGroup, TestimonialItem, TimelineEntry } from './types';

export const profile = {
  fullName: 'João Pedro Araújo Bonfim',
  shortName: 'João Pedro Bonfim',
  handle: 'jpdatahive',
  location: {
    en: 'CACULÉ, BA · UTC-3 · REMOTE',
    pt: 'CACULÉ, BA · UTC-3 · REMOTO',
  } as LocalizedText,
  focus: {
    en: 'Applied AI · Automation · Data Apps',
    pt: 'IA Aplicada · Automação · Data Apps',
  } as LocalizedText,
  clientsStrip: 'AB INBEV (BEES) · ENEL · SIRTEC',

  availability: {
    en: 'OPEN TO APPLIED AI, AUTOMATION & DATA ENGINEERING ROLES',
    pt: 'ABERTO A OPORTUNIDADES EM IA APLICADA, AUTOMAÇÃO & DADOS',
  } as LocalizedText,

  portrait: {
    /** Coloque sua foto editorial em public/assets/portrait.jpg e mude disponivel para true */
    src: '/assets/portrait.jpg',
    disponivel: false,
    alt: {
      en: 'Portrait of João Pedro Araújo Bonfim',
      pt: 'Retrato de João Pedro Araújo Bonfim',
    } as LocalizedText,
    placeholderHint: {
      en: 'Add an editorial B&W/duotone portrait at public/assets/portrait.jpg and set disponivel: true in src/data/profile.ts.',
      pt: 'Adicione um retrato editorial (P&B/alto contraste) em public/assets/portrait.jpg e altere disponivel: true em src/data/profile.ts.',
    } as LocalizedText,
  },

  hero: {
    eyebrow: {
      en: 'APPLIED AI · AUTOMATION · DATA APPS',
      pt: 'IA APLICADA · AUTOMAÇÃO · DATA APPS',
    } as LocalizedText,
    headline: {
      en: "You don't expect precision from a guess, nor flexibility from a rule.",
      pt: 'Não se espera exatidão de um palpite, nem flexibilidade de uma regra.',
    } as LocalizedText,
    subheadline: {
      en: 'I build automations, data apps, and AI workflows that combine the flexibility of models with the reliability of deterministic code — close to daily operations.',
      pt: 'Construo automações, data apps e fluxos com IA que combinam a flexibilidade dos modelos com a confiabilidade de regras fixas — direto no dia a dia da operação.',
    } as LocalizedText,
  },

  contacts: {
    email: 'jparaujocle@gmail.com',
    github: 'https://github.com/jpdatahive',
    linkedin: 'https://www.linkedin.com/in/jp-araujo-bonfim/',
    /** Opcional: cole seu link Cal.com ou Calendly aqui para exibir botão de agendamento no rodapé */
    calendar: '',
    /** TODO: Substitua os arquivos placeholder em public/cv/ pelos seus PDFs finais */
    cvEn: '/cv/Joao_Pedro_Bonfim_CV_EN.pdf',
    cvPt: '/cv/Joao_Pedro_Bonfim_CV_PT.pdf',
  },

  about: {
    shortBio: {
      en: 'I started on the operations floor in Planning & Control (PCP), with an Electrical Engineering background. Automating a field audit outside IT moved me into Innovation — and shaped how I work: understand the process first, measure the bottleneck, and then build the simplest reliable solution.',
      pt: 'Comecei no chão da operação em Planejamento e Controle (PCP), com base prévia em Engenharia Elétrica. Automatizar uma auditoria de campo fora de TI me levou para Inovação — e moldou meu jeito de trabalhar: entender o processo primeiro, medir o gargalo e só então construir a solução mais direta e confiável.',
    } as LocalizedText,
    fullBio: [
      {
        en: 'I started on the operations floor in Planning & Control (PCP), with an Electrical Engineering background. Automating a field audit outside IT moved me into Innovation — and shaped how I work: understand the process first, measure the bottleneck, and then build the simplest reliable solution.',
        pt: 'Comecei no chão da operação em Planejamento e Controle (PCP), com base prévia em Engenharia Elétrica. Automatizar uma auditoria de campo fora de TI me levou para Inovação — e moldou meu jeito de trabalhar: entender o processo primeiro, medir o gargalo e só então construir a solução mais direta e confiável.',
      },
      {
        en: 'Today I work end-to-end across discovery, data, automation, and applied AI from Caculé, Bahia (UTC-3), collaborating remotely in English (C2) and Portuguese with teams across Brazil, the US, and Europe.',
        pt: 'Hoje atuo ponta a ponta entre descoberta, dados, automação e IA aplicada a partir de Caculé, Bahia (UTC-3), colaborando remotamente em inglês (C2) e português com times no Brasil, EUA e Europa.',
      },
    ] as LocalizedText[],
  },

  timeline: [
    {
      periodo: { en: 'APR 2026 – PRESENT', pt: 'ABR 2026 – ATUAL' },
      atual: true,
      cargo: {
        en: 'Support Analyst — Data Apps & Automation',
        pt: 'Support Analyst — Data Apps & Automação',
      },
      escopo: {
        en: 'NTT Data title: Rising Software Engineer · Client: AB InBev (BEES)',
        pt: 'Cargo NTT Data: Rising Software Engineer · Cliente: AB InBev (BEES)',
      },
      organizacao: 'NTT Data Europe & LATAM',
      local: { en: 'Remote', pt: 'Remoto' },
      resumo: {
        en: 'Built Beekeeper, a 4-module self-service Databricks App (FastAPI + SQL) used daily by 10 support analysts for bulk CNPJ lookups, contract intersection, user exports, and catalog search — alongside daily AI workflows.',
        pt: 'Desenvolvimento do Beekeeper, um Databricks App self-service em 4 módulos (FastAPI + SQL) usado diariamente por 10 analistas de suporte para consultas em lote, interseção de contratos, exportações e catálogo — além de fluxos diários com IA.',
      },
      destaques: [
        {
          en: 'Built Beekeeper on Databricks Apps (FastAPI + Databricks SQL) for 10 support analysts — replacing 1-by-1 CNPJ lookups with bulk lookup + ready-to-upload files, multi-distributor contract intersection, user-to-CNPJ exports, and SKU/EAN/description catalog search.',
          pt: 'Construção do Beekeeper em Databricks Apps (FastAPI + Databricks SQL) para 10 analistas de suporte — substituindo consultas 1 a 1 de CNPJ por consulta em lote com arquivo de carga, interseção de contratos entre distribuidoras, exportação por usuário e catálogo por SKU/EAN/descrição.',
        },
        {
          en: 'Built daily AI workflows turning unstructured PDFs and images into standardized, validated spreadsheets.',
          pt: 'Criação de fluxos diários com IA transformando PDFs e imagens desestruturados em planilhas padronizadas e validadas.',
        },
        {
          en: 'Delivered end-to-end from operational discovery to daily production reliability (Python, Databricks SQL, Git, CI/CD).',
          pt: 'Atuação ponta a ponta da descoberta do gargalo operacional até a estabilidade em produção (Python, Databricks SQL, Git, CI/CD).',
        },
      ],
      estudo_slug: 'bees-self-service-databricks-app',
      destaque_home: true,
    },
    {
      periodo: { en: 'JAN 2025 – APR 2026', pt: 'JAN 2025 – ABR 2026' },
      cargo: {
        en: 'Data Analyst — Portal Automation & BI',
        pt: 'Data Analyst — Automação de Portais & BI',
      },
      escopo: {
        en: 'NTT Data title: Process Technician · Client: Enel',
        pt: 'Cargo NTT Data: Process Technician · Cliente: Enel',
      },
      organizacao: 'NTT Data Europe & LATAM',
      local: { en: 'Remote', pt: 'Remoto' },
      resumo: {
        en: 'Built 3+ daily headless Python + Playwright automations executing status updates and evidence uploads from spreadsheets (~40h/month saved), plus Power BI management dashboards.',
        pt: 'Criação de mais de 3 automações diárias em Python + Playwright headless executando alterações de status e upload de evidências a partir de planilhas (~40h/mês economizadas), junto a dashboards em Power BI.',
      },
      destaques: [
        {
          en: 'Built 3+ headless Python + Playwright automations reading structured spreadsheets to update statuses, upload evidence, and complete portal forms across daily analyst routines (~2h/day / ~40h/month saved).',
          pt: 'Criação de mais de 3 automações em Python + Playwright headless lendo planilhas estruturadas para atualizar status, anexar evidências e preencher portais nas rotinas diárias dos analistas (~2h/dia / ~40h/mês salvas).',
        },
        {
          en: 'Built and maintained Power BI and Excel dashboards centralizing KPIs for management reviews.',
          pt: 'Construção e manutenção de dashboards em Power BI e Excel centralizando indicadores para ritos de gestão.',
        },
      ],
      estudo_slug: 'enel-portal-automation-suite',
      destaque_home: true,
    },
    {
      periodo: { en: 'AUG 2023 – DEC 2024', pt: 'AGO 2023 – DEZ 2024' },
      cargo: {
        en: 'PCP Assistant → Innovation Analyst',
        pt: 'Assistente de PCP → Analista de Inovação',
      },
      escopo: {
        en: '4 promotions in 16 months (PCP Assistant → Billing Closing Assistant → Innovation Assistant I & II → Innovation Analyst)',
        pt: '4 promoções em 16 meses (Assistente de PCP → Assistente de Fechamento → Assistente de Inovação I e II → Analista de Inovação)',
      },
      organizacao: 'Sirtec Sistemas Elétricos',
      local: { en: 'Bahia, Brazil', pt: 'Bahia, Brasil' },
      resumo: {
        en: 'Built an OpenCV + PyTesseract OCR audit over 2,000+ field photos recovering ~R$ 200k, a geospatial Django work-order map app, and a YOLOv8 PPE compliance PoC.',
        pt: 'Auditoria OCR com OpenCV + PyTesseract em mais de 2.000 fotos de campo recuperando ~R$ 200 mil, app geoespacial em Django de ordens de serviço e PoC em YOLOv8 para verificação de EPI.',
      },
      destaques: [
        {
          en: 'Collected 2,000+ pruned-tree field photos with operator measurement watermarks and built a local OpenCV + PyTesseract script exporting readings to Excel for billing recalculation and evidence indexing — recovering ~R$ 200k and moving into Innovation.',
          pt: 'Coleta de mais de 2.000 fotos de árvores podadas com marca d’água de medição do operário e criação de script local em OpenCV + PyTesseract extraindo os dados para Excel para recálculo e indexação de evidências — recuperando ~R$ 200 mil e motivando a transição para Inovação.',
        },
        {
          en: 'Built a geospatial Django web app plotting ERP work orders on an interactive map for field planning, plus a YOLOv8 PPE safety compliance PoC across ~5 crews.',
          pt: 'Desenvolvimento de app web geoespacial em Django plotando ordens do ERP em mapa interativo para planejamento de campo, além de PoC em YOLOv8 para verificação de EPI em ~5 equipes.',
        },
      ],
      estudo_slug: 'sirtec-ocr-field-audit',
      destaque_home: true,
    },
  ] as TimelineEntry[],

  education: [
    {
      periodo: { en: '2024 – 2027', pt: '2024 – 2027' },
      titulo: {
        en: 'B.S. in Software Engineering (expected 2027)',
        pt: 'Bacharelado em Engenharia de Software (previsão 2027)',
      },
      instituicao: {
        en: 'Ampli · Complemented by prior Electrical Engineering coursework useful in utility and industrial contexts',
        pt: 'Ampli · Somado à base prévia em Engenharia Elétrica útil em contextos de energia e operações',
      },
    },
    {
      periodo: { en: '2021', pt: '2021' },
      titulo: {
        en: 'International Youth Advisory Council — WSP USA',
        pt: 'Youth Advisory Council Internacional — WSP USA',
      },
      instituicao: {
        en: 'Selected via Student Energy · Collaborated in English (C2) on international energy and sustainability initiatives',
        pt: 'Selecionado via Student Energy · Colaboração em inglês (C2) em iniciativas internacionais de energia e sustentabilidade',
      },
    },
  ],

  /**
   * PROVA SOCIAL / RECOMENDAÇÕES
   * Adicione recomendações reais do LinkedIn aqui quando disponíveis.
   */
  testimonials: [] as TestimonialItem[],

  stack: [
    {
      codigo: '01',
      titulo: {
        en: 'Discovery & Process',
        pt: 'Descoberta & Processo',
      },
      itens: [
        'Process Mapping',
        'Bottleneck Analysis',
        'ROI Measurement',
        'Self-Service UX',
        'Rollout & Adoption',
      ],
    },
    {
      codigo: '02',
      titulo: {
        en: 'Applied AI & Validation',
        pt: 'IA Aplicada & Validação',
      },
      itens: [
        'Document Triage (PDF/OCR → ERP)',
        'LLM Extraction',
        'Human-in-the-Loop (HITL)',
        'Automated Evals',
        'Hybrid RAG',
        'MCP',
      ],
    },
    {
      codigo: '03',
      titulo: {
        en: 'Data, SQL & Computer Vision',
        pt: 'Dados, SQL & Visão Computacional',
      },
      itens: [
        'Databricks (Apps, SQL, Unity Catalog)',
        'SQL & PostgreSQL',
        'SQLite',
        'Power BI & Excel',
        'OpenCV, PyTesseract & YOLOv8',
      ],
    },
    {
      codigo: '04',
      titulo: {
        en: 'Engineering & Automation',
        pt: 'Engenharia & Automação',
      },
      itens: [
        'Python',
        'FastAPI',
        'Django',
        'Playwright (Headless RPA)',
        'HTMX',
        'Docker',
        'Git & CI/CD',
        'English C2',
      ],
    },
  ] as StackGroup[],

  personal: {
    lendoAgora: [
      {
        titulo: { en: 'Vidas Secas', pt: 'Vidas Secas' },
        autor: 'Graciliano Ramos',
      },
      {
        titulo: { en: 'Hands-On Machine Learning', pt: 'Hands-On Machine Learning' },
        autor: 'Aurélien Géron',
      },
    ],
    lidos: [],
    interesses: [
      { en: 'Linux & Tiling WMs', pt: 'Linux & Tiling WMs' },
      { en: 'Applied AI & Automation', pt: 'IA Aplicada & Automação' },
      { en: 'Brazilian Literature', pt: 'Literatura Brasileira' },
      { en: 'Electrical & Industrial Ops', pt: 'Operações Elétricas & Industriais' },
    ],
    notasPessoais: [
      {
        rotulo: { en: 'OS / SETUP', pt: 'OS / SETUP' },
        valor: {
          en: 'CachyOS (Hyprland + Noctalia) · NixOS',
          pt: 'CachyOS (Hyprland + Noctalia) · NixOS',
        },
      },
      {
        rotulo: { en: 'BASE', pt: 'BASE' },
        valor: {
          en: 'Caculé, Bahia (UTC-3) · Remote (EN C2 / PT)',
          pt: 'Caculé, Bahia (UTC-3) · Remoto (EN C2 / PT)',
        },
      },
    ],
  } as PersonalProfile,
};
