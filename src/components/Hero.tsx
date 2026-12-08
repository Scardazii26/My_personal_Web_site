import React from 'react';
import { content } from '../content.ts';

interface HeroProps {
  onScrollToProjects: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToProjects }) => {
  const { hero } = content;

  return (
    <section
      id="inicio"
      className="text-white py-8 min-[430px]:py-10 sm:py-14 md:py-16 lg:pt-16 lg:pb-24 relative overflow-hidden bg-gradient-to-tr from-[#0B1522] to-[#14303F]"
      style={{
        background: 'linear-gradient(to top right, #0B1522 0%, #14303F 100%)'
      }}
    >
      <div className="max-w-5xl mx-auto px-3.5 min-[390px]:px-4 sm:px-6">
        {/* Layout horizontal permanente em todas as resoluções: texto à esquerda, foto à direita */}
        <div className="flex flex-row items-center lg:items-start justify-between gap-3 min-[390px]:gap-4 sm:gap-6 md:gap-8 lg:gap-10">
          
          {/* Coluna de Texto (Esquerda em 100% dos breakpoints) */}
          <div className="flex-1 min-w-0 z-10 max-w-[56ch] lg:pt-11 xl:pt-11">
            {/* H1: Tipografia proporcional que escala harmoniosamente de 320px a 1440px+ */}
            <h1 className="text-[1.125rem] min-[360px]:text-[1.25rem] min-[410px]:text-[1.42rem] sm:text-2xl md:text-3xl lg:text-[2.65rem] font-extrabold tracking-tight text-white leading-[1.2] sm:leading-[1.2] lg:leading-[1.18] mb-4 min-[410px]:mb-5 sm:mb-6 lg:mb-8 font-display">
              Transformo dados de operação em{' '}
              <span className="text-[#2DD4BF]">decisões</span> estratégicas para os
              setores logísticos e de manutenção.
            </h1>

            {/* 2 botões de ação: dimensionados proporcionalmente para toque sem quebrar o layout */}
            <div className="flex flex-wrap items-center gap-2 min-[390px]:gap-3 sm:gap-3.5 lg:gap-4">
              {hero.primaryButtonHref.startsWith('http') ? (
                <a
                  href={hero.primaryButtonHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-2.5 py-1.5 min-[375px]:px-3.5 min-[375px]:py-2 sm:px-5 sm:py-2.5 lg:px-6 lg:py-3 rounded text-[0.72rem] min-[375px]:text-xs sm:text-sm font-semibold text-white bg-[#0D766E] hover:bg-[#0B635D] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white shrink-0"
                >
                  <span>{hero.primaryButtonText}</span>
                  <span className="ml-1 text-[0.65rem] sm:text-xs text-white/80" aria-hidden="true">↗</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onScrollToProjects}
                  className="inline-flex items-center justify-center px-2.5 py-1.5 min-[375px]:px-3.5 min-[375px]:py-2 sm:px-5 sm:py-2.5 lg:px-6 lg:py-3 rounded text-[0.72rem] min-[375px]:text-xs sm:text-sm font-semibold text-white bg-[#0D766E] hover:bg-[#0B635D] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white shrink-0"
                >
                  <span>{hero.primaryButtonText}</span>
                  <span className="ml-1.5 text-[0.7rem] sm:text-xs text-white/85" aria-hidden="true">↓</span>
                </button>
              )}

              <a
                href={hero.secondaryButtonHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center px-2.5 py-1.5 min-[375px]:px-3.5 min-[375px]:py-2 sm:px-5 sm:py-2.5 lg:px-6 lg:py-3 rounded text-[0.72rem] min-[375px]:text-xs sm:text-sm font-medium text-white border border-slate-400 hover:border-[#0A66C2] hover:bg-[#0A66C2] transition-all duration-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white shrink-0"
              >
                <span>{hero.secondaryButtonText}</span>
                <span className="ml-1 text-[0.65rem] sm:text-xs text-slate-300 group-hover:text-white transition-colors">↗</span>
              </a>
            </div>
          </div>

          {/* Coluna da Foto (Direita em 100% dos breakpoints, escalada proporcionalmente) */}
          {hero.profilePhotoUrl && (
            <div className="shrink-0 w-[95px] min-[360px]:w-[110px] min-[410px]:w-[130px] sm:w-[190px] md:w-[260px] lg:w-[340px] xl:w-[360px] relative flex items-center justify-center">
              {/* Brilho radial suave atrás da cabeça (escalado proporcionalmente) */}
              <div
                aria-hidden="true"
                className="absolute top-0 sm:top-2 lg:top-4 left-1/2 -translate-x-1/2 w-[90px] h-[90px] min-[360px]:w-[110px] min-[360px]:h-[110px] min-[410px]:w-[130px] min-[410px]:h-[130px] sm:w-[190px] sm:h-[190px] md:w-[260px] md:h-[260px] lg:w-[320px] lg:h-[320px] rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(42, 84, 104, 0.35) 0%, rgba(42, 84, 104, 0.18) 45%, transparent 72%)',
                  filter: 'blur(16px)'
                }}
              />

              {/* Fotografia integrada organicamente ao fundo com máscara suave */}
              <picture className="w-full relative z-1 block">
                <source
                  type="image/webp"
                  media="(max-width: 640px)"
                  srcSet="/assets/aistudio/guilherme-blend-480.webp 1x, /assets/aistudio/guilherme-blend.webp 2x"
                />
                <source
                  type="image/webp"
                  srcSet="/assets/aistudio/guilherme-blend.webp 1x"
                />
                <source
                  type="image/png"
                  media="(max-width: 640px)"
                  srcSet="/assets/aistudio/guilherme-blend-480.png 1x, /assets/aistudio/guilherme-blend.png 2x"
                />
                <img
                  src="/assets/aistudio/guilherme-blend.png"
                  alt={hero.profilePhotoAlt || 'Guilherme Scardazi'}
                  width="360"
                  height="450"
                  className="w-full h-auto aspect-4/5 object-cover object-center block select-none pointer-events-none"
                  style={{
                    maskImage:
                      'radial-gradient(ellipse 92% 88% at 50% 45%, black 48%, rgba(0,0,0,0.85) 68%, transparent 95%), linear-gradient(to bottom, black 85%, transparent 100%)',
                    WebkitMaskImage:
                      'radial-gradient(ellipse 92% 88% at 50% 45%, black 48%, rgba(0,0,0,0.85) 68%, transparent 95%), linear-gradient(to bottom, black 85%, transparent 100%)'
                  }}
                  loading="eager"
                  decoding="async"
                />
              </picture>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};
