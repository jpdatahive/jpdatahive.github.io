export interface LocalizedText {
  en: string;
  pt: string;
}

export interface ProjectMetric {
  valor: string | LocalizedText;
  rotulo: LocalizedText;
}

export interface ProjectMethodology {
  amostra: LocalizedText;
  dataset: LocalizedText;
  trade_offs: LocalizedText[];
  limitacoes: LocalizedText[];
}

export interface ProjectMediaPlaceholder {
  titulo: LocalizedText;
  instrucao: LocalizedText;
  /** Caminho esperado em public/, ex.: '/assets/projects/bees-app.png' (usado como EN Light quando houver variantes) */
  asset_path: string;
  /** Variante dark EN opcional */
  asset_path_dark?: string;
  /** Variante light PT-BR opcional */
  asset_path_pt?: string;
  /** Variante dark PT-BR opcional */
  asset_path_pt_dark?: string;
  /** Marque true quando colocar a imagem real em public/ */
  disponivel: boolean;
  alt?: LocalizedText;
}

export interface ProjectArchitectureDiagram {
  /** Caminho para versão light EN (opcional) */
  light?: string;
  /** Caminho para versão dark EN (ou versão única) */
  dark: string;
  /** Caminho para versão light PT-BR (opcional) */
  ptLight?: string;
  /** Caminho para versão dark PT-BR (opcional) */
  ptDark?: string;
  alt: LocalizedText;
  caption?: LocalizedText;
}

export interface ProjectStudySection {
  contexto: LocalizedText;
  fronteira_deterministica: LocalizedText[];
  fronteira_ia: LocalizedText[];
  diagrama_ascii: string;
  diagrama_svg?: ProjectArchitectureDiagram;
  resultados: ProjectMetric[];
  metodologia_eval?: ProjectMethodology;
  midia?: ProjectMediaPlaceholder;
  licoes: LocalizedText[];
}

/**
 * Modular Project Slot — supports both real client production case studies
 * (`origem: 'production'`) and open-source benchmark systems (`origem: 'benchmark'`).
 */
export interface ProjectItem {
  id: string;
  slug: string;
  origem: 'production' | 'benchmark';
  cliente?: string;
  titulo: LocalizedText;
  destaque_home: boolean;
  ano: string;
  domain: LocalizedText;
  signal: 'green' | 'red' | 'ink' | 'gray';
  status: LocalizedText;
  trilha: 'production' | 'applied-ai' | 'decision-ml';
  trilha_label: LocalizedText;
  tags: string[];
  problema: LocalizedText;
  arquitetura: LocalizedText;
  metrica: LocalizedText;
  metrica_destaque: LocalizedText;
  metrica_label_1: LocalizedText;
  metrica_val_1: string | LocalizedText;
  metrica_label_2: LocalizedText;
  metrica_val_2: string | LocalizedText;
  links: {
    github?: string;
    /** true quando o código é privado sob NDA corporativo */
    codigo_nda?: boolean;
    estudo_ou_demo?: string;
    demo_externa?: string;
  };
  estudo: ProjectStudySection;
}

export type MosaicCategory = 'experiments' | 'visual-data' | 'references' | 'field-notes';
export type MosaicGridSpan = '1x1' | '2x1' | '1x2' | '2x2';

export interface MosaicItem {
  id: string;
  codigo: string;
  titulo: LocalizedText;
  legenda: LocalizedText;
  categoria: MosaicCategory;
  categoria_label: LocalizedText;
  destaque_home: boolean;
  proporcao_grid: MosaicGridSpan;
  midia:
    | {
        tipo: 'component';
        visual:
          | 'pipeline-flow'
          | 'personal-dossier'
          | 'ocr-matrix'
          | 'telemetry-grid'
          | 'decision-tree'
          | 'latency-chart'
          | 'photo-reel';
      }
    | { tipo: 'image'; src: string; alt: LocalizedText; tone?: 'editorial' | 'raw' };
  link_opcional?: string;
}

export interface PersonalPhotoItem {
  id: string;
  frame: string;
  src: string;
  tag: LocalizedText;
  titulo: LocalizedText;
  legenda: LocalizedText;
  alt: LocalizedText;
}

export interface TimelineEntry {
  periodo: LocalizedText;
  atual?: boolean;
  cargo: LocalizedText;
  escopo?: LocalizedText;
  organizacao: string;
  local: LocalizedText;
  resumo: LocalizedText;
  destaques: LocalizedText[];
  estudo_slug?: string;
  destaque_home: boolean;
}

export interface StackGroup {
  codigo: string;
  titulo: LocalizedText;
  itens: string[];
}

export interface BookItem {
  titulo: LocalizedText;
  autor: string;
}

export interface PersonalSpecRow {
  rotulo: LocalizedText;
  valor: LocalizedText;
}

export interface PersonalProfile {
  lendoAgora: BookItem[];
  lidos: BookItem[];
  interesses: LocalizedText[];
  notasPessoais: PersonalSpecRow[];
}

export interface TestimonialItem {
  id: string;
  quote: LocalizedText;
  autor: string;
  cargo: LocalizedText;
  empresa: string;
  linkedin?: string;
}
