import React from 'react';
import { content } from '../content.ts';
import { FormattedText } from './FormattedText.tsx';

interface HeaderProps {
  currentView: 'home' | 'project' | '404';
  onNavigateHome: (targetAnchor?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onNavigateHome }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleNavClick = (anchorId: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(anchorId);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xs border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Nome como marca principal com tipografia inovadora (Space Grotesk) */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome('inicio');
          }}
          className="group inline-flex items-center gap-2 focus:outline-hidden focus-visible:underline"
        >
          <span className="font-brand font-bold text-lg md:text-xl tracking-tight text-[#0C1A2E] group-hover:text-[#0D766E] transition-colors">
            {content.hero.fullName || 'Guilherme Scardazi'}
          </span>
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          {currentView === 'project' ? (
            <button
              onClick={() => onNavigateHome('projetos')}
              className="text-[#0D766E] hover:text-[#0B635D] transition-colors flex items-center gap-1.5 focus:outline-hidden focus-visible:underline"
            >
              <span>←</span>
              <span>{content.navigation.backToHome}</span>
            </button>
          ) : (
            <>
              <a
                href="#inicio"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('inicio');
                }}
                className="hover:text-[#0D766E] transition-colors focus:outline-hidden focus-visible:underline"
              >
                {content.navigation.home}
              </a>
              <a
                href="#sobre"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('sobre');
                }}
                className="hover:text-[#0D766E] transition-colors focus:outline-hidden focus-visible:underline whitespace-nowrap shrink-0"
              >
                {content.navigation.about}
              </a>
              <a
                href="#insights"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('insights');
                }}
                className="hover:text-[#0D766E] transition-colors focus:outline-hidden focus-visible:underline whitespace-nowrap shrink-0"
              >
                {content.navigation.insights}
              </a>
              <a
                href="#projetos"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('projetos');
                }}
                className="hover:text-[#0D766E] transition-colors focus:outline-hidden focus-visible:underline"
              >
                {content.navigation.projects}
              </a>
              <a
                href="#contato"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contato');
                }}
                className="hover:text-[#0D766E] transition-colors focus:outline-hidden focus-visible:underline"
              >
                {content.navigation.contact}
              </a>
            </>
          )}
        </nav>

        {/* Botão menu mobile (apenas funcional para telas pequenas) */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-700 hover:text-[#0D766E] focus:outline-hidden"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Menu mobile drop */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-6 py-4 flex flex-col gap-4 text-sm font-medium text-slate-700">
          {currentView === 'project' ? (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateHome('projetos');
              }}
              className="text-left text-[#0D766E] py-1"
            >
              ← {content.navigation.backToHome}
            </button>
          ) : (
            <>
              <button
                onClick={() => handleNavClick('inicio')}
                className="text-left py-1 hover:text-[#0D766E]"
              >
                {content.navigation.home}
              </button>
              <button
                onClick={() => handleNavClick('sobre')}
                className="text-left py-1 hover:text-[#0D766E]"
              >
                {content.navigation.about}
              </button>
              <button
                onClick={() => handleNavClick('insights')}
                className="text-left py-1 hover:text-[#0D766E]"
              >
                {content.navigation.insights}
              </button>
              <button
                onClick={() => handleNavClick('projetos')}
                className="text-left py-1 hover:text-[#0D766E]"
              >
                {content.navigation.projects}
              </button>
              <button
                onClick={() => handleNavClick('contato')}
                className="text-left py-1 hover:text-[#0D766E]"
              >
                {content.navigation.contact}
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
};
