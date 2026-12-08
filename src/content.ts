/**
 * =============================================================================
 * PORTFÓLIO PROFISSIONAL - ARQUIVO CENTRAL DE CONTEÚDO (content.ts)
 * =============================================================================
 * 
 * TODO o conteúdo do site pode ser editado exclusivamente neste arquivo.
 * Não é necessário alterar componentes visuais para atualizar textos, links ou projetos.
 * 
 * Campos marcados com [PREENCHER: ...] aguardam seus dados reais.
 * Estrutura preparada para expansão bilíngue (pt / en) com entrega atual em 'pt'.
 */

import projectLogisticsFlowCover from './assets/images/project_logistics_flow_1795387297862.jpg';
import projectDataReconciliationCover from './assets/images/project_data_reconciliation_1795387297753.jpg';
import projectOperationsMonitoringCover from './assets/images/project_operations_monitoring_1795387298244.jpg';

export type ProjectNature = 
  | 'Projeto profissional (dados anonimizados)'
  | 'Estudo / simulação'
  | 'Projeto pessoal';

export interface ProjectModel {
  slug: string;
  nature: ProjectNature;
  coverImage?: string;
  coverAlt?: string;
  githubUrl?: string;
  title: string;
  shortResult: string;
  tools: string[];
  // Os 5 blocos da página detalhada do caso
  caseStudy: {
    // 1. Contexto e problema
    contextAndProblem: {
      overview: string;
      operationalBottleneck: string;
    };
    // 2. O que fiz e como (método e ferramentas)
    methodAndExecution: {
      methodology: string;
      steps: string[];
      toolsApplied: { name: string; purpose: string }[];
    };
    // 3. Resultado e evidência
    resultsAndEvidence: {
      summary: string;
      evidenceDescription: string;
      // Opcional: tabela estruturada se houver dados reais fornecidos pelo usuário
      metricsTable?: { header: [string, string]; rows: [string, string][] };
    };
    // 4. Limitações e aprendizados
    limitationsAndLearnings: {
      tradeoffs: string;
      learnings: string;
    };
    // 5. Fontes dos dados
    dataSources: {
      description: string;
      anonymizationNotice?: string;
    };
  };
}

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  description: string;
}

export interface CompetencyItem {
  name: string;
  context: string;
  evidence: string;
  type: 'professional' | 'project' | 'hybrid';
  typeLabel: string;
}

export interface CompetencyGroup {
  title: string;
  subtitle: string;
  note?: string;
  items: CompetencyItem[];
}

export interface InsightEmbedItem {
  id: string;
  embedSrc: string;
  title: string;
  height: number;
  postUrl?: string;
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  navigation: {
    home: string;
    insights: string;
    projects: string;
    about: string;
    contact: string;
    backToHome: string;
  };
  hero: {
    fullName: string;
    headline: string;
    subtitle: string;
    profilePhotoUrl?: string;
    profilePhotoAlt?: string;
    primaryButtonText: string;
    primaryButtonHref: string;
    secondaryButtonText: string;
    secondaryButtonHref: string;
  };
  insightsSection: {
    title: string;
    subtitle: string;
    items: InsightEmbedItem[];
  };
  projectsSection: {
    title: string;
    subtitle: string;
    readCaseStudyText: string;
    showcase: {
      badge: string;
      title: string;
      description: string;
      technologies: string[];
      ctaText: string;
      githubUrl: string;
      illustrationAlt: string;
    };
    items: ProjectModel[];
  };
  aboutSection: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    timeline?: TimelineItem[];
    linkedinFullProfileText?: string;
    linkedinUrl?: string;
    softSkills: CompetencyGroup;
    hardSkills: CompetencyGroup;
  };
  contactSection: {
    title: string;
    subtitle: string;
    ctaButtonText: string;
    ctaDescription: string;
    emailSubject: string;
    emailLabel: string;
    emailAddress: string;
    linkedinLabel: string;
    linkedinUrl: string;
    cvLabel?: string;
    cvFileUrl?: string;
  };
  footer: {
    copyrightText?: string;
    fullName?: string;
    areas?: string;
    tagline?: string;
  };
  notFound: {
    title: string;
    description: string;
    backHomeText: string;
  };
}

export const contentPT: PortfolioContent = {
  meta: {
    title: "Guilherme Scardazi | Operações, Logística e Manutenção",
    description: "Portfólio de Guilherme Scardazi. Transformo dados de operação em decisões estratégicas para os setores Logísticos e de manutenção. Métodos: Análise de Dados (Python), Modelagem de Risco de Falha e Padronização de Processos."
  },
  navigation: {
    home: "Início",
    insights: "Insights",
    projects: "Projetos",
    about: "Sobre",
    contact: "Contato",
    backToHome: "Voltar para início"
  },
  hero: {
    fullName: "Guilherme Scardazi",
    headline: "Transformo dados de operação em decisões estratégicas para os setores logísticos e de manutenção.",
    subtitle: "",
    profilePhotoUrl: "/assets/aistudio/guilherme-blend.png",
    profilePhotoAlt: "Fotografia de Guilherme Scardazi",
    primaryButtonText: "Ver projetos",
    primaryButtonHref: "https://github.com/Scardazii26",
    secondaryButtonText: "LinkedIn",
    secondaryButtonHref: "https://www.linkedin.com/in/guilhermescardazi"
  },
  insightsSection: {
    title: "Insights",
    subtitle: "Algumas de minhas publicações do Linkedin",
    items: [
      {
        id: "urn:li:ugcPost:7505021137836425216",
        embedSrc: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7505021137836425216?collapsed=1",
        title: "Publicação incorporada 1",
        height: 627,
        postUrl: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7505021137836425216/"
      },
      {
        id: "urn:li:share:7414460772216705024",
        embedSrc: "https://www.linkedin.com/embed/feed/update/urn:li:share:7414460772216705024?collapsed=1",
        title: "Publicação incorporada 2",
        height: 669,
        postUrl: "https://www.linkedin.com/feed/update/urn:li:share:7414460772216705024/"
      },
      {
        id: "urn:li:share:7371130882578886656",
        embedSrc: "https://www.linkedin.com/embed/feed/update/urn:li:share:7371130882578886656?collapsed=1",
        title: "Publicação incorporada 3",
        height: 669,
        postUrl: "https://www.linkedin.com/feed/update/urn:li:share:7371130882578886656/"
      }
    ]
  },
  projectsSection: {
    title: "Projetos",
    subtitle: "Casos práticos de resolução de gargalos operacionais e eficiência em processos.",
    readCaseStudyText: "Explorar repositórios completos",
    showcase: {
      badge: "VITRINE TÉCNICA • GITHUB",
      title: "Onde os processos viram código e dados.",
      description:
        "Acompanhe meus repositórios práticos de automação industrial, análise de dados e inteligência operacional — da simulação de falhas em equipamentos ao controle de KPIs logísticos.",
      technologies: ["Python", "SQL", "Power BI", "Análise de Dados", "Automação"],
      ctaText: "Explorar repositórios completos",
      githubUrl: "https://github.com/Scardazii26",
      illustrationAlt:
        "Ilustração técnica isométrica abstrata representando fluxos de dados, pipelines, gráficos analíticos e automação industrial"
    },
    items: [
      {
        slug: "otimizacao-fluxo-operacional",
        nature: "Projeto profissional (dados anonimizados)",
        coverImage: projectLogisticsFlowCover,
        coverAlt: "Ilustração de centro de operações logísticas com rotas de fluxo e monitoramento de pedidos",
        githubUrl: "https://github.com",
        // Título que já enuncia o problema
        title: "[PREENCHER: Redução de tempo de ciclo operacional e eliminação de retrabalho em processamento de pedidos]",
        // Uma linha de resultado
        shortResult: "[PREENCHER: Resultado mensurável em uma linha, ex: Redução de X dias no ciclo ponta a ponta sem aumento de headcount]",
        // Tags de ferramentas
        tools: ["[PREENCHER: SQL]", "[PREENCHER: Python]", "[PREENCHER: Metabase/Tableau]", "[PREENCHER: BPMN]"],
        caseStudy: {
          contextAndProblem: {
            overview: "[PREENCHER: Descrição sucinta do contexto operacional, equipe envolvida e cenário inicial antes da intervenção.]",
            operationalBottleneck: "[PREENCHER: O gargalo exato enfrentado: atrasos nas entregas, passagens de bastão manuais, falta de visibilidade do pipeline ou erros em planilha.]"
          },
          methodAndExecution: {
            methodology: "[PREENCHER: Abordagem metodológica aplicada (ex: Mapeamento de cadeia de valor, análise de Pareto de causa-raiz, padronização de rotinas).]",
            steps: [
              "[PREENCHER: Etapa 1 - Diagnóstico quantitativo e mapeamento dos pontos de atrito no fluxo]",
              "[PREENCHER: Etapa 2 - Desenho do novo processo e definição dos gatilhos automatizados]",
              "[PREENCHER: Etapa 3 - Implementação piloto com a operação e monitoramento de aderência]"
            ],
            toolsApplied: [
              {
                name: "[PREENCHER: Ferramenta 1, ex: SQL / PostgreSQL]",
                purpose: "[PREENCHER: Extração e cruzamento dos registros de timestamps de cada etapa do processo]"
              },
              {
                name: "[PREENCHER: Ferramenta 2, ex: Python]",
                purpose: "[PREENCHER: Tratamento de dados atípicos e automação da validação de regras de negócio]"
              },
              {
                name: "[PREENCHER: Ferramenta 3, ex: BPMN / Diagrama de Fluxo]",
                purpose: "[PREENCHER: Documentação clara das novas responsabilidades e passagens de bastão]"
              }
            ]
          },
          resultsAndEvidence: {
            summary: "[PREENCHER: Resumo objetivo do impacto após a implantação, mantendo estrita fidelidade aos fatos sem superlativos vazios.]",
            evidenceDescription: "[PREENCHER: Evidência mensurável observada nos relatórios de controle interno.]",
            metricsTable: {
              header: ["Indicador / Etapa", "Situação"],
              rows: [
                ["[PREENCHER: Tempo médio de processamento]", "[PREENCHER: Dado anterior vs. Dado atualizado]"],
                ["[PREENCHER: Taxa de pedidos com retrabalho]", "[PREENCHER: Dado anterior vs. Dado atualizado]"],
                ["[PREENCHER: Aderência ao SLA operacional]", "[PREENCHER: Dado anterior vs. Dado atualizado]"]
              ]
            }
          },
          limitationsAndLearnings: {
            tradeoffs: "[PREENCHER: Desafios técnicos ou operacionais encontrados, concessões necessárias e pontos onde o processo ainda requer atenção.]",
            learnings: "[PREENCHER: O que essa entrega revelou sobre gestão de mudança e sustentabilidade de processos operacionais.]"
          },
          dataSources: {
            description: "[PREENCHER: Registros extraídos do sistema interno de pedidos e relatórios transacionais.]",
            anonymizationNotice: "Dados anonimizados e normalizados em conformidade com políticas de confidencialidade comercial."
          }
        }
      },
      {
        slug: "reestruturacao-auditoria-conciliacao",
        nature: "Estudo / simulação",
        coverImage: projectDataReconciliationCover,
        coverAlt: "Ilustração de pipeline automatizado de auditoria e conciliação entre bases operacionais e financeiras",
        githubUrl: "https://github.com",
        // Título que já enuncia o problema
        title: "[PREENCHER: Automação e conciliação de divergências entre bases operacionais e financeiras]",
        // Uma linha de resultado
        shortResult: "[PREENCHER: Identificação sistemática de divergências com zero dependência de checagens manuais diárias]",
        // Tags de ferramentas
        tools: ["[PREENCHER: Python / Pandas]", "[PREENCHER: dbt]", "[PREENCHER: BigQuery]", "[PREENCHER: Looker]"],
        caseStudy: {
          contextAndProblem: {
            overview: "[PREENCHER: Simulação baseada em problema recorrente de incompatibilidade entre logs de transação e faturamento.]",
            operationalBottleneck: "[PREENCHER: Descompasso de dados entre sistemas ponta gerando horas semanais dedicadas a reconciliação manual em planilhas.]"
          },
          methodAndExecution: {
            methodology: "[PREENCHER: Construção de regras determinísticas de conciliação e criação de fila de triagem por prioridade de impacto.]",
            steps: [
              "[PREENCHER: Etapa 1 - Levantamento das regras de negócio e tipologia das falhas de sincronização]",
              "[PREENCHER: Etapa 2 - Elaboração do modelo de dados unificado com chaves primárias compostas]",
              "[PREENCHER: Etapa 3 - Criação de painel operacional de exceções para atuação direta da equipe]"
            ],
            toolsApplied: [
              {
                name: "[PREENCHER: Ferramenta 1, ex: Python]",
                purpose: "[PREENCHER: Script de ingestão e normalização de bases tabulares desestruturadas]"
              },
              {
                name: "[PREENCHER: Ferramenta 2, ex: BigQuery / SQL]",
                purpose: "[PREENCHER: Execução de joins pesados e regras de batimento diário com particionamento temporal]"
              }
            ]
          },
          resultsAndEvidence: {
            summary: "[PREENCHER: Resultado da simulação em ambiente controlado com volume de transações equivalente ao de escala real.]",
            evidenceDescription: "[PREENCHER: Redução do esforço de conferência de horas por dia para revisão apenas de exceções categorizadas.]",
            metricsTable: {
              header: ["Métrica Avaliada", "Resultado Simulado"],
              rows: [
                ["[PREENCHER: Tempo de detecção de anomalia]", "[PREENCHER: D-0 com alerta automático vs. D+3 em fechamento]"],
                ["[PREENCHER: Acurácia da correspondência]", "[PREENCHER: Percentual verificado no teste controlado]"]
              ]
            }
          },
          limitationsAndLearnings: {
            tradeoffs: "[PREENCHER: Casos em que dados externos chegam corrompidos exigem intervenção humana deliberada sem automação cega.]",
            learnings: "[PREENCHER: A importância de regras de exceção bem documentadas antes de automatizar fluxos críticos.]"
          },
          dataSources: {
            description: "[PREENCHER: Conjunto de dados sintéticos gerado para emular 100.000 eventos operacionais.]",
            anonymizationNotice: "Dados puramente sintéticos criados para finalidade de estudo técnico."
          }
        }
      },
      {
        slug: "painel-monitoramento-sla-suporte",
        nature: "Projeto pessoal",
        coverImage: projectOperationsMonitoringCover,
        coverAlt: "Ilustração de painel operacional para monitoramento de filas críticas e capacidade de atendimento",
        githubUrl: "https://github.com",
        // Título que já enuncia o problema
        title: "[PREENCHER: Sistema de visibilidade de gargalos e distribuição de capacidade de atendimento operacional]",
        // Uma linha de resultado
        shortResult: "[PREENCHER: Visibilidade em tempo real de filas críticas e previsibilidade de saturação da equipe]",
        // Tags de ferramentas
        tools: ["[PREENCHER: TypeScript]", "[PREENCHER: Tailwind CSS]", "[PREENCHER: REST API]", "[PREENCHER: DuckDB]"],
        caseStudy: {
          contextAndProblem: {
            overview: "[PREENCHER: Projeto desenvolvido para sanar a carência de painéis operacionais ágeis sem overhead de licenças caras.]",
            operationalBottleneck: "[PREENCHER: Gestores operacionais sem visão de acúmulo de chamados em tempo real, gerando estouros de SLA previsíveis.]"
          },
          methodAndExecution: {
            methodology: "[PREENCHER: Arquitetura local first com agregação em memória e visualização estrita por criticidade de prazo.]",
            steps: [
              "[PREENCHER: Etapa 1 - Modelagem dos estados de tickets e cálculo dinâmico de tempo restante para estouro de SLA]",
              "[PREENCHER: Etapa 2 - Interface focada em densidade de informação limpa, sem poluição de gráficos redundantes]",
              "[PREENCHER: Etapa 3 - Validação com usuários operacionais para simplificação de navegação e atalhos]"
            ],
            toolsApplied: [
              {
                name: "[PREENCHER: Ferramenta 1, ex: DuckDB / SQLite]",
                purpose: "[PREENCHER: Agregações analíticas instantâneas no lado cliente sem requisições pesadas a servidor]"
              },
              {
                name: "[PREENCHER: Ferramenta 2, ex: TypeScript]",
                purpose: "[PREENCHER: Tipagem rigorosa dos estados de chamados e garantia de integridade nas regras de transição]"
              }
            ]
          },
          resultsAndEvidence: {
            summary: "[PREENCHER: Ferramenta funcional de código aberto e demonstração prática de usabilidade orientada a decisões rápidas.]",
            evidenceDescription: "[PREENCHER: Tempo de resposta para triagem e redução do tempo de navegação entre tickets.]"
          },
          limitationsAndLearnings: {
            tradeoffs: "[PREENCHER: Decisão consciente de priorizar tabelas operacionais e listas priorizadas em vez de gráficos ornamentais.]",
            learnings: "[PREENCHER: Simplicidade visual acelera a tomada de decisão operacional mais do que painéis repletos de gráficos não-acionáveis.]"
          },
          dataSources: {
            description: "[PREENCHER: Logs de atendimento de repositórios públicos e dados de benchmark open-source.]"
          }
        }
      }
    ]
  },
  aboutSection: {
    title: "Sobre",
    subtitle: "",
    paragraphs: [
      "Trabalho na interface entre Operações, Logística e Análise de Dados, sempre com foco em organização de processos e melhoria contínua.",
      "No dia a dia, acompanho fluxos internos, cuido do recebimento e da expedição de ativos, monitoro indicadores (KPIs) e padronizo rotinas críticas, aquelas que, quando falham, travam a operação.",
      "Essa vivência de campo ficou bem evidente na FESQUA 2026, onde apoiei a logística de transporte e movimentação de equipamentos de alta tecnologia para colagem de vidro, trabalhando junto às equipes técnicas e operacionais para garantir a continuidade das operações do evento.",
      "Unindo minha vivência operacional aos estudos no curso do SENAI, criei um modelo preditivo de Machine Learning para ranquear o risco de manutenção corretiva em uma frota de 500 equipamentos, demonstrando na prática como a análise de dados pode priorizar a manutenção preventiva.",
      "Meu objetivo é consolidar minha carreira em automação e análise de dados aplicadas, usando tecnologia para otimizar processos industriais e logísticos."
    ],
    softSkills: {
      title: "Soft Skills",
      subtitle: "Competências comportamentais com contexto e evidência prática de aplicação em rotinas operacionais e eventos.",
      items: [
        {
          name: "Trabalho em Equipe",
          context: "FESQUA 2026 — Suporte operacional",
          evidence: "Colaboração com equipes técnicas e operacionais no suporte às demandas logísticas e na movimentação de equipamentos industriais durante o evento.",
          type: "professional",
          typeLabel: "EVENTO INDUSTRIAL"
        },
        {
          name: "Organização e Planejamento",
          context: "RAIS SilimaQ — Fluxos internos e padronização de rotinas",
          evidence: "Organização de fluxos internos, acompanhamento de recebimento e expedição de ativos e padronização de rotinas operacionais.",
          type: "professional",
          typeLabel: "EXPERIÊNCIA PROFISSIONAL"
        },
        {
          name: "Resolução de Problemas",
          context: "Triagem técnica e atendimento ao cliente",
          evidence: "Contato direto com clientes diante de relatos de avarias em máquinas, buscando compreender os problemas, coletar informações relevantes e encaminhar as demandas para agilizar o atendimento e a resolução.",
          type: "professional",
          typeLabel: "EXPERIÊNCIA PROFISSIONAL"
        },
        {
          name: "Pensamento Analítico",
          context: "Análise de indicadores operacionais e projetos em portfólio",
          evidence: "Interpretação de informações operacionais, acompanhamento de indicadores e investigação de variáveis relevantes para compreender situações e apoiar análises.",
          type: "hybrid",
          typeLabel: "EXPERIÊNCIA & PROJETO PRÓPRIO"
        },
        {
          name: "Adaptabilidade e Colaboração Interdisciplinar",
          context: "FESQUA 2026 — Integração operacional",
          evidence: "Atuação em conjunto com diferentes equipes, adaptando-se às demandas técnicas e logísticas de um ambiente de evento industrial.",
          type: "professional",
          typeLabel: "EVENTO INDUSTRIAL"
        }
      ]
    },
    hardSkills: {
      title: "Hard Skills",
      subtitle: "Competências técnicas aplicadas na gestão de operações, fluxos logísticos, KPIs e modelagem analítica.",
      items: [
        {
          name: "Gestão de Operações",
          context: "RAIS SilimaQ — Acompanhamento de processos internos",
          evidence: "Acompanhamento de atividades operacionais, organização de processos internos e suporte à continuidade dos fluxos de trabalho.",
          type: "professional",
          typeLabel: "EXPERIÊNCIA PROFISSIONAL"
        },
        {
          name: "Rotinas Operacionais e Controle de Fluxos",
          context: "RAIS SilimaQ — Controle de movimentação de ativos",
          evidence: "Acompanhamento de fluxos internos, organização de rotinas e controle de atividades relacionadas à movimentação de ativos.",
          type: "professional",
          typeLabel: "EXPERIÊNCIA PROFISSIONAL"
        },
        {
          name: "Gestão de Processos Logísticos",
          context: "RAIS SilimaQ e FESQUA 2026 — Recebimento, expedição e logística",
          evidence: "Atuação em atividades de recebimento, expedição e movimentação de ativos, além de suporte à logística de transporte e movimentação de equipamentos industriais.",
          type: "professional",
          typeLabel: "EXPERIÊNCIA PROFISSIONAL"
        },
        {
          name: "Acompanhamento de Indicadores Operacionais (KPIs)",
          context: "RAIS SilimaQ — Monitoramento e controle operacional",
          evidence: "Acompanhamento de indicadores e informações operacionais para monitorar atividades e apoiar o controle da operação.",
          type: "professional",
          typeLabel: "EXPERIÊNCIA PROFISSIONAL"
        },
        {
          name: "Padronização de Processos e Rotinas",
          context: "RAIS SilimaQ — Organização e consistência operacional",
          evidence: "Participação na organização e padronização de rotinas operacionais, contribuindo para maior consistência na execução das atividades.",
          type: "professional",
          typeLabel: "EXPERIÊNCIA PROFISSIONAL"
        },
        {
          name: "Python (Análise de Dados & Machine Learning)",
          context: "Operações_máquinas — Modelo preditivo de risco de manutenção",
          evidence: "Tratamento de dados, simulação sintética de 500 máquinas ao longo de 2 anos e treinamento de modelo preditivo de Machine Learning para ranquear riscos de reparo corretivo.",
          type: "project",
          typeLabel: "PROJETO PRÓPRIO"
        }
      ]
    }
  },
  contactSection: {
    title: "Contato",
    subtitle: "Disponível para posições estratégicas e desafios em operações e eficiência de processos.",
    ctaButtonText: "Vamos conversar?",
    ctaDescription: "Tem uma oportunidade, uma ideia de projeto ou gostaria de trocar experiências? Entre em contato comigo por e-mail. Será um prazer conversar com você.",
    emailSubject: "Contato pelo portfólio profissional",
    emailLabel: "E-mail profissional",
    emailAddress: "guilhermescardazi.data@gmail.com",
    linkedinLabel: "Perfil no LinkedIn",
    linkedinUrl: "https://www.linkedin.com/in/guilhermescardazi"
  },
  footer: {
    fullName: "Guilherme Scardazi",
    areas: "Operações • Logística • Manutenção Industrial",
    tagline: "Transformando dados, processos e tecnologia em eficiência operacional.",
    copyrightText: "Guilherme Scardazi. Todos os direitos reservados."
  },
  notFound: {
    title: "Página não encontrada",
    description: "O projeto ou seção que você tentou acessar não existe ou foi removido.",
    backHomeText: "Retornar à página inicial"
  }
};

/**
 * Estrutura preparada para internacionalização (i18n).
 * No momento, serve o idioma padrão ('pt').
 */
export const content = contentPT;
