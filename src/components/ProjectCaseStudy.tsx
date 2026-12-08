import React from 'react';
import { ProjectModel } from '../content.ts';
import { FormattedText } from './FormattedText.tsx';

interface ProjectCaseStudyProps {
  project: ProjectModel;
  onBack: () => void;
}

export const ProjectCaseStudy: React.FC<ProjectCaseStudyProps> = ({ project, onBack }) => {
  const { caseStudy } = project;

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [project.slug]);

  return (
    <main className="py-12 md:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        {/* Navegação de retorno */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="inline-flex items-center text-sm font-medium text-[#0D766E] hover:text-[#0B635D] transition-colors focus:outline-hidden focus-visible:underline"
          >
            <span className="mr-1.5">←</span>
            <span>Voltar para todos os projetos</span>
          </button>
        </div>

        {/* Cabeçalho do Caso de Estudo */}
        <header className="max-w-[70ch] pb-10 border-b border-slate-200 mb-12">
          <div className="mb-3">
            <span className="inline-block text-xs font-medium text-[#0D766E] tracking-wide">
              {project.nature}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0C1A2E] tracking-tight leading-snug mb-4 font-display">
            <FormattedText text={project.title} />
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
            <FormattedText text={project.shortResult} />
          </p>

          {/* Tags de ferramentas */}
          <div className="flex flex-wrap gap-1.5">
            {project.tools.map((tool, idx) => (
              <span
                key={idx}
                className="text-xs text-slate-600 px-2 py-0.5 bg-[#F8F9FA] border border-slate-200 rounded"
              >
                <FormattedText text={tool} />
              </span>
            ))}
          </div>
        </header>

        {/* OS 5 BLOCOS OBRIGATÓRIOS DO CASO */}
        <div className="max-w-[70ch] space-y-16">
          {/* BLOCO 1: Contexto e problema */}
          <section>
            <h2 className="text-xl font-bold text-[#0C1A2E] tracking-tight font-display mb-4">
              1. Contexto e problema
            </h2>
            <div className="space-y-4 text-base text-slate-700 leading-relaxed">
              <FormattedText as="p" text={caseStudy.contextAndProblem.overview} />
              <div className="p-4 bg-[#F8F9FA] border-l-2 border-[#0D766E] rounded-r">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-1">
                  Gargalo Operacional Identificado
                </span>
                <FormattedText as="p" className="text-sm text-slate-800 font-medium" text={caseStudy.contextAndProblem.operationalBottleneck} />
              </div>
            </div>
          </section>

          {/* BLOCO 2: O que fiz e como (método e ferramentas) */}
          <section>
            <h2 className="text-xl font-bold text-[#0C1A2E] tracking-tight font-display mb-4">
              2. O que fiz e como (método e ferramentas)
            </h2>
            <div className="space-y-6 text-base text-slate-700 leading-relaxed">
              <FormattedText as="p" text={caseStudy.methodAndExecution.methodology} />

              <div>
                <h3 className="text-sm font-semibold text-[#0C1A2E] uppercase tracking-wider mb-3">
                  Etapas de Execução
                </h3>
                <ol className="space-y-2 border-l border-slate-200 pl-4">
                  {caseStudy.methodAndExecution.steps.map((step, idx) => (
                    <li key={idx} className="text-sm text-slate-700 leading-relaxed">
                      <FormattedText text={step} />
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#0C1A2E] uppercase tracking-wider mb-3">
                  Ferramentas e Aplicação Prática
                </h3>
                <div className="border border-slate-200 rounded divide-y divide-slate-200 text-sm">
                  {caseStudy.methodAndExecution.toolsApplied.map((tool, idx) => (
                    <div key={idx} className="p-3 bg-white flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                      <span className="font-semibold text-slate-900 sm:w-1/3 shrink-0">
                        <FormattedText text={tool.name} />
                      </span>
                      <span className="text-slate-600 sm:w-2/3">
                        <FormattedText text={tool.purpose} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* BLOCO 3: Resultado e evidência */}
          <section>
            <h2 className="text-xl font-bold text-[#0C1A2E] tracking-tight font-display mb-4">
              3. Resultado e evidência
            </h2>
            <div className="space-y-5 text-base text-slate-700 leading-relaxed">
              <FormattedText as="p" text={caseStudy.resultsAndEvidence.summary} />
              <FormattedText as="p" text={caseStudy.resultsAndEvidence.evidenceDescription} />

              {/* Tabela de métricas (se fornecida) */}
              {caseStudy.resultsAndEvidence.metricsTable && (
                <div className="mt-4 border border-slate-200 rounded overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F8F9FA] border-b border-slate-200 text-slate-900 font-semibold">
                      <tr>
                        <th className="py-2.5 px-4 font-display">
                          {caseStudy.resultsAndEvidence.metricsTable.header[0]}
                        </th>
                        <th className="py-2.5 px-4 font-display">
                          {caseStudy.resultsAndEvidence.metricsTable.header[1]}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {caseStudy.resultsAndEvidence.metricsTable.rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50">
                          <td className="py-2.5 px-4 text-slate-800 font-medium">
                            <FormattedText text={row[0]} />
                          </td>
                          <td className="py-2.5 px-4 text-slate-600">
                            <FormattedText text={row[1]} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>

          {/* BLOCO 4: Limitações e aprendizados */}
          <section>
            <h2 className="text-xl font-bold text-[#0C1A2E] tracking-tight font-display mb-4">
              4. Limitações e aprendizados
            </h2>
            <div className="space-y-4 text-base text-slate-700 leading-relaxed">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-1">
                  Compromissos e Limitações Técnicas
                </span>
                <FormattedText as="p" text={caseStudy.limitationsAndLearnings.tradeoffs} />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-1">
                  Aprendizados Principais
                </span>
                <FormattedText as="p" text={caseStudy.limitationsAndLearnings.learnings} />
              </div>
            </div>
          </section>

          {/* BLOCO 5: Fontes dos dados */}
          <section className="pt-6 border-t border-slate-200">
            <h2 className="text-xl font-bold text-[#0C1A2E] tracking-tight font-display mb-3">
              5. Fontes dos dados
            </h2>
            <div className="space-y-2 text-sm text-slate-600 leading-relaxed">
              <FormattedText as="p" text={caseStudy.dataSources.description} />
              {caseStudy.dataSources.anonymizationNotice && (
                <p className="text-xs text-slate-500 italic">
                  {caseStudy.dataSources.anonymizationNotice}
                </p>
              )}
            </div>
          </section>
        </div>

        {/* Rodapé do Caso de Estudo com botão de retorno */}
        <div className="mt-16 pt-8 border-t border-slate-200">
          <button
            onClick={onBack}
            className="inline-flex items-center text-sm font-semibold text-[#0D766E] hover:text-[#0B635D] transition-colors focus:outline-hidden focus-visible:underline"
          >
            <span className="mr-1.5">←</span>
            <span>Voltar para todos os projetos</span>
          </button>
        </div>
      </div>
    </main>
  );
};
