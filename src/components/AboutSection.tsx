import React from 'react';
import { content } from '../content.ts';
import { FormattedText } from './FormattedText.tsx';
import { ScrollDrivenReveal } from './ScrollDrivenReveal.tsx';

export const AboutSection: React.FC = () => {
  const { aboutSection } = content;
  const { softSkills, hardSkills } = aboutSection;

  return (
    <section id="sobre" className="py-16 md:py-24 bg-[#F8F9FA] border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6">
        {/* Título da seção "Sobre" */}
        <ScrollDrivenReveal initialY={16} speed={0.15} className="max-w-[70ch] mb-4 sm:mb-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C1A2E] tracking-tight font-display">
            {aboutSection.title}
          </h2>
          {aboutSection.subtitle ? (
            <p className="text-base text-slate-600 leading-relaxed mt-2">
              {aboutSection.subtitle}
            </p>
          ) : null}
        </ScrollDrivenReveal>

        {/* Parágrafos da biografia editorial */}
        <div className="max-w-[70ch] mb-16 sm:mb-20">
          <ScrollDrivenReveal initialY={18} speed={0.2} className="space-y-4 text-base text-slate-700 leading-relaxed">
            {aboutSection.paragraphs.map((p, idx) => (
              <FormattedText key={idx} as="p" text={p} />
            ))}
          </ScrollDrivenReveal>
        </div>

        {/* =========================================================================
            SOFT SKILLS — Competências Comportamentais
        ========================================================================= */}
        <div className="pt-10 border-t border-slate-200">
          <ScrollDrivenReveal initialY={18} speed={0.15} className="max-w-[70ch] mb-8 sm:mb-10">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0C1A2E] tracking-tight font-display mb-2">
              {softSkills.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {softSkills.subtitle}
            </p>
          </ScrollDrivenReveal>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 mb-16 sm:mb-20">
            {softSkills.items.map((item, idx) => (
              <li key={idx} className="border-l-2 border-[#0D766E]/45 pl-4 py-0.5">
                <ScrollDrivenReveal
                  staggerIndex={idx % 2}
                  initialY={16}
                  speed={0.15}
                >
                  <span className="block text-[0.68rem] font-semibold tracking-wider uppercase text-[#0D766E] mb-0.5">
                    {item.typeLabel}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-[#0C1A2E] leading-snug font-display">
                    {item.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-snug mt-1">
                    {item.context}
                  </p>
                </ScrollDrivenReveal>
              </li>
            ))}
          </ul>
        </div>

        {/* =========================================================================
            HARD SKILLS — Competências Técnicas (mesmo formato compacto da Soft Skills)
        ========================================================================= */}
        <div className="pt-10 border-t border-slate-200">
          <ScrollDrivenReveal initialY={18} speed={0.15} className="max-w-[70ch] mb-8 sm:mb-10">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0C1A2E] tracking-tight font-display mb-2">
              {hardSkills.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {hardSkills.subtitle}
            </p>
          </ScrollDrivenReveal>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
            {hardSkills.items.map((item, idx) => (
              <li key={idx} className="border-l-2 border-[#0D766E]/45 pl-4 py-0.5">
                <ScrollDrivenReveal
                  staggerIndex={idx % 2}
                  initialY={16}
                  speed={0.15}
                >
                  <span className="block text-[0.68rem] font-semibold tracking-wider uppercase text-[#0D766E] mb-0.5">
                    {item.typeLabel}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-[#0C1A2E] leading-snug font-display">
                    {item.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-snug mt-1">
                    {item.context}
                  </p>
                </ScrollDrivenReveal>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};
