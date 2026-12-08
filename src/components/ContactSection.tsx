import React, { useEffect, useRef, useState } from 'react';
import { content } from '../content.ts';
import { FormattedText } from './FormattedText.tsx';
import { ScrollDrivenReveal } from './ScrollDrivenReveal.tsx';

/** Ícone de envelope discreto e elegante */
const EmailIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

/** Ícone discreto de cópia */
const CopyIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

/** Ícone discreto de confirmação */
const CheckIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const { contactSection } = content;
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const rawEmail = contactSection.emailAddress.startsWith('[PREENCHER')
    ? 'seu-email@dominio.com'
    : contactSection.emailAddress;

  const defaultSubject = contactSection.emailSubject || 'Contato pelo portfólio profissional';
  const mailtoWithSubject = `mailto:${rawEmail}?subject=${encodeURIComponent(defaultSubject)}`;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    rawEmail
  )}&su=${encodeURIComponent(defaultSubject)}`;
  const outlookComposeUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    rawEmail
  )}&subject=${encodeURIComponent(defaultSubject)}`;

  const handleCopyEmail = async () => {
    let didCopy = false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(rawEmail);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      const textarea = document.createElement('textarea');
      textarea.value = rawEmail;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        didCopy = document.execCommand('copy');
      } catch {
        didCopy = false;
      }
      document.body.removeChild(textarea);
    }

    if (didCopy) {
      setCopied(true);
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimeoutRef.current = null;
      }, 2500);
    }
  };

  return (
    <section id="contato" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6">
        {/* Título e Subtítulo com revelação orientada à rolagem */}
        <ScrollDrivenReveal initialY={20} speed={0.15} className="max-w-[70ch] mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C1A2E] tracking-tight font-display mb-3">
            {contactSection.title}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {contactSection.subtitle}
          </p>
        </ScrollDrivenReveal>

        {/* Bloco Principal: Chamada e opções diretas de envio (Gmail, Outlook e Copiar e-mail) */}
        <ScrollDrivenReveal initialY={26} speed={0.22} className="max-w-[70ch] space-y-8">
          <div className="bg-[#F8F9FA] border border-slate-200 rounded p-6 sm:p-8">
            <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed mb-6 font-normal">
              {contactSection.ctaDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded text-sm font-semibold text-white bg-[#0D766E] hover:bg-[#0B635D] transition-colors shadow-xs focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D766E] focus-visible:ring-offset-2"
              >
                <EmailIcon className="w-4 h-4 text-white/90 shrink-0" />
                <span>Abrir no Gmail</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={outlookComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded text-sm font-semibold bg-white text-[#0C1A2E] border border-slate-300 hover:border-[#0D766E] hover:text-[#0D766E] transition-colors shadow-xs focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D766E] focus-visible:ring-offset-2"
              >
                <span>Abrir no Outlook</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded text-sm font-semibold border transition-colors shadow-xs focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D766E] focus-visible:ring-offset-2 ${
                  copied
                    ? 'border-[#0D766E] bg-[#F0FDFA] text-[#0D766E]'
                    : 'border-slate-300 bg-white text-[#0C1A2E] hover:border-[#0D766E] hover:text-[#0D766E]'
                }`}
              >
                {copied ? <CheckIcon className="w-4 h-4" /> : <CopyIcon className="w-4 h-4" />}
                <span>{copied ? 'E-mail copiado!' : 'Copiar e-mail'}</span>
              </button>
            </div>
          </div>

          {/* Tabela de links diretos de contato (E-mail e LinkedIn) */}
          <div className="border border-slate-200 rounded divide-y divide-slate-200 bg-[#F8F9FA]">
            {/* E-mail profissional */}
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 min-w-0">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider shrink-0">
                {contactSection.emailLabel}
              </span>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 min-w-0">
                <a
                  href={mailtoWithSubject}
                  className="text-sm font-medium text-[#0D766E] hover:text-[#0B635D] hover:underline break-all sm:break-normal min-w-0"
                >
                  <FormattedText text={contactSection.emailAddress} />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar endereço de e-mail"
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border transition-colors shrink-0 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D766E] ${
                    copied
                      ? 'border-[#0D766E] bg-[#F0FDFA] text-[#0D766E]'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-[#0D766E] hover:text-[#0D766E]'
                  }`}
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  <span>{copied ? 'Copiado!' : 'Copiar e-mail'}</span>
                </button>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 min-w-0">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider shrink-0">
                {contactSection.linkedinLabel}
              </span>
              <a
                href={contactSection.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#0D766E] hover:text-[#0B635D] hover:underline break-all sm:break-normal min-w-0"
              >
                <FormattedText text={contactSection.linkedinUrl} />
                <span className="ml-1 text-xs inline-block" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </ScrollDrivenReveal>
      </div>
    </section>
  );
};
