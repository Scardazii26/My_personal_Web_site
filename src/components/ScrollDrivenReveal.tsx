import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

interface ScrollDrivenRevealProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // Intensidade do parallax sutil (0.1 a 0.3 recomendado para sobriedade)
  initialY?: number; // Deslocamento inicial de entrada (pixels)
  staggerIndex?: number; // Índice para criar profundidade sutil entre itens adjacentes
}

/**
 * Componente de revelação guiada pela rolagem (scroll-driven) com parallax sutil.
 * 
 * - O progresso da entrada e do deslocamento é diretamente atrelado ao scroll da página.
 * - Adiciona um efeito de profundidade física e refinada, mantendo total sobriedade executiva.
 * - Respeita rigorosamente a diretiva prefers-reduced-motion do usuário.
 */
export const ScrollDrivenReveal: React.FC<ScrollDrivenRevealProps> = ({
  children,
  className = '',
  speed = 0.25,
  initialY = 28,
  staggerIndex = 0
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Monitora a passagem do elemento pelo campo de visão (viewport)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'end 10%']
  });

  // Cálculo de profundidade sutil baseada no staggerIndex
  const calculatedInitialY = initialY + staggerIndex * 10;
  const parallaxDelta = 16 * speed * (1 + staggerIndex * 0.2);

  // Opacidade: surge suavemente entre 0% e 25% de entrada
  const opacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);

  // Translação vertical (Parallax sutil orientado ao scroll):
  // 1. Inicia ligeiramente abaixo (calculatedInitialY)
  // 2. Atinge a posição natural ao redor de 35% de scroll
  // 3. Desloca-se suavemente com o fluxo de rolagem (-parallaxDelta)
  const y = useTransform(
    scrollYProgress,
    [0, 0.35, 0.7, 1],
    [calculatedInitialY, 0, -parallaxDelta * 0.5, -parallaxDelta]
  );

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};
