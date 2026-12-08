import React from 'react';
import { content } from '../content.ts';
import { ScrollDrivenReveal } from './ScrollDrivenReveal.tsx';

export const InsightsSection: React.FC = () => {
  const { insightsSection } = content;
  const { items } = insightsSection;

  const gridClassName =
    items.length === 1
      ? 'flex justify-center'
      : items.length === 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5';

  return (
    <section id="insights" className="py-12 md:py-16 bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollDrivenReveal
          initialY={20}
          speed={0.15}
          className="max-w-[58ch] mx-auto text-center mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C1A2E] tracking-tight font-display mb-2">
            {insightsSection.title}
          </h2>
          {insightsSection.subtitle ? (
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {insightsSection.subtitle}
            </p>
          ) : null}
        </ScrollDrivenReveal>

        {items.length > 0 && (
          <div className={gridClassName}>
            {items.map((item, idx) => {
              const isOddTabletLast =
                items.length % 2 === 1 && idx === items.length - 1 && items.length > 1;

              return (
                <ScrollDrivenReveal
                  key={item.id}
                  staggerIndex={idx}
                  speed={0.2}
                  initialY={24}
                  className={`w-full ${
                    items.length === 1 ? 'max-w-[504px]' : ''
                  } ${
                    isOddTabletLast
                      ? 'sm:col-span-2 sm:max-w-[360px] sm:mx-auto lg:col-span-1 lg:max-w-none'
                      : ''
                  }`}
                >
                  <article className="w-full h-full bg-[#F8F9FA] border border-slate-200 rounded-xl overflow-hidden shadow-xs flex flex-col">
                    <div className="w-full bg-white overflow-hidden">
                      <iframe
                        src={item.embedSrc}
                        allowFullScreen
                        loading="lazy"
                        title={item.title}
                        className="w-full h-[360px] sm:h-[400px] lg:h-[420px] block border-0"
                      />
                    </div>

                    {item.postUrl && (
                      <div className="px-3.5 py-2.5 border-t border-slate-200 bg-[#F8F9FA] flex items-center justify-between gap-2 text-xs mt-auto">
                        <span className="text-slate-500 font-medium truncate">
                          LinkedIn
                        </span>
                        <a
                          href={item.postUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#0D766E] hover:text-[#0B635D] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                        >
                          <span>Abrir publicação</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    )}
                  </article>
                </ScrollDrivenReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
