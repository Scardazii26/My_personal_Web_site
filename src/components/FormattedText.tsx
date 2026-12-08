import React from 'react';

interface FormattedTextProps {
  text: string;
  className?: string;
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'div';
}

/**
 * Renderiza o texto formatando discretamente os marcadores [PREENCHER: ...]
 * e aplicando a cor de destaque solicitada (#2DD4BF - verde-azulado/ciano) nos trechos com **destaque**.
 */
export const FormattedText: React.FC<FormattedTextProps> = ({
  text,
  className = '',
  as: Component = 'span'
}) => {
  if (!text) return null;

  // Regex para capturar [PREENCHER: ...] e **texto com ênfase**
  const regex = /(\[PREENCHER(?::\s*[^\]]+)?\]|\*\*[^*]+\*\*)/g;

  if (!regex.test(text)) {
    return <Component className={className}>{text}</Component>;
  }

  const parts = text.split(regex);

  return (
    <Component className={className}>
      {parts.map((part, index) => {
        if (!part) return null;

        if (part.startsWith('[PREENCHER')) {
          return (
            <span
              key={index}
              className="text-slate-400 italic font-normal tracking-normal select-all"
              title="Campo a ser preenchido em content.ts"
            >
              {part}
            </span>
          );
        }

        if (part.startsWith('**') && part.endsWith('**')) {
          const highlightedText = part.slice(2, -2);
          return (
            <strong
              key={index}
              className="font-bold text-[#2DD4BF] tracking-tight inline"
            >
              {highlightedText}
            </strong>
          );
        }

        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </Component>
  );
};
