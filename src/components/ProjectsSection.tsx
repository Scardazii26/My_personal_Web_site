import React, { useState } from 'react';
import { content, ProjectModel } from '../content.ts';
import { ScrollDrivenReveal } from './ScrollDrivenReveal.tsx';
import projectsShowcaseIllustration from '../assets/images/projects_github_showcase_1795955463174.jpg';

interface ProjectsSectionProps {
  onSelectProject?: (project: ProjectModel) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = () => {
  const { projectsSection } = content;
  const { showcase } = projectsSection;
  const [imageError, setImageError] = useState(false);

  return (
    <section id="projetos" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6">
        {/* Cabeçalho da seção centralizado */}
        <ScrollDrivenReveal
          initialY={20}
          speed={0.15}
          className="max-w-[58ch] mx-auto text-center mb-10 md:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C1A2E] tracking-tight font-display mb-2.5">
            {projectsSection.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {projectsSection.subtitle}
          </p>
        </ScrollDrivenReveal>

        {/* Card único de destaque em formato banner horizontal */}
        <ScrollDrivenReveal initialY={24} speed={0.2}>
          <div className="bg-[#0F172A] rounded-3xl border border-slate-800/90 shadow-xl shadow-slate-900/10 overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-stretch">
            {/* Coluna da Esquerda: Conteúdo e CTA */}
            <div className="p-6 sm:p-9 lg:p-11 flex flex-col justify-center">
              <span className="inline-flex items-center self-start px-3 py-1 rounded-md bg-[#1E293B] border border-slate-700/70 text-[11px] font-bold uppercase tracking-wider text-[#34D399] mb-5">
                {showcase.badge}
              </span>

              <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-extrabold text-white tracking-tight leading-tight font-display mb-4">
                {showcase.title}
              </h3>

              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-6">
                {showcase.description}
              </p>

              {/* Pills de Tecnologias */}
              <div className="flex flex-wrap items-center gap-2 mb-8">
                {showcase.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#1E293B] border border-slate-700/60 text-xs font-medium text-[#E2E8F0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Botão Principal (CTA) */}
              <a
                href={showcase.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center sm:justify-between gap-3 self-start w-full sm:w-auto px-5 py-3.5 rounded-xl bg-[#0D766E] hover:bg-[#0F8A80] text-white font-semibold text-sm border border-[#2DD4BF]/30 hover:border-[#2DD4BF]/60 shadow-lg shadow-teal-950/35 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="w-5 h-5 shrink-0"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  <span>{showcase.ctaText}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-base leading-none transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </a>
            </div>

            {/* Coluna da Direita: Ilustração Técnica Isométrica */}
            <div className="p-4 pt-0 sm:p-6 sm:pt-0 lg:p-6 flex items-stretch">
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[360px] rounded-2xl overflow-hidden bg-[#0B1324] border border-slate-800/70">
                {!imageError ? (
                  <img
                    src={projectsShowcaseIllustration}
                    alt={showcase.illustrationAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#132C3C] to-[#0D766E]/45 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-2xl border border-[#2DD4BF]/30 bg-[#0F172A]/60 backdrop-blur-sm rotate-12" />
                  </div>
                )}

                {/* Transição suave com o fundo escuro do container */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/50 via-transparent to-[#0F172A]/15 lg:bg-gradient-to-r lg:from-[#0F172A]/55 lg:via-transparent lg:to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5"
                />
              </div>
            </div>
          </div>
        </ScrollDrivenReveal>
      </div>
    </section>
  );
};
