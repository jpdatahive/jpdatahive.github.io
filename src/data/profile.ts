import type { FaqItem, LocalizedText, StackGroup, TestimonialItem, TimelineEntry } from './types';

export const profile = {
  fullName: 'João Pedro Araújo Bonfim',
  shortName: 'João Pedro Bonfim',
  handle: 'jpdatahive',
  location: {
    en: 'CACULÉ, BA · UTC-3 · REMOTE',
    pt: 'CACULÉ, BA · UTC-3 · REMOTO',
  } as LocalizedText,
  focus: {
    en: 'Applied AI · Automations · Data Apps',
    pt: 'IA Aplicada · Automações · Data Apps',
  } as LocalizedText,
  clientsStrip: 'AB INBEV (BEES) · ENEL · SIRTEC',

  availability: {
    en: 'OPEN TO HIGH-IMPACT FDE & APPLIED AI CONVERSATIONS',
    pt: 'ABERTO A CONVERSAS DE ALTO IMPACTO EM FDE & IA APLICADA',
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
      en: 'FORWARD DEPLOYED ENGINEER',
      pt: 'FORWARD DEPLOYED ENGINEER',
    } as LocalizedText,
    headline: {
      en: 'Deterministic rules where it matters. AI where it adds value.',
      pt: 'Regras determinísticas onde importa. IA onde gera valor.',
    } as LocalizedText,
    subheadline: {
      en: 'Embedded with enterprise operations to turn messy bottlenecks (PDFs, field photos, manual lookups) into adopted workflows with measurable ROI.',
      pt: 'Atuando junto às operações corporativas para transformar gargalos reais (PDFs, fotos de campo, consultas manuais) em fluxos adotados com ROI mensurável.',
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
      en: 'Over the last 3+ years working close to operations at AB InBev (BEES), Enel, and Sirtec, I have focused on bridging day-to-day operational needs with reliable engineering — building self-service data apps, automations, computer vision audits, and agentic workflows that teams actually depend on.',
      pt: 'Nos últimos 3+ anos atuando próximo à operação na AB InBev (BEES), Enel e Sirtec, foquei em conectar dores operacionais reais a uma engenharia confiável — construindo data apps self-service, automações, auditorias com visão computacional e fluxos agênticos que os times realmente adotam.',
    } as LocalizedText,
    fullBio: [
      {
        en: 'My path into software engineering started on the operational floor, not in a vacuum. While working in Planning & Control (PCP) at an electrical utility contractor in Bahia—with prior background in Electrical Engineering—I spotted a recurring billing blind spot across thousands of watermarked field photos. I built an OpenCV + OCR audit pipeline on my own, reconciled a full year of tree-pruning services, and recovered ~R$ 200k. That single project moved me into Innovation and cemented how I build software.',
        pt: 'Minha entrada na engenharia de software começou no chão da operação, não no abstrato. Trabalhando em Planejamento e Controle (PCP) em uma prestadora do setor elétrico na Bahia — somado à minha base prévia em Engenharia Elétrica — identifiquei um ponto cego recorrente de faturamento em milhares de fotos de campo com marca d’água. Construí sozinho um pipeline de auditoria com OpenCV + OCR, conciliei um ano inteiro de serviços de poda e recuperei ~R$ 200 mil. Esse projeto me levou para Inovação e moldou como construo software.',
      },
      {
        en: 'Good operational software starts by listening carefully to the people running the process every day. Real-world inputs arrive messy — scanned PDFs, watermarked field photos, repetitive manual lookups — and teams benefit most from focused, auditable workflows that eliminate friction without introducing silent risk.',
        pt: 'Bom software operacional começa ouvindo com atenção quem toca o processo todos os dias. As entradas reais chegam desestruturadas — PDFs escaneados, fotos com marca d’água, consultas manuais repetitivas — e os times ganham mais com fluxos focados e auditáveis que eliminam atrito sem introduzir risco silencioso.',
      },
      {
        en: 'Today I work across the entire loop: diagnosing the operational bottleneck with stakeholders, agreeing on clear metrics and deterministic invariants, and shipping maintainable Python, SQL, Databricks, and AI systems that hold up in daily production use.',
        pt: 'Hoje atuo ao longo de todo o ciclo: diagnosticar o gargalo operacional junto aos stakeholders, definir métricas claras e invariantes determinísticas, e entregar sistemas sustentáveis em Python, SQL, Databricks e IA que se sustentam no uso diário em produção.',
      },
      {
        en: 'Based in Caculé, Bahia (UTC-3), collaborating remotely in English (C2) and Portuguese with distributed teams across Brazil, the US, and Europe — building on earlier international collaboration with WSP USA’s Youth Advisory Council.',
        pt: 'Baseado em Caculé, Bahia (UTC-3), colaborando remotamente em inglês (C2) e português com equipes distribuídas no Brasil, EUA e Europa — dando sequência a experiências internacionais anteriores como o Youth Advisory Council da WSP USA.',
      },
    ] as LocalizedText[],
  },

  timeline: [
    {
      periodo: { en: 'APR 2026 – PRESENT', pt: 'ABR 2026 – ATUAL' },
      atual: true,
      cargo: {
        en: 'Software Engineer — Applied AI & Data Apps',
        pt: 'Engenheiro de Software — IA Aplicada & Data Apps',
      },
      escopo: {
        en: 'Official title: Rising Software Engineer · Client: AB InBev (BEES)',
        pt: 'Cargo oficial: Rising Software Engineer · Cliente: AB InBev (BEES)',
      },
      organizacao: 'NTT Data Europe & LATAM',
      local: { en: 'Remote', pt: 'Remoto' },
      resumo: {
        en: 'Built self-service Databricks Apps (FastAPI + Databricks SQL) for ~10 support analysts to run batch CNPJ lookups, plus daily AI agent workflows producing validated ERP-ready spreadsheets.',
        pt: 'Desenvolvimento de Databricks Apps self-service (FastAPI + Databricks SQL) para ~10 analistas realizarem consultas em lote de CNPJ, além de fluxos diários com agentes de IA gerando planilhas validadas para ERP.',
      },
      destaques: [
        {
          en: 'Partnered with ~10 support analysts to replace ~30s single-record CNPJ lookups and manual notebook edits with self-service Databricks Apps (FastAPI + Databricks SQL) handling thousands of records in batch.',
          pt: 'Parceria direta com ~10 analistas de suporte para substituir consultas manuais 1 a 1 (~30s) e edições em notebooks por Databricks Apps self-service (FastAPI + Databricks SQL) processando milhares de registros em lote.',
        },
        {
          en: 'Built daily-use AI agent workflows converting unstructured PDFs and images into validated, standardized ERP-ready spreadsheets.',
          pt: 'Criação de fluxos diários com agentes de IA convertendo PDFs e imagens desestruturados em planilhas padronizadas e validadas para o ERP.',
        },
        {
          en: 'Supported end-to-end delivery from operational discovery to production reliability (Python, Databricks SQL, Git, CI/CD).',
          pt: 'Atuação ponta a ponta da descoberta operacional até a confiabilidade em produção (Python, Databricks SQL, Git, CI/CD).',
        },
      ],
      destaque_home: true,
    },
    {
      periodo: { en: 'JAN 2025 – APR 2026', pt: 'JAN 2025 – ABR 2026' },
      cargo: {
        en: 'Software Engineer — Operations Automation & BI',
        pt: 'Engenheiro de Software — Automação Operacional & BI',
      },
      escopo: {
        en: 'Official title: Rising Software Engineer · Client: Enel',
        pt: 'Cargo oficial: Rising Software Engineer · Cliente: Enel',
      },
      organizacao: 'NTT Data Europe & LATAM',
      local: { en: 'Remote', pt: 'Remoto' },
      resumo: {
        en: 'Mapped repetitive corporate web portal workflows and built Python + Playwright automations saving ~2h/day (~40h/month), alongside management Power BI dashboards.',
        pt: 'Mapeamento de rotinas repetitivas em portais corporativos e criação de automações Python + Playwright economizando ~2h/dia (~40h/mês), junto a dashboards gerenciais em Power BI.',
      },
      destaques: [
        {
          en: 'Mapped repetitive portal workflows with business teams and shipped Python + Playwright pipelines saving ~2 hours/day (~40 hours/month).',
          pt: 'Mapeamento de rotinas repetitivas em portais junto às áreas de negócio e entrega de pipelines Python + Playwright economizando ~2 horas/dia (~40 horas/mês).',
        },
        {
          en: 'Built and maintained Power BI and Excel dashboards centralizing KPIs for recurring management reviews.',
          pt: 'Construção e manutenção de dashboards em Power BI e Excel centralizando KPIs para ritos recorrentes de gestão.',
        },
      ],
      destaque_home: true,
    },
    {
      periodo: { en: 'AUG 2023 – DEC 2024', pt: 'AGO 2023 – DEZ 2024' },
      cargo: {
        en: 'PCP Analyst → Innovation Analyst II',
        pt: 'Analista de PCP → Analista de Inovação II',
      },
      escopo: {
        en: '4 promotions in 16 months · Computer Vision, Geospatial Apps & Ops Analytics',
        pt: '4 promoções em 16 meses · Visão Computacional, Apps Geoespaciais & Ops Analytics',
      },
      organizacao: 'Sirtec Sistemas Elétricos',
      local: { en: 'Bahia, Brazil', pt: 'Bahia, Brasil' },
      resumo: {
        en: 'Built an OpenCV + PyTesseract OCR audit pipeline over field photos recovering ~R$ 200k, a geospatial Django work-order map app, and a YOLOv8 PPE compliance PoC.',
        pt: 'Construção de auditoria OCR + OpenCV sobre fotos de campo recuperando ~R$ 200 mil, app geoespacial Django de ordens de serviço e PoC YOLOv8 de conformidade de EPI.',
      },
      destaques: [
        {
          en: 'Identified billing discrepancies across a year of tree-pruning services and built a Computer Vision & OCR audit pipeline (Python, OpenCV, PyTesseract) over thousands of watermarked field photos — recovering ~R$ 200k and leading to a move into Innovation.',
          pt: 'Identificação de divergências de faturamento em 1 ano de serviços de poda e criação de pipeline de Visão Computacional & OCR (Python, OpenCV, PyTesseract) sobre milhares de fotos com marca d’água — recuperando ~R$ 200 mil e motivando a transição para Inovação.',
        },
        {
          en: 'Built a geospatial Django web app plotting ERP work orders on an interactive map for field planning, plus a YOLOv8 PPE safety compliance PoC across ~5 crews.',
          pt: 'Desenvolvimento de aplicação web geoespacial em Django plotando ordens do ERP em mapa interativo para planejamento de campo, além de PoC em YOLOv8 para verificação de EPI em ~5 equipes.',
        },
      ],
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
   * TODO: Substitua os 2 placeholders abaixo por recomendações reais do LinkedIn
   * (gestores/colegas de Sirtec, NTT Data/Enel/BEES ou WSP USA) e remova `isPlaceholder: true`.
   */
  testimonials: [
    {
      id: 'REC.01',
      isPlaceholder: true,
      quote: {
        en: '[PLACEHOLDER] Paste a short, real quote from a manager or stakeholder (e.g., AB InBev / BEES or NTT Data) highlighting operational ownership, speed to adoption, or production reliability.',
        pt: '[PLACEHOLDER] Cole uma recomendação curta e real de um gestor ou stakeholder (ex.: AB InBev / BEES ou NTT Data) destacando autonomia operacional, adoção do time ou confiabilidade em produção.',
      },
      autor: 'Nome do Gestor / Tech Lead',
      cargo: {
        en: 'Engineering Manager / Operations Lead',
        pt: 'Gerente de Engenharia / Líder Operacional',
      },
      empresa: 'NTT Data / AB InBev (BEES)',
    },
    {
      id: 'REC.02',
      isPlaceholder: true,
      quote: {
        en: '[PLACEHOLDER] Paste a real quote from Sirtec or Enel describing the proactive OCR audit (~R$ 200k recovery) or Playwright automation impact (~40h/month saved).',
        pt: '[PLACEHOLDER] Cole uma recomendação real da Sirtec ou Enel descrevendo o impacto da auditoria OCR (~R$ 200 mil recuperados) ou das automações Playwright (~40h/mês economizadas).',
      },
      autor: 'Nome do Stakeholder / Par',
      cargo: {
        en: 'Innovation Lead / Operations Coordinator',
        pt: 'Líder de Inovação / Coordenador de Operações',
      },
      empresa: 'Sirtec / Enel',
    },
  ] as TestimonialItem[],

  stack: [
    {
      codigo: '01',
      titulo: {
        en: 'Discovery & Problem Framing',
        pt: 'Descoberta & Enquadramento',
      },
      itens: [
        'Stakeholder Discovery',
        'Bottleneck Diagnosis',
        'ROI & Cost-Sensitivity Modeling',
        'Mini-PRDs',
        'Self-Service UX',
        'Adoption & Rollout',
      ],
    },
    {
      codigo: '02',
      titulo: {
        en: 'Applied AI, Agents & Evals',
        pt: 'IA Aplicada, Agentes & Evals',
      },
      itens: [
        'Agentic Workflows',
        'Document Triage (PDF/OCR → ERP)',
        'Human-in-the-Loop (HITL)',
        'Eval Regression Gates',
        'Hybrid RAG (BM25 + RRF)',
        'MCP (JSON-RPC 2.0)',
      ],
    },
    {
      codigo: '03',
      titulo: {
        en: 'Decision ML, Data & Analytics',
        pt: 'ML de Decisão, Dados & Analytics',
      },
      itens: [
        'Cost-Sensitive Thresholding',
        'Churn, Risk & Surge Forecasting',
        'Databricks (Apps, SQL, Catalogs)',
        'PostgreSQL & SQL',
        'Power BI Dashboards',
        'Computer Vision (OpenCV, PyTesseract, YOLOv8)',
      ],
    },
    {
      codigo: '04',
      titulo: {
        en: 'Shipping & Execution',
        pt: 'Execução & Entrega',
      },
      itens: [
        'Python',
        'FastAPI',
        'Django',
        'Playwright Automation',
        'ERP Integration',
        'Idempotent Webhooks & Circuit Breakers',
        'Docker',
        'Git & CI/CD',
        'English C2',
      ],
    },
  ] as StackGroup[],

  faq: [
    {
      pergunta: {
        en: 'What kinds of roles are you focused on right now?',
        pt: 'Em quais tipos de posições você está focado agora?',
      },
      resposta: {
        en: 'Remote Forward Deployed Engineer (FDE), Applied AI / Solutions Engineer, and product-minded AI engineering roles — working with distributed international teams (US/EU) or high-ownership teams in Brazil across discovery and production delivery.',
        pt: 'Posições remotas como Forward Deployed Engineer (FDE), Applied AI / Solutions Engineer e engenharia de IA orientada a produto — atuando com times internacionais (EUA/Europa) ou times com forte autonomia no Brasil, da descoberta à entrega em produção.',
      },
    },
    {
      pergunta: {
        en: 'How does Forward Deployed Engineering differ from traditional backend work?',
        pt: 'Como o trabalho de Forward Deployed Engineer se diferencia do backend tradicional?',
      },
      resposta: {
        en: 'It combines production engineering (Python, FastAPI, SQL, Databricks Apps, AI pipelines) with direct collaboration alongside operational teams — helping clarify requirements, measure impact, and refine usability until the workflow is adopted.',
        pt: 'Ele combina engenharia de produção (Python, FastAPI, SQL, Databricks Apps, pipelines de IA) com colaboração direta junto às áreas operacionais — ajudando a clarificar requisitos, medir impacto e refinar a usabilidade até o fluxo ser adotado.',
      },
    },
    {
      pergunta: {
        en: 'How do you keep AI automations reliable in production?',
        pt: 'Como você garante confiabilidade em automações de IA em produção?',
      },
      resposta: {
        en: 'On write paths, I combine deterministic checks (such as CNPJ mod-11 validation, ERP contract lookups, and strict schemas) with calibrated confidence thresholds, Human-in-the-Loop review queues, and automated eval checks prior to release.',
        pt: 'Em caminhos de escrita, combino validações determinísticas (como CNPJ módulo 11, checagem de contratos ERP e schemas estritos) com limiares calibrados, filas de revisão Human-in-the-Loop e avaliações automatizadas antes de publicar.',
      },
    },
    {
      pergunta: {
        en: 'Which projects are live client work vs. open-source reference systems?',
        pt: 'Quais projetos são entregas reais em clientes vs. sistemas open-source de referência?',
      },
      resposta: {
        en: 'Every case study on /fieldwork is explicitly labeled: Production Client Work (AB InBev/BEES, Sirtec, Enel — presented with NDA-safe architecture) vs. Open-Source Benchmarks backed by executable Python code, automated tests, and reproducible offline evals on GitHub.',
        pt: 'Cada estudo de caso em /fieldwork é explicitamente rotulado: Entregas Reais em Produção (AB InBev/BEES, Sirtec, Enel — apresentadas com arquitetura sanitizada sob NDA) vs. Benchmarks Open-Source respaldados por código Python executável, testes automatizados e evals offline no GitHub.',
      },
    },
    {
      pergunta: {
        en: 'What is the best way to get in touch?',
        pt: 'Qual a melhor forma de entrar em contato?',
      },
      resposta: {
        en: 'Email at jparaujocle@gmail.com or LinkedIn (/in/jp-araujo-bonfim). Based in UTC-3 with comfortable overlap across US East/Central and European afternoons.',
        pt: 'Por email em jparaujocle@gmail.com ou LinkedIn (/in/jp-araujo-bonfim). Baseado em UTC-3 com boa sobreposição para EUA (East/Central) e tardes da Europa.',
      },
    },
  ] as FaqItem[],
};
