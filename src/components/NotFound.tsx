import React from 'react';
import { content } from '../content.ts';

interface NotFoundProps {
  onGoHome: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onGoHome }) => {
  return (
    <main className="min-h-[60vh] flex items-center justify-center py-20 px-6">
      <div className="max-w-[70ch] text-left">
        <span className="text-xs font-semibold text-[#0D766E] uppercase tracking-wider block mb-2">
          Erro 404
        </span>
        <h1 className="text-3xl font-bold text-[#0C1A2E] tracking-tight font-display mb-4">
          {content.notFound.title}
        </h1>
        <p className="text-base text-slate-600 mb-8 leading-relaxed">
          {content.notFound.description}
        </p>
        <button
          onClick={onGoHome}
          className="inline-flex items-center text-sm font-semibold text-[#0D766E] hover:text-[#0B635D] hover:underline"
        >
          <span>← {content.notFound.backHomeText}</span>
        </button>
      </div>
    </main>
  );
};
