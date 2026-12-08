import React from 'react';
import { content } from '../content.ts';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { contactSection, footer } = content;

  // Monta link mailto com assunto pré-definido
  const rawEmail = contactSection.emailAddress.startsWith('[PREENCHER')
    ? 'seu-email@dominio.com'
    : contactSection.emailAddress;

  const mailtoLink = `mailto:${rawEmail}?subject=${encodeURIComponent(
    contactSection.emailSubject || 'Contato pelo portfólio profissional'
  )}`;

  return (
    <footer className="bg-[#F8F9FA] text-slate-600 transition-colors">
      <div className="max-w-5xl mx-auto px-6 pt-12 pb-8">
        {/* Bloco Superior: Identidade, Posicionamento e Contatos */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 pb-10 border-b border-slate-200/80">
          
          {/* Identidade Profissional & Frase de Posicionamento */}
          <div className="max-w-[48ch]">
            <a
              href="#inicio"
              className="inline-block font-brand font-bold text-lg md:text-xl tracking-tight text-[#0C1A2E] hover:text-[#0D766E] transition-colors focus:outline-hidden focus-visible:underline"
            >
              {footer.fullName || 'Guilherme Scardazi'}
            </a>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0D766E] mt-1 mb-3">
              {footer.areas || 'Operações • Logística • Manutenção Industrial'}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              {footer.tagline || 'Transformando dados, processos e tecnologia em eficiência operacional.'}
            </p>
          </div>

          {/* Canais de Contato Discretos e Sofisticados (E-mail e LinkedIn) */}
          <div className="flex flex-col sm:flex-row sm:items-center md:flex-col md:items-end gap-3 sm:gap-6 md:gap-2.5 text-sm">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 select-none">
              Canais diretos
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {/* E-mail */}
              <a
                href={mailtoLink}
                className="text-slate-700 hover:text-[#0D766E] transition-colors focus:outline-hidden focus-visible:underline"
              >
                E-mail
              </a>

              <span className="text-slate-300 select-none" aria-hidden="true">•</span>

              {/* LinkedIn */}
              <a
                href={contactSection.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-700 hover:text-[#0A66C2] transition-colors inline-flex items-center gap-1 focus:outline-hidden focus-visible:underline"
              >
                <span>LinkedIn</span>
                <span className="text-xs text-slate-400" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bloco Inferior: Direitos Autorais com ano dinâmico */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {currentYear} Guilherme Scardazi. Todos os direitos reservados.
          </p>
          <a
            href="#inicio"
            className="text-slate-400 hover:text-[#0D766E] transition-colors flex items-center gap-1 focus:outline-hidden focus-visible:underline"
          >
            <span>Voltar ao topo</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
