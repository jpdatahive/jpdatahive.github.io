import type { MosaicItem, PersonalPhotoItem } from './types';

/**
 * PERSONAL PHOTO REEL — Everyday snapshots ("a bit of what matters now")
 */
export const personalPhotos: PersonalPhotoItem[] = [
  {
    id: 'FRM.01',
    frame: '01',
    src: '/assets/photos/01-workstation-hyprland.jpg',
    tag: { en: 'CRAFT & SETUP', pt: 'SETUP & CÓDIGO' },
    titulo: {
      en: 'Workstation · CachyOS + Hyprland',
      pt: 'Estação de Trabalho · CachyOS + Hyprland',
    },
    legenda: {
      en: 'Daily environment: Neovim, tiling window manager, notebook sketches, and this portfolio side by side.',
      pt: 'Ambiente do dia a dia: Neovim, tiling window manager, caderno de rascunhos e este portfólio lado a lado.',
    },
    alt: {
      en: 'Workstation monitor running Linux tiling window manager with Neovim and portfolio page, keyboard and sketch notebook on wooden desk.',
      pt: 'Monitor rodando Linux com tiling window manager, Neovim e página do portfólio, teclado e caderno de rascunhos sobre mesa de madeira.',
    },
  },
  {
    id: 'FRM.02',
    frame: '02',
    src: '/assets/photos/02-notebook-draft.jpg',
    tag: { en: 'PAPER FIRST', pt: 'NO PAPEL' },
    titulo: {
      en: 'Notebook Sketches · Visual Identity',
      pt: 'Rascunhos no Caderno · Identidade Visual',
    },
    legenda: {
      en: 'Before writing a single line of CSS: logo studies, the five-color palette, and notes on paper.',
      pt: 'Antes da primeira linha de CSS: estudos do monograma JP, a paleta de cinco cores e anotações à mão.',
    },
    alt: {
      en: 'Open notebook showing handwritten portfolio draft, JP logo sketches, and hex color palette notes beside a pen and keyboard.',
      pt: 'Caderno aberto mostrando rascunho manuscrito do portfólio, esboços da logo JP e códigos hex da paleta de cores ao lado de caneta e teclado.',
    },
  },
  {
    id: 'FRM.03',
    frame: '03',
    src: '/assets/photos/03-desk-cat-music.jpg',
    tag: { en: 'DAILY COMPANY', pt: 'COMPANHIA DIÁRIA' },
    titulo: {
      en: 'Desk Guard · Music & Late Sessions',
      pt: 'Companhia na Mesa · Música & Foco',
    },
    legenda: {
      en: 'White cat supervising the screen while music plays in the background.',
      pt: 'Gato branco supervisionando a tela enquanto a trilha sonora toca ao fundo.',
    },
    alt: {
      en: 'White long-haired cat sitting on wooden desk looking at monitor playing music, beside sketch notebook and keyboard.',
      pt: 'Gato branco peludo sentado na mesa de madeira olhando para o monitor com música tocando, ao lado do caderno e teclado.',
    },
  },
  {
    id: 'FRM.04',
    frame: '04',
    src: '/assets/photos/04-reading-cat-nap.jpg',
    tag: { en: 'READING & PAUSE', pt: 'LEITURA & PAUSA' },
    titulo: {
      en: 'Unreachable Keyboard · Slow Reading',
      pt: 'Teclado Interditado · Leitura',
    },
    legenda: {
      en: 'When the cat decides work is over and falls asleep over A Tormenta de Espadas and the keyboard.',
      pt: 'Quando o gato decide que o expediente acabou e dorme sobre A Tormenta de Espadas e o teclado.',
    },
    alt: {
      en: 'Black and white tuxedo cat sleeping with head resting on keyboard atop the book A Tormenta de Espadas beside a laptop.',
      pt: 'Gato frajola dormindo com a cabeça apoiada no teclado sobre o livro A Tormenta de Espadas ao lado do notebook.',
    },
  },
  {
    id: 'FRM.05',
    frame: '05',
    src: '/assets/photos/05-pizza-wine-night.jpg',
    tag: { en: 'OFF-SCREEN', pt: 'FORA DA TELA' },
    titulo: {
      en: 'Good Food & Good Company',
      pt: 'Boa Mesa & Boa Companhia',
    },
    legenda: {
      en: 'Artisanal pizza, red wine, and unhurried evenings away from the monitor.',
      pt: 'Pizza artesanal, vinho tinto e noites sem pressa longe do monitor.',
    },
    alt: {
      en: 'Two artisanal Neapolitan pizzas and two glasses of red wine served on a rustic wooden table.',
      pt: 'Duas pizzas napolitanas artesanais e duas taças de vinho tinto servidas sobre mesa rústica de madeira.',
    },
  },
];

/**
 * MODULAR MOSAIC REGISTRY — Technical Artifacts + Personal Signal
 * 4 featured tiles on Home form a crisp 3x2 bento rectangle (2x1 + 1x2 + 1x1 + 1x1 = 6 cells).
 * All 7 items browsable & filterable on /mosaico.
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
      en: 'Frames · What Matters Now',
      pt: 'Frames · O Que Importa Agora',
    },
    legenda: {
      en: 'Setup, notebook drafts, cats on the desk, reading, and evenings off-screen.',
      pt: 'Setup, rascunhos no caderno, gatos na mesa, leitura e noites fora da tela.',
    },
    categoria: 'references',
    categoria_label: { en: 'PERSONAL · 05', pt: 'PESSOAL · 05' },
    destaque_home: true,
    proporcao_grid: '1x2',
    midia: { tipo: 'component', visual: 'photo-reel' },
    link_opcional: '/mosaico#frames',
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
    destaque_home: false,
    proporcao_grid: '1x1',
    midia: { tipo: 'component', visual: 'personal-dossier' },
    link_opcional: '/sobre',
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
