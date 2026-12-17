import type { LocalizedText } from './types';

export interface ThesisPrinciple {
  codigo: string;
  titulo: LocalizedText;
  resumo: LocalizedText;
  detalhe: LocalizedText;
}

export interface ImpactStat {
  valor: string;
  rotulo: LocalizedText;
  detalhe: LocalizedText;
}

export interface DecisionRow {
  dimensao: LocalizedText;
  deterministico: LocalizedText;
  ia_aplicada: LocalizedText;
}

export interface PublishedFieldNote {
  codigo: string;
  data: LocalizedText;
  tempoLeitura: LocalizedText;
  titulo: LocalizedText;
  resumo: LocalizedText;
  tags: string[];
  corpo: LocalizedText[];
  snippet?: string;
}

export const thesis = {
  byline: {
    en: 'João Pedro Araújo Bonfim — Forward Deployed Engineer · Applied AI, Automations & Data Apps',
    pt: 'João Pedro Araújo Bonfim — Forward Deployed Engineer · IA Aplicada, Automações & Data Apps',
  } as LocalizedText,

  positioning: {
    en: 'Operational AI works best when engineering stays close to the people running the process. Real inputs arrive unstructured — PDFs, field photos, repetitive manual lookups — so the goal is straightforward: keep deterministic rules for what must be exact, and apply AI carefully where unstructured data creates real friction.',
    pt: 'IA operacional funciona melhor quando a engenharia permanece próxima de quem conduz o processo. As entradas reais chegam desestruturadas — PDFs, fotos de campo, consultas repetitivas — por isso a abordagem é direta: manter regras determinísticas para o que precisa ser exato e aplicar IA onde dados não estruturados geram atrito real.',
  } as LocalizedText,

  principles: [
    {
      codigo: '01',
      titulo: {
        en: 'Deterministic Core, Bounded AI',
        pt: 'Núcleo Determinístico, IA Delimitada',
      },
      resumo: {
        en: 'CNPJ mod-11 checks, contract lookups, schemas, and cost rules live in tested code rather than prompts.',
        pt: 'Validações de CNPJ (mód. 11), contratos ERP, schemas e regras de custo ficam em código testado, não em prompts.',
      },
      detalhe: {
        en: 'Models handle messy extraction and synthesis at the edge, while strict schemas, validation rules, and reversible Human-in-the-Loop review protect downstream data.',
        pt: 'Modelos lidam com extração e síntese na borda não estruturada, enquanto schemas estritos, regras de validação e revisão Human-in-the-Loop protegem os dados principais.',
      },
    },
    {
      codigo: '02',
      titulo: {
        en: 'Built With Ops for Daily Adoption',
        pt: 'Construído com a Operação para Uso Diário',
      },
      resumo: {
        en: 'Clear, focused tools — like a self-service Databricks App — earn trust faster than complex black boxes.',
        pt: 'Ferramentas focadas e claras — como um Databricks App self-service — ganham confiança mais rápido que caixas-pretas complexas.',
      },
      detalhe: {
        en: 'Sitting alongside analysts and field teams helps uncover edge cases early, shaping workflows that fit real deadlines and existing ERPs.',
        pt: 'Trabalhar junto a analistas e equipes de campo ajuda a descobrir casos de exceção cedo, moldando fluxos compatíveis com prazos reais e ERPs existentes.',
      },
    },
    {
      codigo: '03',
      titulo: {
        en: 'Measured Impact & Automated Evals',
        pt: 'Impacto Medido & Evals Automatizados',
      },
      resumo: {
        en: 'Every AI step is paired with grounded citations, reproducible eval suites, and clear business metrics.',
        pt: 'Cada etapa de IA é acompanhada de citações verificáveis, suítes de avaliação reproduzíveis e métricas claras de negócio.',
      },
      detalhe: {
        en: 'Whether calibrating maintenance thresholds against DEC/FEC penalties or gating ERP exports against false auto-approvals, automated checks make reliability repeatable.',
        pt: 'Seja calibrando limiares de manutenção frente a multas DEC/FEC ou blindando exportações ERP contra falsos auto-approves, verificações automáticas tornam a confiabilidade repetível.',
      },
    },
  ] as ThesisPrinciple[],

  impactStats: [
    {
      valor: '~R$ 200k',
      rotulo: { en: 'Audited OCR Recovery', pt: 'Economia Auditada (OCR)' },
      detalhe: { en: 'Sirtec · Production', pt: 'Sirtec · Produção' },
    },
    {
      valor: '1 → 1000s',
      rotulo: { en: 'Self-Service Batch Scale', pt: 'Escala Self-Service em Lote' },
      detalhe: { en: 'AB InBev (BEES) · Daily Use', pt: 'AB InBev (BEES) · Uso Diário' },
    },
    {
      valor: '~40h / mo',
      rotulo: { en: 'Ops Hours Reclaimed', pt: 'Horas Operacionais Salvas' },
      detalhe: { en: 'Enel · Playwright Pipelines', pt: 'Enel · Pipelines Playwright' },
    },
    {
      valor: '4 in 16m',
      rotulo: { en: 'Rapid Promotions', pt: 'Promoções em 16 Meses' },
      detalhe: { en: 'PCP → Innovation II', pt: 'PCP → Inovação II' },
    },
  ] as ImpactStat[],

  manifestoParagraphs: [
    {
      en: 'Over the last 3+ years collaborating with enterprise operations teams (AB InBev / BEES, Enel, and Sirtec), I have seen a consistent pattern: reliable outcomes come from combining domain understanding, disciplined data modeling, and pragmatic automation.',
      pt: 'Nos últimos 3+ anos colaborando com equipes operacionais (AB InBev / BEES, Enel e Sirtec), observei um padrão consistente: resultados confiáveis vêm da combinação de entendimento do domínio, modelagem de dados disciplinada e automação pragmática.',
    },
    {
      en: 'Whether recovering ~R$ 200k through an OCR audit over field photos, turning single-record lookups into batch Databricks Apps, or gating document triage behind deterministic checks, the focus stays on practical value that holds up after launch.',
      pt: 'Seja recuperando ~R$ 200 mil em uma auditoria OCR sobre fotos de campo, transformando consultas 1 a 1 em Databricks Apps em lote ou protegendo triagens documentais com validações determinísticas, o foco permanece em valor prático que se sustenta após a entrega.',
    },
  ] as LocalizedText[],

  decisionMatrix: [
    {
      dimensao: { en: 'Input Parsing', pt: 'Leitura de Entradas' },
      deterministico: { en: 'CSV, EDI, typed APIs, CNPJ mod-11 checks', pt: 'CSV, EDI, APIs tipadas, validação CNPJ mód. 11' },
      ia_aplicada: { en: 'Invoices, watermarked field photos, messy PDFs', pt: 'Notas fiscais, fotos com marca d’água, PDFs livres' },
    },
    {
      dimensao: { en: 'Business & Cost Logic', pt: 'Regras de Negócio & Custo' },
      deterministico: { en: 'ERP contract joins, ENRV, DEC/FEC thresholds', pt: 'Contratos ERP, ENRV, limiares DEC/FEC' },
      ia_aplicada: { en: 'Kept in code — AI only extracts and surfaces flags', pt: 'Mantido em código — IA apenas extrai e sinaliza exceções' },
    },
    {
      dimensao: { en: 'Knowledge Retrieval', pt: 'Consulta de Conhecimento' },
      deterministico: { en: 'BM25 exact code lookup, policy safety gates', pt: 'Busca exata BM25, policy safety gates' },
      ia_aplicada: { en: 'Hybrid RRF retrieval with grounded citations', pt: 'Busca híbrida RRF com citações verificáveis' },
    },
    {
      dimensao: { en: 'Production Safety', pt: 'Segurança em Produção' },
      deterministico: { en: 'Idempotent webhooks, circuit breakers, eval gates', pt: 'Webhooks idempotentes, circuit breakers, eval gates' },
      ia_aplicada: { en: 'Bounded self-correction + HITL review escalation', pt: 'Autocorreção limitada + fila de revisão HITL' },
    },
  ] as DecisionRow[],

  /**
   * Published Field Notes — real engineering essays (zero "Coming Soon" dead placeholders).
   * Add new PublishedFieldNote objects here as you write more essays.
   */
  fieldNotes: [
    {
      codigo: 'NOTE.01',
      data: { en: 'PUBLISHED · 2026', pt: 'PUBLICADO · 2026' },
      tempoLeitura: { en: '4 MIN READ', pt: '4 MIN DE LEITURA' },
      titulo: {
        en: 'The Deterministic Sandwich: Bounding Agentic Document Triage Behind Mod-11 & HITL Gates',
        pt: 'O Sanduíche Determinístico: Delimitando Triagem Agêntica com Validação Mód-11 & Filas HITL',
      },
      resumo: {
        en: 'Why asking an LLM to validate tax IDs or ERP totals fails quietly in production — and the 3-layer pattern that makes finance teams trust agentic automation.',
        pt: 'Por que pedir a um LLM para validar CNPJs ou totais de ERP falha silenciosamente em produção — e o padrão em 3 camadas que faz times financeiros confiarem em automação agêntica.',
      },
      tags: ['AGENTIC AI', 'HITL', 'EVALS'],
      corpo: [
        {
          en: 'Most document-automation demos fail the moment they meet real finance and operations teams. The failure mode is rarely dramatic; it is quiet drift: a transposed digit in a Brazilian CNPJ, a line-item sum off by R$ 0.40, or a vendor invoice matched against an expired contract. Once a single silent bad write reaches an ERP ledger, stakeholders lose trust and go back to manual spreadsheets.',
          pt: 'A maioria das demos de automação documental falha no instante em que encontra times reais de finanças e operações. O modo de falha raramente é dramático; é o desvio silencioso: um dígito trocado em um CNPJ, uma soma de itens fora por R$ 0,40 ou uma nota associada a um contrato vencido. Basta uma escrita incorreta silenciosa chegar ao ERP para os stakeholders perderem confiança e voltarem às planilhas manuais.',
        },
        {
          en: 'The pattern I use in production and reference systems is the Deterministic Sandwich: keep probabilistic models strictly in the middle layer (translating heterogeneous PDFs and OCR noise into candidate JSON), while wrapping both ends in tested deterministic code. Before extraction, normalize inputs and enforce idempotency keys. After extraction, run algorithmic validators (CNPJ mod-11 check digits, Pydantic schemas, arithmetic reconciliation, and exact SQL contract joins).',
          pt: 'O padrão que aplico em produção e nos sistemas de referência é o Sanduíche Determinístico: manter modelos probabilísticos estritamente na camada intermediária (traduzindo PDFs heterogêneos e ruído de OCR em JSON candidato), enquanto ambas as extremidades ficam protegidas por código determinístico testado. Antes da extração, normalize entradas e garanta chaves idempotentes. Depois da extração, execute validadores algorítmicos (dígitos verificadores de CNPJ mód. 11, schemas Pydantic, conciliação aritmética e joins SQL exatos de contrato).',
        },
        {
          en: 'Crucially, treat Human-in-the-Loop (HITL) escalation as a first-class state—not an error. If a validator rejects a payload, pass the structured error message back to the extractor with a strict retry cap (max=2). If it still fails, route the document with highlighted discrepancies straight into a review queue. Operations teams do not demand 100% automation; they demand 0% silent corruption and fast exception handling.',
          pt: 'Mais importante: trate o escalonamento Human-in-the-Loop (HITL) como estado de primeira classe — não como erro. Se um validador rejeitar o payload, devolva a mensagem estruturada de erro ao extrator com limite rígido de tentativas (max=2). Se ainda falhar, roteie o documento com as divergências destacadas direto para uma fila de revisão. Times operacionais não exigem 100% de automação; exigem 0% de corrupção silenciosa e triagem rápida de exceções.',
        },
      ],
      snippet: `def route_extracted_invoice(payload: InvoiceCandidate, attempt: int = 1) -> RouteDecision:
    errors = []
    if not validate_cnpj_mod11(payload.vendor_cnpj):
        errors.append("INVALID_CNPJ_MOD11")
    if not erp_contract_is_active(payload.vendor_cnpj, payload.issue_date):
        errors.append("CONTRACT_INACTIVE_OR_MISSING")
    if abs(sum(i.total for i in payload.items) - payload.grand_total) > Decimal("0.01"):
        errors.append("LINE_TOTAL_MISMATCH")

    if not errors:
        return RouteDecision(status="ERP_READY", payload=payload)
    if attempt < MAX_BOUNDED_RETRIES:  # MAX_BOUNDED_RETRIES = 2
        return RouteDecision(status="RETRY_WITH_FEEDBACK", errors=errors)
    return RouteDecision(status="HITL_REVIEW_QUEUE", errors=errors)`,
    },
  ] as PublishedFieldNote[],
};
