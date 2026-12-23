import type { LocalizedText } from './types';

export interface ThesisPrinciple {
  codigo: string;
  titulo: LocalizedText;
  resumo: LocalizedText;
  detalhe: LocalizedText;
}

export interface ImpactStat {
  valor: string | LocalizedText;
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
    en: 'Why deterministic workflows are essential to bringing AI into daily operations.',
    pt: 'A importância de fluxos determinísticos na adoção da Inteligência Artificial no dia a dia.',
  } as LocalizedText,

  positioning: {
    en: "AI models are great at dealing with messy inputs — scanned PDFs, field photos, unstructured text — because they are flexible. Traditional code is great at math, business rules, and data integrity because it is exact. Putting AI into daily work fails when we ask one to do the other's job.",
    pt: 'Modelos de IA são ótimos para lidar com entradas bagunçadas — PDFs variados, fotos de campo, texto livre — porque têm flexibilidade. Código tradicional é ótimo para cálculos, validações e regras de negócio porque tem exatidão. Levar IA para o dia a dia falha quando pedimos a um que faça o papel do outro.',
  } as LocalizedText,

  principles: [
    {
      codigo: '01',
      titulo: {
        en: 'Rules for what must be exact',
        pt: 'Regras para o que precisa ser exato',
      },
      resumo: {
        en: 'Validations, totals, IDs, and database queries stay in deterministic code — never left to a prompt.',
        pt: 'Validações, cálculos, CNPJs e consultas em banco ficam em código previsível — nunca na mão de um prompt.',
      },
      detalhe: {
        en: 'Code enforces exact checks and protects production tables before anything is saved or exported.',
        pt: 'O código garante verificações exatas e protege os dados em produção antes de qualquer gravação ou exportação.',
      },
    },
    {
      codigo: '02',
      titulo: {
        en: 'AI only where it removes real friction',
        pt: 'IA só onde tira atrito de verdade',
      },
      resumo: {
        en: 'Use models to read messy PDFs and unstructured text; skip AI completely when a clean script or web app solves the problem faster.',
        pt: 'Usar modelos para interpretar PDFs e textos variados; dispensar IA quando um script ou app simples resolve mais rápido e sem risco.',
      },
      detalhe: {
        en: 'The best tool is the simplest one that solves the bottleneck reliably.',
        pt: 'A melhor ferramenta é a mais simples que resolve o gargalo com confiabilidade.',
      },
    },
    {
      codigo: '03',
      titulo: {
        en: 'Human review as part of the flow',
        pt: 'Revisão humana como parte do fluxo',
      },
      resumo: {
        en: "Operations teams don't need 100% blind automation — they need zero silent errors and a fast way to review exceptions.",
        pt: 'A operação não precisa de 100% de automação às cegas — precisa de zero erros silenciosos e um jeito rápido de revisar exceções.',
      },
      detalhe: {
        en: 'Routing uncertain cases to a clear review queue keeps people in control and builds daily trust.',
        pt: 'Enviar casos duvidosos para uma fila clara de revisão mantém o time no controle e gera confiança no dia a dia.',
      },
    },
  ] as ThesisPrinciple[],

  impactStats: [
    {
      valor: '~R$ 200k',
      rotulo: { en: 'Billing Recovered (OCR)', pt: 'Recuperados em Auditoria' },
      detalhe: { en: 'Sirtec · One-Off Audit', pt: 'Sirtec · Auditoria Pontual' },
    },
    {
      valor: { en: '1 → 1000s', pt: '1 → milhares' },
      rotulo: { en: 'Bulk CNPJ Lookups', pt: 'Consultas em Lote' },
      detalhe: { en: 'Enterprise B2B · Daily Use', pt: 'Operação B2B · Uso Diário' },
    },
    {
      valor: { en: '~40h / mo', pt: '~40h / mês' },
      rotulo: { en: 'Team Hours Saved', pt: 'Horas Salvas (Equipe)' },
      detalhe: { en: 'Energy Utility · Playwright', pt: 'Setor Elétrico · Playwright' },
    },
    {
      valor: { en: '4 in 16m', pt: '4 em 16m' },
      rotulo: { en: 'Promotions', pt: 'Promoções' },
      detalhe: { en: 'PCP → Innovation', pt: 'PCP → Inovação' },
    },
  ] as ImpactStat[],

  manifestoParagraphs: [
    {
      en: 'Working directly with operations teams at NTT DATA (global B2B and energy utility clients) and Sirtec taught me a simple rule: teams adopt tools they can trust. A single silent error in a billing spreadsheet or ERP upload is enough for everyone to go back to doing it by hand.',
      pt: 'Trabalhando próximo à operação na NTT DATA (clientes corporativos de B2B e energia) e na Sirtec, aprendi algo simples: as pessoas só adotam ferramentas em que confiam. Basta um único erro silencioso em uma planilha financeira ou carga de sistema para o time voltar a fazer tudo manualmente.',
    },
    {
      en: 'That is why I design systems with clear boundaries. First, solve everything that can be solved with clean SQL, scripts, or browser automation — no AI needed. When unstructured data genuinely requires AI, isolate the model to reading and extracting, and let tested code validate, route, and ask a human whenever something looks off.',
      pt: 'Por isso, desenho sistemas com papéis bem definidos. Primeiro, resolvo tudo o que dá com SQL limpo, scripts ou automação — sem usar IA onde não precisa. Quando o dado desestruturado realmente exige IA, deixo o modelo apenas ler e extrair, enquanto código testado valida, decide o caminho e chama um humano sempre que algo foge do esperado.',
    },
  ] as LocalizedText[],

  decisionMatrix: [
    {
      dimensao: { en: 'Reading Inputs', pt: 'Leitura de Dados' },
      deterministico: { en: 'Structured files (CSV, Excel, APIs)', pt: 'Arquivos estruturados (CSV, Excel, APIs)' },
      ia_aplicada: { en: 'Messy PDFs, photos, free text', pt: 'PDFs variados, fotos, texto livre' },
    },
    {
      dimensao: { en: 'Business Rules & Math', pt: 'Regras & Cálculos' },
      deterministico: { en: 'Totals, contracts, ID checks, pricing', pt: 'Totais, contratos, validação de CNPJ, valores' },
      ia_aplicada: { en: 'Never delegated to AI — only flags issues', pt: 'Nunca delegado à IA — apenas sinaliza dúvidas' },
    },
    {
      dimensao: { en: 'Exceptions & Errors', pt: 'Exceções & Erros' },
      deterministico: { en: 'Clear logs, retries, schema checks', pt: 'Logs claros, tentativas limitadas, validação' },
      ia_aplicada: { en: 'Routes uncertain cases to human review', pt: 'Envia casos duvidosos para revisão humana' },
    },
    {
      dimensao: { en: 'Routine Automation', pt: 'Rotinas Diárias' },
      deterministico: { en: 'SQL apps, Playwright scripts, dashboards', pt: 'Apps SQL, scripts Playwright, dashboards' },
      ia_aplicada: { en: "Only added when inputs aren't standardized", pt: 'Usada apenas quando a entrada não tem padrão' },
    },
  ] as DecisionRow[],

  /**
   * Published Field Notes — direct, readable engineering essays.
   */
  fieldNotes: [
    {
      codigo: 'NOTE.01',
      data: { en: 'PUBLISHED · 2026', pt: 'PUBLICADO · 2026' },
      tempoLeitura: { en: '3 MIN READ', pt: '3 MIN DE LEITURA' },
      titulo: {
        en: 'Why Deterministic Flows Make AI Work in Daily Operations',
        pt: 'Por que fluxos determinísticos fazem a IA funcionar no dia a dia',
      },
      resumo: {
        en: 'Asking an LLM to validate tax IDs or totals quietly breaks trust. Here is the 3-step pattern I use to keep AI useful without risking production data.',
        pt: 'Pedir a um LLM para conferir CNPJ ou somar notas gera erros silenciosos que destroem a confiança do time. Veja o padrão em 3 etapas que uso para unir IA e regras fixas.',
      },
      tags: ['APPLIED AI', 'DETERMINISM', 'HITL'],
      corpo: [
        {
          en: 'Most AI document demos fail in real operations for one simple reason: they ask a probabilistic model to do exact accounting work. A single swapped digit in a CNPJ or a line-item sum off by R$ 0.40 is enough for a finance team to lose trust and go back to manual spreadsheets.',
          pt: 'A maioria das demos de IA falha em operações reais por um motivo simples: pede a um modelo probabilístico para fazer trabalho exato de conferência. Basta um dígito trocado em um CNPJ ou uma soma fora por R$ 0,40 para o financeiro perder a confiança e voltar para as planilhas manuais.',
        },
        {
          en: 'The pattern I use separates the two jobs cleanly into three steps. First, traditional code prepares the input and blocks duplicates. Second, the AI model handles only the flexible part: reading messy supplier PDFs with varying layouts and extracting candidate fields. Third, deterministic code takes back control — validating CNPJ check digits, checking line-item math, and matching against real vendor and SKU tables.',
          pt: 'O padrão que utilizo separa os dois papéis em três etapas simples. Primeiro, código tradicional prepara o arquivo e bloqueia duplicidades. Segundo, a IA entra apenas na parte flexível: ler PDFs variados de fornecedores e extrair os campos candidatos. Terceiro, o código determinístico retoma o controle — validando o CNPJ, conferindo as somas e cruzando com os cadastros reais de fornecedores e SKUs.',
        },
        {
          en: 'Whenever a check fails, the system allows at most one guided retry. If anything still looks off, it routes the document straight to a human review screen with the exact discrepancy highlighted. Operations teams do not demand 100% blind automation — they demand zero silent errors and a fast way to handle exceptions.',
          pt: 'Sempre que uma validação falha, o fluxo permite no máximo uma nova tentativa guiada. Se a divergência continuar, o documento vai direto para uma fila de revisão humana com o erro destacado. Times operacionais não exigem 100% de automação às cegas — exigem zero erros silenciosos e agilidade para tratar exceções.',
        },
      ],
      snippet: `def route_extracted_invoice(payload: InvoiceCandidate, attempt: int = 1) -> RouteDecision:
    errors = []
    if not validate_cnpj_mod11(payload.vendor_cnpj):
        errors.append("INVALID_CNPJ")
    if not erp_contract_is_active(payload.vendor_cnpj, payload.issue_date):
        errors.append("CONTRACT_INACTIVE_OR_MISSING")
    if abs(sum(i.total for i in payload.items) - payload.grand_total) > Decimal("0.01"):
        errors.append("LINE_TOTAL_MISMATCH")

    if not errors:
        return RouteDecision(status="AUTO_APPROVED", payload=payload)
    if attempt < MAX_RETRIES:  # MAX_RETRIES = 1
        return RouteDecision(status="RETRY_WITH_FEEDBACK", errors=errors)
    return RouteDecision(status="NEEDS_HUMAN_REVIEW", errors=errors)`,
    },
  ] as PublishedFieldNote[],
};
