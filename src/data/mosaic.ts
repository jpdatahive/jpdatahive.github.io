import type { MosaicItem, PersonalPhotoItem } from './types';

/**
 * PERSONAL PHOTO REEL — Everyday snapshots
 */
export const personalPhotos: PersonalPhotoItem[] = [
  {
    id: 'FRM.01',
    frame: '01',
    src: '/assets/photos/01-workstation-hyprland.jpg',
    tag: { en: 'WORKSTATION', pt: 'WORKSTATION' },
    titulo: {
      en: 'CachyOS + Hyprland',
      pt: 'CachyOS + Hyprland',
    },
    legenda: {
      en: 'Neovim, tiling WM, and notebook.',
      pt: 'Neovim, tiling WM e caderno.',
    },
    alt: {
      en: 'Workstation monitor running Linux tiling window manager with Neovim, keyboard, and notebook on wooden desk.',
      pt: 'Monitor rodando Linux com tiling window manager e Neovim, teclado e caderno sobre mesa de madeira.',
    },
  },
  {
    id: 'FRM.02',
    frame: '02',
    src: '/assets/photos/02-notebook-draft.jpg',
    tag: { en: 'SKETCHES', pt: 'RASCUNHOS' },
    titulo: {
      en: 'Notebook Drafts',
      pt: 'Rascunhos no Caderno',
    },
    legenda: {
      en: 'Logo sketches and color palette on paper.',
      pt: 'Esboços da logo e paleta de cores no papel.',
    },
    alt: {
      en: 'Open notebook showing handwritten portfolio notes, JP logo sketches, and hex color codes.',
      pt: 'Caderno aberto com anotações do portfólio, esboços da logo JP e códigos de cores.',
    },
  },
  {
    id: 'FRM.03',
    frame: '03',
    src: '/assets/photos/03-desk-cat-music.jpg',
    tag: { en: 'DESK & MUSIC', pt: 'MESA & MÚSICA' },
    titulo: {
      en: 'Desk & Music',
      pt: 'Mesa & Música',
    },
    legenda: {
      en: 'Cat, notebook, and music on screen.',
      pt: 'Gato, caderno e música na tela.',
    },
    alt: {
      en: 'White cat sitting on wooden desk next to keyboard and monitor playing music.',
      pt: 'Gato branco sentado na mesa de madeira ao lado do teclado e monitor com música.',
    },
  },
  {
    id: 'FRM.04',
    frame: '04',
    src: '/assets/photos/04-reading-cat-nap.jpg',
    tag: { en: 'PAUSE', pt: 'PAUSA' },
    titulo: {
      en: 'Book & Keyboard',
      pt: 'Livro & Teclado',
    },
    legenda: {
      en: 'Cat asleep on the keyboard.',
      pt: 'Gato dormindo sobre o teclado.',
    },
    alt: {
      en: 'Black and white cat sleeping with head on keyboard atop the book A Tormenta de Espadas.',
      pt: 'Gato frajola dormindo com a cabeça apoiada no teclado sobre o livro A Tormenta de Espadas.',
    },
  },
  {
    id: 'FRM.05',
    frame: '05',
    src: '/assets/photos/05-pizza-wine-night.jpg',
    tag: { en: 'OFF-SCREEN', pt: 'FORA DA TELA' },
    titulo: {
      en: 'Pizza & Wine',
      pt: 'Pizza & Vinho',
    },
    legenda: {
      en: 'Artisanal pizza and red wine.',
      pt: 'Pizza artesanal e vinho tinto.',
    },
    alt: {
      en: 'Two artisanal pizzas and two glasses of red wine on a wooden table.',
      pt: 'Duas pizzas artesanais e duas taças de vinho tinto sobre mesa de madeira.',
    },
  },
  {
    id: 'FRM.06',
    frame: '06',
    src: '/assets/photos/06-bookshelf.jpg',
    tag: { en: 'BOOKSHELF', pt: 'ESTANTE' },
    titulo: {
      en: 'Bookshelf',
      pt: 'Estante',
    },
    legenda: {
      en: 'Fiction, sci-fi, and ML books.',
      pt: 'Ficção, sci-fi e livros de ML.',
    },
    alt: {
      en: 'Bookshelf with fiction, sci-fi, philosophy, and machine learning books.',
      pt: 'Estante com livros de ficção, ficção científica, filosofia e aprendizado de máquina.',
    },
  },
];

/**
 * MODULAR MOSAIC REGISTRY — Unified Artifacts Grid
 * 4 featured tiles on Home form a crisp 3x2 rectangle (2x1 + 1x2 + 1x1 + 1x1 = 6 cells).
 * All 6 items on /mosaico form a crisp 3x3 rectangle (6 + 3 = 9 cells).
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
    id: 'MSC.05',
    codigo: 'NOW.01',
    titulo: {
      en: 'Off-Screen & Setup',
      pt: 'Rotina & Setup',
    },
    legenda: {
      en: 'Workstation, notebook drafts, cats, books.',
      pt: 'Workstation, caderno, gatos e livros.',
    },
    categoria: 'references',
    categoria_label: { en: 'PERSONAL · 06', pt: 'PESSOAL · 06' },
    destaque_home: true,
    proporcao_grid: '1x2',
    midia: { tipo: 'component', visual: 'photo-reel' },
    link_opcional: '/mosaico',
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
      en: 'CI running 72 pytest tests + 16 synthetic eval cases (offline, no live LLM call) with 0% false auto-approval.',
      pt: 'CI rodando 72 testes pytest + 16 casos de avaliação sintéticos (sem chamada real a LLM) com 0% de aprovação indevida.',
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
