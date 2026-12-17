import type { MosaicItem } from './types';

/**
 * MODULAR MOSAIC REGISTRY — Technical Experiments + Personal Signal
 * 4 featured tiles on Home form a crisp 3x2 bento rectangle (2x1 + 1x2 + 1x1 + 1x1 = 6 cells).
 * All 7 items browsable & filterable on /mosaico.
 */
export const mosaicItems: MosaicItem[] = [
  {
    id: 'MSC.01',
    codigo: 'EXP.01',
    titulo: {
      en: 'Deterministic Sandwich Pipeline',
      pt: 'Pipeline Sanduíche Determinístico',
    },
    legenda: {
      en: 'Bounding OCR/LLM steps inside CNPJ mod-11 & ERP SQL invariants.',
      pt: 'Delimitando OCR/LLM entre validação CNPJ mód. 11 e regras SQL do ERP.',
    },
    categoria: 'visual-data',
    categoria_label: { en: 'VISUAL / DATA', pt: 'VISUAL / DADOS' },
    destaque_home: true,
    proporcao_grid: '2x1',
    midia: { tipo: 'component', visual: 'pipeline-flow' },
    link_opcional: '/projetos/agentic-doc-triage',
  },
  {
    id: 'MSC.02',
    codigo: 'PER.01',
    titulo: {
      en: 'Origin & Engineering Influences',
      pt: 'Origem & Referências Pessoais',
    },
    legenda: {
      en: 'From Caculé (BA) & Electrical Ops to Applied AI — the books, craft, and ethos behind how I build.',
      pt: 'De Caculé (BA) e operações elétricas à IA Aplicada — livros, referências e ética de construção.',
    },
    categoria: 'references',
    categoria_label: { en: 'PERSONAL', pt: 'PESSOAL' },
    destaque_home: true,
    proporcao_grid: '1x2',
    midia: { tipo: 'component', visual: 'personal-dossier' },
    link_opcional: '/sobre',
  },
  {
    id: 'MSC.03',
    codigo: 'EXP.02',
    titulo: {
      en: 'Field OCR Audit Confidence Map',
      pt: 'Mapa de Confiança OCR de Campo',
    },
    legenda: {
      en: 'Watermarked photo extraction & reconciliation (~R$ 200k audited at Sirtec).',
      pt: 'Extração e conciliação de fotos com marca d’água (~R$ 200 mil na Sirtec).',
    },
    categoria: 'experiments',
    categoria_label: { en: 'EXPERIMENTS', pt: 'EXPERIMENTOS' },
    destaque_home: true,
    proporcao_grid: '1x1',
    midia: { tipo: 'component', visual: 'ocr-matrix' },
    link_opcional: '/projetos/sirtec-ocr-field-audit',
  },
  {
    id: 'MSC.04',
    codigo: 'DAT.01',
    titulo: {
      en: 'Eval Regression Gate Curve',
      pt: 'Curva de Regressão de Eval Gates',
    },
    legenda: {
      en: '5 / 5 offline-reproducible eval gates verified before release.',
      pt: '5 / 5 eval gates reproduzíveis offline verificados antes de produção.',
    },
    categoria: 'visual-data',
    categoria_label: { en: 'VISUAL / DATA', pt: 'VISUAL / DADOS' },
    destaque_home: true,
    proporcao_grid: '1x1',
    midia: { tipo: 'component', visual: 'latency-chart' },
    link_opcional: '/fieldwork',
  },
  {
    id: 'MSC.05',
    codigo: 'REAL.01',
    titulo: {
      en: 'BEES Self-Service Databricks App (Visual Slot)',
      pt: 'Databricks App Self-Service BEES (Slot Visual)',
    },
    legenda: {
      en: '[Placeholder] Drop a sanitized UI screenshot or GIF of your production Databricks App or YOLOv8 PoC here.',
      pt: '[Placeholder] Adicione aqui um print sanitizado ou GIF do Databricks App em produção ou da PoC YOLOv8.',
    },
    categoria: 'experiments',
    categoria_label: { en: 'PRODUCTION VISUAL', pt: 'VISUAL PRODUÇÃO' },
    destaque_home: false,
    proporcao_grid: '2x1',
    midia: {
      tipo: 'component',
      visual: 'media-placeholder',
      placeholderFile: 'public/assets/mosaic/production-demo.png',
      placeholderHint: {
        en: 'Replace midia with { tipo: "image", src: "/assets/mosaic/production-demo.png", alt: ... }',
        pt: 'Substitua midia por { tipo: "image", src: "/assets/mosaic/production-demo.png", alt: ... }',
      },
    },
    link_opcional: '/projetos/bees-self-service-databricks-app',
  },
  {
    id: 'MSC.06',
    codigo: 'EXP.03',
    titulo: {
      en: 'HITL Exception Routing Graph',
      pt: 'Grafo de Roteamento de Exceções HITL',
    },
    legenda: {
      en: '0.0% false auto-approve via calibrated escalation to review queues.',
      pt: '0,0% de falso auto-approve via escalonamento calibrado para revisão.',
    },
    categoria: 'experiments',
    categoria_label: { en: 'EXPERIMENTS', pt: 'EXPERIMENTOS' },
    destaque_home: false,
    proporcao_grid: '2x1',
    midia: { tipo: 'component', visual: 'decision-tree' },
    link_opcional: '/projetos/agentic-doc-triage',
  },
  {
    id: 'MSC.07',
    codigo: 'OPS.01',
    titulo: {
      en: 'FDE Field Deployment Invariants',
      pt: 'Invariantes de Implantação FDE',
    },
    legenda: {
      en: 'Core checks before handing any AI workflow to a live operations team.',
      pt: 'Checagens essenciais antes de entregar um fluxo de IA para operação real.',
    },
    categoria: 'field-notes',
    categoria_label: { en: 'FIELD NOTES', pt: 'NOTAS DE CAMPO' },
    destaque_home: false,
    proporcao_grid: '1x1',
    midia: { tipo: 'component', visual: 'telemetry-grid' },
    link_opcional: '/tese',
  },
];

export const featuredMosaic = mosaicItems.filter((item) => item.destaque_home);
