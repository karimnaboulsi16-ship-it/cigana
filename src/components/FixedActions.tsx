import React from 'react';
import { PACKAGES_SECTION_ID, scrollToPackages } from '../data/ciganaLuna';

export const FixedActions: React.FC = () => {
  const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToPackages();
  };

  return (
    <a
      href={`#${PACKAGES_SECTION_ID}`}
      onClick={handleScrollClick}
      className="cta-pulse-float fixed top-3 right-3 z-50 inline-flex items-center justify-center rounded-lg bg-gradient-to-b from-[#ebd070] via-[#d4af37] to-[#b89122] px-3 py-2 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.02em] leading-tight text-[#0d0616] transition-transform duration-150 hover:brightness-105 active:scale-95 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white overflow-hidden"
    >
      QUERO MINHAS RESPOSTAS AGORA
    </a>
  );
};
