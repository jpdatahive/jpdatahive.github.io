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
    pt: 'IA Aplicada · Automação · Aplicações de Dados',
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
      en: 'JOÃO PEDRO BONFIM · SOFTWARE ENGINEER',
      pt: 'JOÃO PEDRO BONFIM · ENGENHEIRO DE SOFTWARE',
    } as LocalizedText,
    headline: {
      en: "You don't expect precision from a guess, nor flexibility from a rule.",
      pt: 'Não se espera exatidão de um palpite, nem flexibilidade de uma regra.',
    } as LocalizedText,
    subheadline: {
      en: 'I build tools that support, billing, and field teams use every day, using AI only where it does better than a rule.',
      pt: 'Desenvolvo ferramentas que equipes de suporte, faturamento e campo usam todos os dias, com IA apenas onde ela resolve melhor que uma regra.',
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
      en: 'I build tools for operations teams: automations, data apps, and AI workflows that remove manual, repetitive work. I currently do this at NTT DATA for AB InBev (BEES), and previously for Enel. I came into tech from the operations side: an automated audit I built as a planning assistant recovered R$ 200k and moved me into the Innovation team.',
      pt: 'Desenvolvo ferramentas para equipes operacionais: automações, aplicações de dados e fluxos com IA que eliminam trabalho manual e repetitivo. Hoje faço isso na NTT DATA, para a operação da AB InBev (BEES); antes, para a Enel. Cheguei à tecnologia pela própria operação: uma auditoria automatizada que criei como assistente de PCP recuperou R$ 200 mil e me levou para a área de Inovação.',
    } as LocalizedText,
    fullBio: [
      {
        en: 'My career in tech started outside IT. In 2023, while working as a Planning & Control assistant at Sirtec, an electrical utility contractor, I built an automated audit of 2,000+ field photos on my own initiative. It recovered roughly R$ 200k in billing and moved me into the Innovation team, with four promotions in 16 months.',
        pt: 'Minha carreira em tecnologia começou fora da TI. Em 2023, como assistente de Planejamento e Controle na Sirtec, prestadora de serviços do setor elétrico, desenvolvi por iniciativa própria uma auditoria automatizada de mais de 2.000 fotos de campo, que recuperou cerca de R$ 200 mil em faturamento. O resultado me levou para a área de Inovação, com quatro promoções em 16 meses.',
      },
      {
        en: "Since 2025 I've been at NTT DATA, building automations, data apps, and AI workflows for teams at Enel and, currently, AB InBev (BEES). I'm completing a degree in Software Engineering after previous undergraduate studies in Electrical Engineering, and I work remotely from Caculé, Brazil, in English (C2) and Portuguese.",
        pt: 'Desde 2025 estou na NTT DATA, onde desenvolvo automações, aplicações de dados e fluxos com IA para as equipes da Enel e, hoje, da AB InBev (BEES). Curso Engenharia de Software, após graduação incompleta em Engenharia Elétrica, e trabalho remotamente de Caculé (BA), em português e inglês (C2).',
      },
    ] as LocalizedText[],
  },

  timeline: [
    {
      periodo: { en: 'APR 2026 – PRESENT', pt: 'ABR 2026 – ATUAL' },
      atual: true,
      cargo: {
        en: 'Rising Software Engineer',
        pt: 'Rising Software Engineer',
      },
      escopo: {
        en: 'Assigned to AB InBev (BEES) as Support Analyst',
        pt: 'Alocado na AB InBev (BEES) como Analista de Suporte',
      },
      organizacao: 'NTT DATA',
      local: { en: 'Remote', pt: 'Remoto' },
      resumo: {
        en: 'Built Beekeeper, a 4-module self-service Databricks App (FastAPI + SQL) used daily by 10 support analysts for bulk CNPJ lookups, contract intersection, user exports, and catalog search — alongside daily AI workflows.',
        pt: 'Desenvolvimento do Beekeeper, uma aplicação self-service em Databricks Apps (FastAPI + SQL) usada diariamente por 10 analistas de suporte para consultas em lote, interseção de contratos, exportações e catálogo — além de fluxos diários com IA.',
      },
      destaques: [
        {
          en: 'Built Beekeeper on Databricks Apps (FastAPI + Databricks SQL) for 10 support analysts — replacing 1-by-1 CNPJ lookups with bulk lookup + ready-to-upload files, multi-distributor contract intersection, user-to-CNPJ exports, and SKU/EAN/description catalog search.',
          pt: 'Construção do Beekeeper em Databricks Apps (FastAPI + Databricks SQL) para 10 analistas de suporte — substituindo consultas 1 a 1 de CNPJ por consulta em lote com arquivo pronto de carga, interseção de contratos entre distribuidoras, exportação por usuário e catálogo por SKU/EAN/descrição.',
        },
        {
          en: 'Built daily AI workflows turning unstructured PDFs and images into standardized, validated spreadsheets.',
          pt: 'Criação de fluxos diários com IA transformando PDFs e imagens desestruturados em planilhas padronizadas e validadas.',
        },
        {
          en: 'Delivered end-to-end from operational discovery to daily production reliability (Python, Databricks SQL, Git, CI/CD).',
          pt: 'Atuação ponta a ponta do entendimento do gargalo operacional até a estabilidade em produção (Python, Databricks SQL, Git, CI/CD).',
        },
      ],
      estudo_slug: 'bees-self-service-databricks-app',
      destaque_home: true,
    },
    {
      periodo: { en: 'JAN 2025 – APR 2026', pt: 'JAN 2025 – ABR 2026' },
      cargo: {
        en: 'Process Technician',
        pt: 'Process Technician',
      },
      escopo: {
        en: 'Assigned to Enel as Data Analyst',
        pt: 'Alocado na Enel como Analista de Dados',
      },
      organizacao: 'NTT DATA',
      local: { en: 'Remote', pt: 'Remoto' },
      resumo: {
        en: 'Built 3+ daily headless Python + Playwright automations executing status updates and evidence uploads from spreadsheets (~40h/month saved across the team), plus Power BI management dashboards.',
        pt: 'Criação de 3+ automações diárias em Python + Playwright em segundo plano (headless) executando alterações de status e envio de evidências a partir de planilhas (~40h/mês economizadas para a equipe), junto a painéis em Power BI.',
      },
      destaques: [
        {
          en: 'Built 3+ headless Python + Playwright automations reading structured spreadsheets to update statuses, upload evidence, and complete portal forms across daily routines (~40h/month saved for the team).',
          pt: 'Criação de 3+ automações em Python + Playwright em segundo plano lendo planilhas estruturadas para atualizar status, anexar evidências e preencher portais nas rotinas diárias (~40h/mês economizadas para a equipe).',
        },
        {
          en: 'Built and maintained Power BI and Excel dashboards centralizing KPIs for management reviews.',
          pt: 'Construção e manutenção de painéis em Power BI e Excel centralizando indicadores para acompanhamento gerencial.',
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
        en: '4 promotions in 16 months',
        pt: '4 promoções em 16 meses',
      },
      organizacao: 'Sirtec Sistemas Elétricos',
      local: { en: 'Bahia, Brazil', pt: 'Bahia, Brasil' },
      resumo: {
        en: 'Built an OpenCV + PyTesseract OCR audit over 2,000+ field photos recovering ~R$ 200k, a geospatial Django work-order map app, and a YOLOv8 PPE compliance PoC.',
        pt: 'Auditoria OCR com OpenCV + PyTesseract em 2.000+ fotos de campo recuperando ~R$ 200 mil, aplicação geoespacial em Django de ordens de serviço e prova de conceito em YOLOv8 para verificação de EPI.',
      },
      destaques: [
        {
          en: 'Promoted 4 times in 16 months: PCP Assistant → Billing Closing Assistant → Innovation Assistant I & II → Innovation Analyst.',
          pt: 'Progressão com 4 promoções em 16 meses: Assistente de PCP → Assistente de Fechamento → Assistente de Inovação I e II → Analista de Inovação.',
        },
        {
          en: 'Collected 2,000+ pruned-tree field photos with operator measurement watermarks and built a local OpenCV + PyTesseract script exporting readings to Excel for billing recalculation and evidence indexing — recovering ~R$ 200k.',
          pt: 'Coleta de 2.000+ fotos de árvores podadas com marca d’água de medição do operário e criação de script local em OpenCV + PyTesseract extraindo os dados para Excel para recálculo e indexação de evidências — recuperando ~R$ 200 mil.',
        },
        {
          en: 'Built a geospatial Django web app plotting ERP work orders on an interactive map for field planning, plus a YOLOv8 PPE safety compliance PoC across ~5 crews.',
          pt: 'Desenvolvimento de aplicação web geoespacial em Django plotando ordens do ERP em mapa interativo para planejamento de campo, além de PoC em YOLOv8 para verificação de EPI em ~5 equipes.',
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
        en: 'Ampli · Following prior incomplete undergraduate studies in Electrical Engineering',
        pt: 'Ampli · Após graduação anterior incompleta em Engenharia Elétrica',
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
