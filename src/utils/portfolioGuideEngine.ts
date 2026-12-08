import { content, ProjectModel } from '../content.ts';

export type PortfolioSectionId = 'inicio' | 'sobre' | 'insights' | 'projetos' | 'contato';

export const CV_FILE_URL =
  '/assets/aistudio/Analista_de_Opera__es_Guilherme_Scardazi.docx_1201ecf3.pdf';
export const CV_DOWNLOAD_FILENAME = 'Curriculo_Guilherme_Scardazi.pdf';

export type GuideTopic =
  | 'greeting'
  | 'overview'
  | 'experience_time'
  | 'trajectory'
  | 'problems_solved'
  | 'hiring'
  | 'experience_rais'
  | 'experience_fesqua'
  | 'ml_senai'
  | 'projects'
  | 'project_detail'
  | 'hard_skills'
  | 'soft_skills'
  | 'languages_education'
  | 'cv_confirm'
  | 'cv_declined'
  | 'cv'
  | 'contact'
  | 'thanks'
  | 'fallback';

export type GuideAction =
  | { type: 'scroll'; label: string; target: PortfolioSectionId }
  | { type: 'project'; label: string; slug: string }
  | { type: 'copy_email'; label: string }
  | { type: 'download_cv'; label: string; url: string; fileName: string }
  | { type: 'external'; label: string; url: string };

export interface GuideMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  actions?: GuideAction[];
  suggestions?: string[];
}

export interface GuideConversationState {
  lastTopic: GuideTopic | null;
  askedTopics: GuideTopic[];
  turnCount: number;
  awaitingCvConfirmation?: boolean;
}

export interface SectionContextMeta {
  label: string;
  nudgeTitle: string;
  nudgeActionPrompt: string;
  drawerHint: string;
  initialSuggestions: string[];
}

function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function cleanTemplateText(text: string): string {
  return text
    .replace(/\[PREENCHER:\s*([^\]]+)\]/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function getUsableField(raw: string): string | null {
  const cleaned = cleanTemplateText(raw);
  if (
    /^(descricao sucinta|o gargalo exato|abordagem metodologica|resultado mensuravel|resumo objetivo|evidencia mensuravel)/i.test(
      normalizeText(cleaned)
    )
  ) {
    return null;
  }
  return cleaned;
}

export function getSectionContextMeta(
  section: PortfolioSectionId,
  activeProject: ProjectModel | null
): SectionContextMeta {
  if (activeProject) {
    const cleanTitle = cleanTemplateText(activeProject.title);
    return {
      label: 'Caso de estudo',
      nudgeTitle: 'Quer um resumo deste projeto, do problema resolvido e dos métodos aplicados?',
      nudgeActionPrompt: `Resuma este projeto: ${cleanTitle}`,
      drawerHint: `Lendo caso · ${activeProject.nature}`,
      initialSuggestions: [
        'Qual problema este projeto resolve?',
        'Quais ferramentas foram usadas aqui?',
        'Qual é a trajetória do Guilherme?',
      ],
    };
  }

  switch (section) {
    case 'sobre':
      return {
        label: 'Sobre & Skills',
        nudgeTitle: 'Quer conhecer a trajetória do Guilherme e os problemas que ele resolve na operação?',
        nudgeActionPrompt: 'Conte a trajetória do Guilherme e quais problemas ele resolve',
        drawerHint: 'Seção Sobre · Trajetória e competências',
        initialSuggestions: [
          'Qual é a trajetória profissional dele?',
          'Quais problemas o Guilherme resolve?',
          'Como foi o projeto de Machine Learning?',
        ],
      };
    case 'insights':
      return {
        label: 'Insights',
        nudgeTitle: 'Quer explorar os projetos ou conversar sobre a trajetória do Guilherme?',
        nudgeActionPrompt: 'Qual é a trajetória do Guilherme e os projetos do portfólio?',
        drawerHint: 'Seção Insights · Publicações compartilhadas',
        initialSuggestions: [
          'Qual é a trajetória do Guilherme?',
          'Quais problemas ele resolve?',
          'Quais são os projetos do portfólio?',
        ],
      };
    case 'projetos':
      return {
        label: 'Projetos',
        nudgeTitle: 'Quer um resumo dos projetos do portfólio e do problema que cada um resolve?',
        nudgeActionPrompt: 'Quais são os projetos do portfólio e que problemas eles resolvem?',
        drawerHint: 'Seção Projetos · Casos do portfólio',
        initialSuggestions: [
          'Quais são os projetos do portfólio?',
          'Quais problemas ele resolve na prática?',
          'Como falar com o Guilherme?',
        ],
      };
    case 'contato':
      return {
        label: 'Contato',
        nudgeTitle: 'Posso resumir o perfil do Guilherme ou facilitar o contato direto por e-mail e LinkedIn.',
        nudgeActionPrompt: 'Como posso entrar em contato com o Guilherme?',
        drawerHint: 'Seção Contato · Canais diretos',
        initialSuggestions: [
          'Quais são os canais de contato?',
          'Resuma trajetória e projetos dele',
          'Quais problemas ele resolve?',
        ],
      };
    default:
      return {
        label: 'Início',
        nudgeTitle: 'Quer conhecer a trajetória, os problemas que o Guilherme resolve e os projetos do portfólio?',
        nudgeActionPrompt: 'Qual é o foco do portfólio, a trajetória e os projetos do Guilherme?',
        drawerHint: 'Guia do Portfólio · Trajetória, problemas e projetos',
        initialSuggestions: [
          'Qual é a trajetória do Guilherme?',
          'Quais problemas ele resolve?',
          'Quais são os projetos do portfólio?',
        ],
      };
  }
}

export function buildWelcomeMessage(
  section: PortfolioSectionId,
  activeProject: ProjectModel | null
): GuideMessage {
  const ctx = getSectionContextMeta(section, activeProject);
  const greetingLine = activeProject
    ? `Olá! Sou o guia do portfólio de Guilherme Scardazi. Você está vendo o caso "${cleanTemplateText(activeProject.title)}".`
    : 'Olá! Sou o guia do portfólio de Guilherme Scardazi. Este portfólio apresenta sua trajetória entre Operações, Logística e Dados, os problemas operacionais que ele resolve e os projetos desenvolvidos ao longo dessa jornada.';

  return {
    id: 'welcome',
    role: 'assistant',
    text: `${greetingLine}\n\nEscolha uma das perguntas abaixo ou digite sua dúvida sobre o portfólio:`,
    suggestions: ctx.initialSuggestions,
  };
}

function pickNextSuggestions(
  topic: GuideTopic,
  askedTopics: GuideTopic[]
): string[] {
  const pool: { topic: GuideTopic; label: string }[] = [
    { topic: 'trajectory', label: 'Qual é a trajetória profissional dele?' },
    { topic: 'problems_solved', label: 'Quais problemas o Guilherme resolve?' },
    { topic: 'projects', label: 'Quais são os projetos do portfólio?' },
    { topic: 'ml_senai', label: 'Como foi o modelo preditivo de 500 máquinas?' },
    { topic: 'experience_rais', label: 'O que ele fez na RAIS SilimaQ?' },
    { topic: 'hard_skills', label: 'Quais são as Hard e Soft Skills?' },
    { topic: 'contact', label: 'Como entrar em contato direto?' },
  ];

  const filtered = pool.filter(
    (item) => item.topic !== topic && !askedTopics.includes(item.topic)
  );
  const source = filtered.length >= 3 ? filtered : pool.filter((item) => item.topic !== topic);
  return source.slice(0, 3).map((s) => s.label);
}

function findMatchingProject(normQuery: string, activeProject: ProjectModel | null): ProjectModel | null {
  if (/(este projeto|este caso|esse projeto|esse caso|aqui|atual)/.test(normQuery) && activeProject) {
    return activeProject;
  }
  const items = content.projectsSection.items;
  if (/(fluxo|pedido|ciclo|retrabalho|primeiro|\bprojeto 1\b|\bcaso 1\b)/.test(normQuery)) return items[0] ?? null;
  if (/(auditoria|conciliacao|financeir|divergencia|segundo|\bprojeto 2\b|\bcaso 2\b)/.test(normQuery)) return items[1] ?? null;
  if (/(sla|suporte|chamado|fila|monitoramento|capacidade|terceiro|\bprojeto 3\b|\bcaso 3\b)/.test(normQuery)) return items[2] ?? null;
  return null;
}

function detectIntent(
  norm: string,
  state: GuideConversationState,
  currentSection: PortfolioSectionId,
  activeProject: ProjectModel | null
): { topic: GuideTopic; matchedProject: ProjectModel | null } {
  // Referência direta a um caso específico ou ao projeto atual
  const matchedProject = findMatchingProject(norm, activeProject);
  if (
    matchedProject &&
    (/(este projeto|este caso|esse projeto|esse caso|detalhe|gargalo|ferramenta|resuma este|primeiro|segundo|terceiro|\bprojeto [123]\b|\bcaso [123]\b)/.test(norm) ||
      /(fluxo|conciliacao|auditoria|sla)/.test(norm))
  ) {
    return { topic: 'project_detail', matchedProject };
  }

  // Continuidade natural ("me fale mais", "aprofunde", "e os projetos?")
  if (/^(fale mais|me fale mais|conte mais|aprofunde|e ai|como assim|detalhe isso|explique melhor)\b/.test(norm)) {
    if (state.lastTopic === 'overview') return { topic: 'trajectory', matchedProject: null };
    if (state.lastTopic === 'trajectory') return { topic: 'problems_solved', matchedProject: null };
    if (state.lastTopic === 'problems_solved') return { topic: 'projects', matchedProject: null };
    if (state.lastTopic === 'projects') return { topic: 'ml_senai', matchedProject: null };
    if (state.lastTopic === 'ml_senai') return { topic: 'experience_rais', matchedProject: null };
    if (state.lastTopic === 'experience_rais') return { topic: 'experience_fesqua', matchedProject: null };
    if (state.lastTopic === 'hard_skills') return { topic: 'soft_skills', matchedProject: null };
  }

  // Resposta à pergunta condicional sobre o CV ("Você gostaria de ver o CV de Guilherme?")
  if (state.awaitingCvConfirmation) {
    if (
      /^(sim|s\b|quero|quero sim|claro|pode|pode mostrar|mostrar|manda|envia|com certeza|ok|yes|gostaria|aceito|pode ser|ver)\b/.test(
        norm
      )
    ) {
      return { topic: 'cv', matchedProject: null };
    }

    if (/^(nao|agora nao|depois|obrigado|dispenso|no|nem|talvez depois)\b/.test(norm)) {
      return { topic: 'cv_declined', matchedProject: null };
    }
  }

  // Pergunta direta sobre Currículo / CV / Download PDF -> abre condicional de confirmação primeiro
  if (/(curriculo|curriculum|\bcv\b|resume|pdf|baixar|download)/.test(norm)) {
    return { topic: 'cv_confirm', matchedProject: null };
  }

  // Formação acadêmica (UNIP) e Idiomas do CV
  if (/(unip|faculdade|graduacao|comercio exterior|idioma|idiomas|ingles|espanhol|italiano)/.test(norm)) {
    return { topic: 'languages_education', matchedProject: null };
  }

  // Contato e canais
  if (/(contato|email|e-mail|linkedin|falar com|conversar|mensagem|chamar|whatsapp|telefone)/.test(norm)) {
    return { topic: 'contact', matchedProject: null };
  }

  // Problemas que resolve / dores operacionais / soluções
  if (
    /(quais problemas|que problema|problemas.*resolv|problema.*resolv|o que.*resolve|dores|gargalo|soluc|como ajuda|como resolve|beneficio)/.test(norm) &&
    !/(soft skill|resolucao de problemas)/.test(norm)
  ) {
    return { topic: 'problems_solved', matchedProject: null };
  }

  // Tempo de experiência / quando entrou no cargo / vivência prática
  if (
    /(tempo de experienc|quanto tempo|quantos anos|quantos meses|desde quando|quando entrou|quando comecou|inicio no cargo|tempo de atuacao|tempo na area|qual.*experiencia|tem experiencia|sobre.*vivencia|vivencia profissional)/.test(
      norm
    )
  ) {
    return { topic: 'experience_time', matchedProject: null };
  }

  // Trajetória / experiência profissional / histórico
  if (/(trajetoria|historia|carreira|experienc|jornada|caminhada|onde trabalhou|passagem|vivencia)/.test(norm)) {
    return { topic: 'trajectory', matchedProject: null };
  }

  // RAIS SilimaQ
  if (/(rais|silimaq|stimeq|recebimento|expedicao|triagem|avaria|rotina)/.test(norm)) {
    return { topic: 'experience_rais', matchedProject: null };
  }

  // FESQUA 2026
  if (/(fesqua|evento|vidro|colagem|movimentacao)/.test(norm)) {
    return { topic: 'experience_fesqua', matchedProject: null };
  }

  // Machine Learning / Python / SENAI / 500 máquinas
  if (/(python|machine learning|ml|senai|preditivo|500|maquina|risco|corretiva|preventiva|operacoes_maquinas|modelo|curso|formacao|estudo)/.test(norm)) {
    return { topic: 'ml_senai', matchedProject: null };
  }

  // Projetos em geral
  if (/(projeto|projetos|case|cases|caso|casos|portfolio|portifolio|desenvolveu|mostre os)/.test(norm)) {
    return { topic: 'projects', matchedProject: null };
  }

  // Hard Skills
  if (/(hard skill|habilidade tecnica|competencia tecnica|ferramenta|kpi|indicador|padronizacao|stack|tecnologia)/.test(norm)) {
    return { topic: 'hard_skills', matchedProject: null };
  }

  // Soft Skills
  if (/(soft skill|comportamental|trabalho em equipe|organizacao|planejamento|resolucao de problema|pensamento analitico|adaptabilidade|perfil pessoal)/.test(norm)) {
    return { topic: 'soft_skills', matchedProject: null };
  }

  // Recrutamento / Contratação / Objetivo / Diferencial
  if (/(contratar|vaga|recrutador|diferencial|por que|objetivo|futuro|meta|automacao|disponibilidade|area|setor|atua)/.test(norm)) {
    return { topic: 'hiring', matchedProject: null };
  }

  // Visão geral / Quem é / Foco do portfólio
  if (/(quem e|guilherme|scardazi|resum|sobre|foco|apresent|perfil|ajuda|voce faz)/.test(norm)) {
    return { topic: 'overview', matchedProject: null };
  }

  // Agradecimento / Despedida
  if (/^(obrigad|valeu|show|perfeito|excelente|otimo|legal|tchau|ate mais)/.test(norm)) {
    return { topic: 'thanks', matchedProject: null };
  }

  // Saudação simples
  if (/^(oi|ola|ol[aá]|bom dia|boa tarde|boa noite|hey|e ai|tudo bem|td bem)/.test(norm)) {
    return { topic: 'greeting', matchedProject: null };
  }

  // Competências de forma ampla
  if (/(skill|competencia|habilidade)/.test(norm)) {
    return { topic: 'hard_skills', matchedProject: null };
  }

  // Mensagem curta na seção de contato
  if (currentSection === 'contato' && norm.length < 25) {
    return { topic: 'contact', matchedProject: null };
  }

  return { topic: 'fallback', matchedProject: null };
}

export function generatePortfolioGuideReply(
  userInput: string,
  state: GuideConversationState,
  currentSection: PortfolioSectionId,
  activeProject: ProjectModel | null
): {
  reply: Omit<GuideMessage, 'id' | 'role'>;
  nextState: GuideConversationState;
} {
  const norm = normalizeText(userInput);
  const { topic, matchedProject } = detectIntent(norm, state, currentSection, activeProject);
  const askedTopics = state.askedTopics.includes(topic)
    ? state.askedTopics
    : [...state.askedTopics, topic];

  const nextState: GuideConversationState = {
    lastTopic: topic,
    askedTopics,
    turnCount: state.turnCount + 1,
    awaitingCvConfirmation: topic === 'cv_confirm',
  };

  const { aboutSection, projectsSection, contactSection } = content;
  const email = contactSection.emailAddress;

  switch (topic) {
    case 'greeting': {
      const ctxHint =
        currentSection === 'projetos'
          ? 'Você está na seção de Projetos — posso explicar os repositórios práticos no GitHub e como eles resolvem gargalos operacionais.'
          : currentSection === 'sobre'
          ? 'Você está na seção Sobre — posso detalhar a trajetória na RAIS SilimaQ, na FESQUA 2026, os estudos no SENAI e as competências.'
          : currentSection === 'contato'
          ? 'Você já está na área de Contato — posso copiar o e-mail dele ou resumir sua trajetória e projetos.'
          : 'Posso apresentar a trajetória do Guilherme, os problemas operacionais que ele resolve e os projetos deste portfólio.';

      return {
        nextState,
        reply: {
          text: `Olá! Tudo ótimo por aqui. ${ctxHint}\n\nPor onde você quer começar?`,
          suggestions: pickNextSuggestions('greeting', askedTopics),
        },
      };
    }

    case 'overview': {
      return {
        nextState,
        reply: {
          text:
            'O foco deste portfólio é mostrar três pilares da atuação do Guilherme Scardazi:\n\n' +
            '1. Trajetória prática: atuação na interface entre Operações, Logística e Análise de Dados (RAIS SilimaQ, FESQUA 2026 e estudos no SENAI).\n' +
            '2. Problemas que resolve: destravar rotinas críticas, organizar recebimento e expedição de ativos, monitorar KPIs, agilizar triagem técnica e priorizar manutenção preventiva com dados.\n' +
            '3. Vitrine técnica no GitHub: repositórios práticos de automação industrial, análise de dados, controle de KPIs logísticos e simulação de falhas em equipamentos.',
          actions: [
            { type: 'scroll', label: 'Ver Sobre & Trajetória', target: 'sobre' },
            { type: 'scroll', label: 'Ir para Projetos', target: 'projetos' },
          ],
          suggestions: pickNextSuggestions('overview', askedTopics),
        },
      };
    }

    case 'experience_time': {
      return {
        nextState,
        reply: {
          text:
            'Guilherme entrou no cargo atual de Analista de Operações Júnior na RAIS SilimaQ em novembro de 2025, acumulando desde então uma vivência prática intensa na operação do dia a dia e em campo:\n\n' +
            '• Operação e logística (RAIS SilimaQ — desde novembro de 2025): gestão de fluxos internos, recebimento e expedição de ativos, padronização de rotinas críticas, monitoramento de KPIs operacionais e triagem técnica direta com clientes em relatos de avarias de máquinas.\n' +
            '• Vivência em campo (FESQUA 2026): apoio à logística de transporte e movimentação de equipamentos industriais de alta tecnologia para colagem de vidro junto às equipes técnicas e operacionais.\n' +
            '• Vivência analítica e técnica (SENAI + projetos próprios): unindo a prática operacional aos estudos, desenvolveu em Python o projeto "Operações_máquinas" para prever riscos de manutenção corretiva em 500 equipamentos, além de trabalhar com Excel, SQL, Power BI e automação.',
          actions: [{ type: 'scroll', label: 'Ver seção Sobre', target: 'sobre' }],
          suggestions: pickNextSuggestions('experience_time', askedTopics),
        },
      };
    }

    case 'trajectory': {
      return {
        nextState,
        reply: {
          text:
            'A trajetória do Guilherme combina vivência direta de operação com evolução técnica em dados:\n\n' +
            '• Operação e processos (RAIS SilimaQ — desde novembro de 2025): atuação como Analista de Operações Júnior no acompanhamento de fluxos internos, recebimento e expedição de ativos, monitoramento de KPIs, padronização de rotinas críticas e contato direto com clientes para triagem técnica de avarias em máquinas.\n' +
            '• Logística em campo (FESQUA 2026): apoio à logística de transporte e movimentação de equipamentos de alta tecnologia para colagem de vidro, trabalhando junto a equipes técnicas e operacionais.\n' +
            '• Dados e Machine Learning (SENAI): unindo a prática operacional aos estudos, desenvolveu um modelo preditivo em Python para ranquear o risco de manutenção corretiva em 500 equipamentos.\n' +
            '• Objetivo atual: consolidar a carreira em automação e análise de dados aplicadas a processos industriais e logísticos.',
          actions: [{ type: 'scroll', label: 'Ler seção Sobre', target: 'sobre' }],
          suggestions: pickNextSuggestions('trajectory', askedTopics),
        },
      };
    }

    case 'problems_solved': {
      return {
        nextState,
        reply: {
          text:
            'O Guilherme atua justamente onde falhas de rotina, falta de visibilidade ou dados dispersos travam a operação. Na prática, ele ajuda a resolver:\n\n' +
            '• Rotinas críticas sem padrão: organiza fluxos internos, recebimento, expedição e movimentação de ativos para dar consistência operacional.\n' +
            '• Falta de controle por indicadores: acompanha KPIs operacionais para identificar gargalos e apoiar decisões mais rápidas.\n' +
            '• Demora no atendimento técnico: realiza triagem estruturada junto a clientes em relatos de avarias de máquinas para agilizar a resolução.\n' +
            '• Manutenção reativa e sem prioridade: aplica análise de dados e Machine Learning (como no modelo de 500 equipamentos) para ranquear riscos e priorizar ações preventivas.\n' +
            '• Gargalos de fluxo, conciliação e filas de SLA: temas dos casos estruturados na seção Projetos.',
          actions: [
            { type: 'scroll', label: 'Ver Projetos', target: 'projetos' },
            { type: 'scroll', label: 'Ver Competências', target: 'sobre' },
          ],
          suggestions: pickNextSuggestions('problems_solved', askedTopics),
        },
      };
    }

    case 'hiring': {
      return {
        nextState,
        reply: {
          text:
            'O diferencial do Guilherme está em unir experiência real de operação logística e atendimento técnico com análise de dados aplicada:\n\n' +
            '• Entende a dor do dia a dia operacional porque já atuou no recebimento, expedição, padronização de rotinas e suporte em eventos como a FESQUA 2026.\n' +
            '• Traduz dados e indicadores (KPIs) em decisões práticas, usando Python e estruturação de processos para reduzir retrabalho e antecipar riscos.\n\n' +
            'Ele está disponível para posições estratégicas em Operações, Logística, Automação e Análise de Dados.',
          actions: [
            { type: 'scroll', label: 'Ir para Contato', target: 'contato' },
            { type: 'copy_email', label: 'Copiar e-mail' },
          ],
          suggestions: pickNextSuggestions('hiring', askedTopics),
        },
      };
    }

    case 'experience_rais': {
      return {
        nextState,
        reply: {
          text:
            'Na RAIS SilimaQ, onde entrou em novembro de 2025 como Analista de Operações Júnior, o trabalho do Guilherme é focado em manter os fluxos operacionais organizados e previsíveis:\n\n' +
            '• Fluxos e ativos: acompanhamento interno, recebimento, expedição e controle de movimentação.\n' +
            '• Rotinas e KPIs: padronização de processos e monitoramento de indicadores operacionais.\n' +
            '• Triagem técnica: contato direto com clientes quando há relato de avarias em máquinas, coletando informações-chave para acelerar o atendimento.',
          actions: [{ type: 'scroll', label: 'Ver na seção Sobre', target: 'sobre' }],
          suggestions: pickNextSuggestions('experience_rais', askedTopics),
        },
      };
    }

    case 'experience_fesqua': {
      return {
        nextState,
        reply: {
          text:
            'Na FESQUA 2026, o Guilherme apoiou a logística de transporte e movimentação de equipamentos industriais de alta tecnologia para colagem de vidro.\n\n' +
            'Foi uma atuação direta ao lado das equipes técnicas e operacionais para assegurar a continuidade da operação durante todo o evento.',
          actions: [{ type: 'scroll', label: 'Ver na seção Sobre', target: 'sobre' }],
          suggestions: pickNextSuggestions('experience_fesqua', askedTopics),
        },
      };
    }

    case 'ml_senai': {
      return {
        nextState,
        reply: {
          text:
            'Unindo a vivência operacional aos estudos no curso do SENAI, o Guilherme criou o projeto "Operações_máquinas" em Python.\n\n' +
            '• Problema tratado: como priorizar a manutenção preventiva em vez de apenas reagir a falhas.\n' +
            '• Solução técnica: tratamento de dados em uma base de 500 equipamentos ao longo de 2 anos e treinamento de um modelo preditivo de Machine Learning para ranquear o risco de manutenção corretiva.\n' +
            '• Valor para a operação: apoia a tomada de decisão mostrando quais máquinas exigem atenção prioritária.',
          actions: [{ type: 'scroll', label: 'Ver em Sobre & Hard Skills', target: 'sobre' }],
          suggestions: pickNextSuggestions('ml_senai', askedTopics),
        },
      };
    }

    case 'projects': {
      const { showcase } = projectsSection;
      const techStack = showcase.technologies.join(' · ');

      return {
        nextState,
        reply: {
          text:
            `Na seção Projetos está a vitrine técnica do Guilherme no GitHub: "${showcase.title}"\n\n` +
            `${showcase.description}\n\n` +
            `• Tecnologias e frentes: ${techStack}\n` +
            '• Destaque prático: projeto "Operações_máquinas" em Python (modelo preditivo de risco de manutenção para 500 equipamentos, desenvolvido unindo a prática operacional aos estudos no SENAI).',
          actions: [
            { type: 'external', label: showcase.ctaText, url: showcase.githubUrl },
            { type: 'scroll', label: 'Ir para Projetos', target: 'projetos' },
          ],
          suggestions: pickNextSuggestions('projects', askedTopics),
        },
      };
    }

    case 'project_detail': {
      const target = matchedProject ?? projectsSection.items[0];
      const title = cleanTemplateText(target.title);
      const overview = getUsableField(target.caseStudy.contextAndProblem.overview);
      const bottleneck = getUsableField(target.caseStudy.contextAndProblem.operationalBottleneck);
      const method = getUsableField(target.caseStudy.methodAndExecution.methodology);
      const result = getUsableField(target.shortResult);
      const tools = target.tools.map(cleanTemplateText).join(' · ');

      const detailLines = [
        overview ? `• Contexto: ${overview}` : null,
        bottleneck ? `• Problema que resolve: ${bottleneck}` : null,
        method ? `• Como foi estruturado: ${method}` : null,
        result ? `• Foco de entrega: ${result}` : null,
        `• Ferramentas: ${tools}`,
      ].filter(Boolean);

      const githubHref =
        target.githubUrl && /^https?:\/\//i.test(target.githubUrl)
          ? target.githubUrl
          : null;

      return {
        nextState,
        reply: {
          text:
            `Projeto: ${title} (${target.nature})\n\n` +
            `${detailLines.join('\n')}\n\n` +
            (githubHref
              ? 'Você pode acessar o repositório diretamente no GitHub pelo botão abaixo.'
              : 'Você pode abrir o caso completo abaixo para conferir todos os detalhes na página.'),
          actions: githubHref
            ? [{ type: 'external', label: 'Ver projeto no GitHub', url: githubHref }]
            : [{ type: 'project', label: 'Abrir caso completo', slug: target.slug }],
          suggestions: pickNextSuggestions('project_detail', askedTopics),
        },
      };
    }

    case 'hard_skills': {
      const skillsList = aboutSection.hardSkills.items
        .map((s) => `• ${s.name} — ${s.context}`)
        .join('\n');

      return {
        nextState,
        reply: {
          text:
            `As Hard Skills do Guilherme conectam gestão operacional, logística e análise de dados:\n\n${skillsList}`,
          actions: [{ type: 'scroll', label: 'Ver Hard Skills na página', target: 'sobre' }],
          suggestions: pickNextSuggestions('hard_skills', askedTopics),
        },
      };
    }

    case 'soft_skills': {
      const softList = aboutSection.softSkills.items
        .map((s) => `• ${s.name} — ${s.context}`)
        .join('\n');

      return {
        nextState,
        reply: {
          text:
            `As Soft Skills do Guilherme vêm comprovadas em situações reais de operação e eventos:\n\n${softList}`,
          actions: [{ type: 'scroll', label: 'Ver Soft Skills na página', target: 'sobre' }],
          suggestions: pickNextSuggestions('soft_skills', askedTopics),
        },
      };
    }

    case 'languages_education': {
      return {
        nextState,
        reply: {
          text:
            'Sobre a formação e os idiomas do Guilherme:\n\n' +
            '• Formação acadêmica: Gestão de Comércio Exterior pela UNIP – Universidade Paulista (2020 – 2021), somada aos estudos técnicos no SENAI.\n' +
            '• Idiomas: Inglês (B2), Espanhol (A2) e Italiano (A2).\n' +
            '• Ferramentas técnicas: Excel (Avançado), Python (Intermediário), Power BI (Intermediário), SQL (Básico), Engenharia de Prompt, AI Studio e Antigravity (Avançado).',
          actions: [{ type: 'scroll', label: 'Ver seção Sobre', target: 'sobre' }],
          suggestions: pickNextSuggestions('languages_education', askedTopics),
        },
      };
    }

    case 'cv_confirm': {
      return {
        nextState,
        reply: {
          text: 'Você quer saber sobre o CV do Guilherme e acessá-lo para visualização/download?',
          suggestions: ['Sim', 'Não'],
        },
      };
    }

    case 'cv_declined': {
      return {
        nextState,
        reply: {
          text: 'Sem problemas! Se quiser conhecer mais sobre a trajetória, os projetos ou formas de contato do Guilherme, é só escolher abaixo.',
          suggestions: pickNextSuggestions('cv_declined', askedTopics),
        },
      };
    }

    case 'cv': {
      return {
        nextState,
        reply: {
          text:
            'Aqui está um resumo do currículo do Guilherme Scardazi:\n\n' +
            '• Cargo atual: Analista de Operações Júnior na Rais e SilimaQ (novembro de 2025 – Atualmente)\n' +
            '• Formação: Gestão de Comércio Exterior na UNIP (2020 – 2021) + estudos técnicos no SENAI\n' +
            '• Ferramentas: Excel (Avançado), Python (Intermediário), Power BI (Intermediário), SQL (Básico) e automação com IA\n' +
            '• Idiomas: Inglês (B2), Espanhol (A2) e Italiano (A2)\n\n' +
            'Clique no botão abaixo para baixar o CV completo em PDF.',
          actions: [
            {
              type: 'download_cv',
              label: 'Baixar CV (PDF)',
              url: CV_FILE_URL,
              fileName: CV_DOWNLOAD_FILENAME,
            },
            { type: 'scroll', label: 'Ver seção Contato', target: 'contato' },
          ],
          suggestions: pickNextSuggestions('cv', askedTopics),
        },
      };
    }

    case 'contact': {
      return {
        nextState,
        reply: {
          text:
            'Você pode falar diretamente com o Guilherme pelos canais do portfólio:\n\n' +
            `• E-mail: ${email}\n` +
            `• LinkedIn: ${contactSection.linkedinUrl}\n\n` +
            'Você pode copiar o e-mail ou abrir o LinkedIn pelos botões abaixo.',
          actions: [
            { type: 'copy_email', label: 'Copiar e-mail' },
            { type: 'external', label: 'Abrir LinkedIn', url: contactSection.linkedinUrl },
          ],
          suggestions: pickNextSuggestions('contact', askedTopics),
        },
      };
    }

    case 'thanks': {
      return {
        nextState,
        reply: {
          text:
            'Por nada! Se quiser revisar a trajetória, os projetos ou entrar em contato com o Guilherme, estou por aqui.',
          actions: [
            { type: 'copy_email', label: 'Copiar e-mail' },
            { type: 'scroll', label: 'Ir para Contato', target: 'contato' },
          ],
          suggestions: [
            'Qual é a trajetória do Guilherme?',
            'Quais problemas ele resolve?',
            'Quais são os projetos do portfólio?',
          ],
        },
      };
    }

    default: {
      return {
        nextState,
        reply: {
          text:
            'Sou o guia do portfólio de Guilherme Scardazi e respondo sobre o que está publicado aqui:\n\n' +
            '• Trajetória: atuação na RAIS SilimaQ, logística na FESQUA 2026 e estudos no SENAI\n' +
            '• Problemas que resolve: rotinas críticas, gargalos de fluxo, monitoramento de KPIs, triagem técnica e priorização preventiva com dados\n' +
            '• Projetos do portfólio: vitrine técnica no GitHub (Python, SQL, Power BI, Análise de Dados e Automação) e modelo preditivo em Python para 500 equipamentos\n' +
            '• Contato direto por e-mail e LinkedIn',
          actions: [
            { type: 'scroll', label: 'Ver Sobre & Trajetória', target: 'sobre' },
            { type: 'scroll', label: 'Ir para Projetos', target: 'projetos' },
          ],
          suggestions: pickNextSuggestions('fallback', askedTopics),
        },
      };
    }
  }
}
