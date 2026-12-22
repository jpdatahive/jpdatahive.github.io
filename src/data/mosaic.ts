import type { MosaicItem } from './types';

/**
 * MODULAR MOSAIC REGISTRY — Technical Artifacts + Personal Signal
 * 4 featured tiles on Home form a crisp 3x2 bento rectangle (2x1 + 1x2 + 1x1 + 1x1 = 6 cells).
 * All 6 items browsable & filterable on /mosaico.
 */
export const mosaicItems: MosaicItem[] = [
  {
    id: 'MSC.01',
    codigo: 'EXP.01',
    titulo: {
      en: 'AI + Fixed Rules Pipeline',
      pt: 'Pipeline IA + Regras Fixas',
    },
    legenda: {
      en: 'Separating LLM reading from deterministic validation.',
      pt: 'Separando a leitura com IA da validação determinística.',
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
      en: 'Background & Setup',
      pt: 'Origem & Setup',
    },
    legenda: {
      en: 'From Caculé (BA) and electrical ops to automation & applied AI.',
      pt: 'De Caculé (BA) e operações elétricas à automação e IA aplicada.',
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
      en: 'Field Photo OCR Audit',
      pt: 'Auditoria OCR em Campo',
    },
    legenda: {
      en: 'Reading 2,000+ pruned-tree measurement stamps (~R$ 200k at Sirtec).',
      pt: 'Leitura de 2.000+ fotos de poda com marca d’água (~R$ 200 mil na Sirtec).',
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
      en: 'Automated Eval Checks',
      pt: 'Testes Automáticos de IA',
    },
    legenda: {
      en: 'CI checks ensuring 0% false auto-approval across 16 reference cases.',
      pt: 'CI garantindo 0% de aprovação automática indevida em 16 casos de referência.',
    },
    categoria: 'visual-data',
    categoria_label: { en: 'VISUAL / DATA', pt: 'VISUAL / DADOS' },
    destaque_home: true,
    proporcao_grid: '1x1',
    midia: { tipo: 'component', visual: 'latency-chart' },
    link_opcional: '/projetos/agentic-doc-triage',
  },
  {
    id: 'MSC.06',
    codigo: 'EXP.03',
    titulo: {
      en: 'Human Review Routing',
      pt: 'Roteamento para Revisão Humana',
    },
    legenda: {
      en: 'Sending uncertain extractions to a review queue instead of guessing.',
      pt: 'Enviando extrações duvidosas para revisão em vez de chutar.',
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
      en: 'Production Checklist',
      pt: 'Checklist de Produção',
    },
    legenda: {
      en: 'Basic checks before putting any AI workflow into daily use.',
      pt: 'Checagens básicas antes de colocar qualquer fluxo de IA no dia a dia.',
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
