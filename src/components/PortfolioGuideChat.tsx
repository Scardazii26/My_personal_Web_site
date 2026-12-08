import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Loader2,
  MessageCircle,
  MessageSquareText,
  Send,
  X,
} from 'lucide-react';
import { content, ProjectModel } from '../content.ts';
import {
  buildWelcomeMessage,
  generatePortfolioGuideReply,
  getSectionContextMeta,
  GuideAction,
  GuideConversationState,
  GuideMessage,
  PortfolioSectionId,
} from '../utils/portfolioGuideEngine.ts';

interface PortfolioGuideChatProps {
  currentView: 'home' | 'project' | '404';
  activeProject: ProjectModel | null;
  onNavigateHome: (targetAnchor?: string) => void;
  onSelectProject: (project: ProjectModel) => void;
}

const SECTION_IDS: PortfolioSectionId[] = ['inicio', 'sobre', 'insights', 'projetos', 'contato'];
const INITIAL_CONV_STATE: GuideConversationState = {
  lastTopic: null,
  askedTopics: [],
  turnCount: 0,
  awaitingCvConfirmation: false,
};
const RESPONSE_DELAY_MS = 2000;

export const PortfolioGuideChat: React.FC<PortfolioGuideChatProps> = ({
  currentView,
  activeProject,
  onNavigateHome,
  onSelectProject,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [hasRevealedOnScroll, setHasRevealedOnScroll] = useState(false);
  const [currentSection, setCurrentSection] = useState<PortfolioSectionId>('inicio');

  const [messages, setMessages] = useState<GuideMessage[]>(() => [
    buildWelcomeMessage('inicio', null),
  ]);
  const [convState, setConvState] = useState<GuideConversationState>(INITIAL_CONV_STATE);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typingTimerRef = useRef<number | null>(null);
  const promptTimerRef = useRef<number | null>(null);

  // Revela o guia estrategicamente ao iniciar o scroll e mantém visível depois (não some após fechar)
  useEffect(() => {
    let rafId: number | null = null;

    const evaluateScroll = () => {
      rafId = null;
      const scrollY = window.scrollY || window.pageYOffset || 0;

      if (currentView === 'project' || scrollY >= 60) {
        setHasRevealedOnScroll(true);
      }

      if (currentView !== 'home') return;

      const viewportFocusY = window.innerHeight * 0.35;
      let detected: PortfolioSectionId = 'inicio';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportFocusY) {
          detected = id;
        }
      }

      setCurrentSection(detected);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluateScroll);
    };

    evaluateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [currentView]);

  // Mantém a saudação inicial alinhada à seção atual enquanto não houver conversa ativa
  useEffect(() => {
    if (convState.turnCount === 0 && !isTyping) {
      setMessages([buildWelcomeMessage(currentSection, activeProject)]);
    }
  }, [currentSection, activeProject, convState.turnCount, isTyping]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
      }
      if (promptTimerRef.current !== null) {
        window.clearTimeout(promptTimerRef.current);
      }
    };
  }, []);

  const sectionMeta = getSectionContextMeta(currentSection, activeProject);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMessage: GuideMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
    }

    typingTimerRef.current = window.setTimeout(() => {
      const { reply, nextState } = generatePortfolioGuideReply(
        trimmed,
        convState,
        currentSection,
        activeProject
      );

      setConvState(nextState);
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          ...reply,
        },
      ]);
      setIsTyping(false);
      typingTimerRef.current = null;
    }, RESPONSE_DELAY_MS);
  };

  const handleOpenChat = () => {
    setHasRevealedOnScroll(true);
    setIsOpen(true);

    if (promptTimerRef.current !== null) {
      window.clearTimeout(promptTimerRef.current);
      promptTimerRef.current = null;
    }

    promptTimerRef.current = window.setTimeout(() => {
      inputRef.current?.focus();
      promptTimerRef.current = null;
    }, 180);
  };

  // Ao fechar: descarta o histórico para não ficar salvo, mas mantém o botão do chatbot visível
  const handleCloseChat = () => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    if (promptTimerRef.current !== null) {
      window.clearTimeout(promptTimerRef.current);
      promptTimerRef.current = null;
    }

    setIsTyping(false);
    setInputText('');
    setCopiedId(null);
    setConvState(INITIAL_CONV_STATE);
    setMessages([buildWelcomeMessage(currentSection, activeProject)]);
    setIsOpen(false);
    setHasRevealedOnScroll(true);
  };

  const handleCopyEmail = async (actionKey: string) => {
    const email = content.contactSection.emailAddress;
    let copied = false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(textarea);
    }

    if (copied) {
      setCopiedId(actionKey);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === actionKey ? null : curr));
      }, 2000);
    }
  };

  const handleDownloadCv = async (url: string, fileName: string, actionKey: string) => {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Falha ao baixar arquivo');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
    } catch {
      const fallbackLink = document.createElement('a');
      fallbackLink.href = url;
      fallbackLink.download = fileName;
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
    }

    setCopiedId(actionKey);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === actionKey ? null : curr));
    }, 2200);
  };

  const handleActionClick = (action: GuideAction, actionKey: string) => {
    if (action.type === 'scroll') {
      onNavigateHome(action.target);
      return;
    }

    if (action.type === 'project') {
      const targetProject = content.projectsSection.items.find((p) => p.slug === action.slug);
      if (targetProject) {
        onSelectProject(targetProject);
      }
      return;
    }

    if (action.type === 'copy_email') {
      void handleCopyEmail(actionKey);
      return;
    }

    if (action.type === 'download_cv') {
      void handleDownloadCv(action.url, action.fileName, actionKey);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  const launcherMotionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18, scale: 0.94 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 12, scale: 0.96 },
        transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
      };

  const drawerMotionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 12, scale: 0.97 },
        transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const },
      };

  const isLauncherVisible = hasRevealedOnScroll && !isOpen;

  return (
    <>
      {/* Botão flutuante no canto inferior direito: surge ao scrollar onde aparece na segunda imagem */}
      <AnimatePresence>
        {isLauncherVisible && (
          <motion.div
            key="portfolio-guide-launcher"
            {...launcherMotionProps}
            className="fixed bottom-[4.5rem] right-4 sm:bottom-[4.75rem] sm:right-6 z-[60]"
          >
            <button
              type="button"
              onClick={handleOpenChat}
              aria-label="Fale com guia inteligente"
              className="group inline-flex items-center gap-3 pl-2.5 pr-5 py-2 min-h-[44px] rounded-full bg-[#0B1522] text-white border border-[#2DD4BF]/45 shadow-[0_8px_24px_rgba(13,118,110,0.28)] hover:bg-[#14303F] hover:border-[#2DD4BF] hover:shadow-[0_10px_28px_rgba(45,212,191,0.28)] transition-all duration-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
            >
              <span className="w-7 h-7 rounded-full bg-[#0D766E] text-[#CCFBF1] flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4 fill-current" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-[13px] font-bold tracking-tight whitespace-nowrap">
                Fale com guia inteligente
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Painel conversacional fixo na parte inferior direita acompanhando o scroll */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            key="portfolio-guide-drawer"
            {...drawerMotionProps}
            aria-label="Fale com guia inteligente"
            className="fixed bottom-[4.5rem] right-3 left-3 sm:left-auto sm:bottom-[4.75rem] sm:right-6 sm:w-[410px] h-[min(calc(100vh-9.5rem),580px)] z-[70] flex flex-col bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Cabeçalho */}
            <div className="bg-[#0B1522] text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0 border-b border-slate-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#0D766E] flex items-center justify-center shrink-0">
                  <MessageSquareText className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-xs sm:text-sm font-bold font-display truncate">
                    Fale com guia inteligente
                  </h2>
                  <p className="text-[11px] text-[#2DD4BF] truncate">
                    {sectionMeta.drawerHint}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseChat}
                aria-label="Fechar guia do portfólio"
                className="p-1.5 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Trilha da conversa */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#F8F9FA]">
              {messages.map((msg, msgIndex) => {
                const isUser = msg.role === 'user';
                const isLastAssistant = !isUser && msgIndex === messages.length - 1;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                        isUser
                          ? 'bg-[#0D766E] text-white rounded-br-xs'
                          : 'bg-white border border-slate-200 text-slate-700 rounded-bl-xs'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Ações contextuais práticas */}
                    {!isUser && msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2 max-w-[92%]">
                        {msg.actions.map((action, aIdx) => {
                          const actionKey = `${msg.id}-action-${aIdx}`;
                          const isCopied = copiedId === actionKey;

                          if (action.type === 'external') {
                            return (
                              <a
                                key={actionKey}
                                href={action.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-md border bg-[#0B1522] border-[#0B1522] text-white hover:bg-[#14303F] transition-colors whitespace-nowrap"
                              >
                                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                <span>{action.label}</span>
                              </a>
                            );
                          }

                          return (
                            <button
                              key={actionKey}
                              type="button"
                              onClick={() => handleActionClick(action, actionKey)}
                              className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-md border transition-colors whitespace-nowrap ${
                                isCopied
                                  ? 'bg-[#F0FDFA] border-[#0D766E] text-[#0D766E]'
                                  : action.type === 'download_cv'
                                  ? 'bg-[#0D766E] border-[#0D766E] text-white hover:bg-[#0B635D]'
                                  : 'bg-[#0B1522] border-[#0B1522] text-white hover:bg-[#14303F]'
                              }`}
                            >
                              {action.type === 'copy_email' ? (
                                isCopied ? (
                                  <Check className="w-3 h-3" aria-hidden="true" />
                                ) : (
                                  <Copy className="w-3 h-3" aria-hidden="true" />
                                )
                              ) : action.type === 'download_cv' ? (
                                isCopied ? (
                                  <Check className="w-3 h-3" aria-hidden="true" />
                                ) : (
                                  <Download className="w-3 h-3" aria-hidden="true" />
                                )
                              ) : (
                                <ArrowRight className="w-3 h-3" aria-hidden="true" />
                              )}
                              <span>
                                {action.type === 'copy_email' && isCopied
                                  ? 'E-mail copiado!'
                                  : action.type === 'download_cv' && isCopied
                                  ? 'CV baixado!'
                                  : action.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Sugestões dinâmicas para continuar a conversa */}
                    {isLastAssistant && msg.suggestions && msg.suggestions.length > 0 && !isTyping && (
                      <div className="flex flex-wrap gap-1.5 mt-2 max-w-[95%]">
                        {msg.suggestions.map((q, qIdx) => (
                          <button
                            key={qIdx}
                            type="button"
                            onClick={() => sendMessage(q)}
                            className="text-left text-[11px] text-[#0D766E] bg-white border border-slate-200 hover:border-[#0D766E] hover:bg-[#F0FDFA] px-2.5 py-1.5 rounded-md transition-colors"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-start">
                  <div className="bg-white border border-slate-200 text-slate-600 rounded-xl rounded-bl-xs px-3.5 py-2.5 text-xs flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 text-[#0D766E] animate-spin shrink-0" aria-hidden="true" />
                    <span>Pensando na resposta...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Campo de conversa */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isTyping}
                placeholder="Pergunte sobre experiência, projetos, Python..."
                className="flex-1 min-w-0 text-xs sm:text-sm bg-[#F8F9FA] border border-slate-300 rounded-lg px-3 py-2 text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#0D766E]"
              />
              <button
                type="submit"
                disabled={isTyping || !inputText.trim()}
                aria-label="Enviar pergunta"
                className="p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-[#0D766E] text-white hover:bg-[#0B635D] transition-colors shrink-0 disabled:opacity-45"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};
