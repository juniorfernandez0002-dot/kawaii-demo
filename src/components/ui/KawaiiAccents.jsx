import React from 'react';

/* Íconos line-art kawaii para las píldoras de categorías */
export const CategoryLineIcon = ({ category }) => {
  switch (category) {
    case 'TODO':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path d="M5 16h22c0 6.5-5 11-11 11S5 22.5 5 16z" fill="#FFF7ED" stroke="#475569" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 12c0-2 2-3 2-5M15 11c0-2 2-3 2-5M21 12c0-2 2-3 2-5" stroke="#EA7362" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <path d="M7 16c2.5 1.8 5 1.8 9 0s6.5-1.8 9 0" stroke="#F59E0B" strokeWidth="1.6" fill="none" />
        </svg>
      );
    case 'SNACKS':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path d="M8 10h16l-2 17H10L8 10z" fill="#FDE2E4" stroke="#475569" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M7 10h18v3H7z" fill="#F9A8D4" stroke="#475569" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="13" cy="19" r="1.4" fill="#475569" />
          <circle cx="19" cy="19" r="1.4" fill="#475569" />
          <path d="M14.5 21.5q1.5 1.5 3 0" stroke="#475569" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'BEBIDAS':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path d="M9 11h14l-1.8 16h-10.4L9 11z" fill="#FFEDD5" stroke="#475569" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 11c0-2.5 3.6-4.5 8-4.5s8 2 8 4.5H8z" fill="#FDBA74" stroke="#475569" strokeWidth="1.6" />
          <path d="M18 3l-2 10" stroke="#EA7362" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="13" cy="23" r="1.5" fill="#78350F" />
          <circle cx="17" cy="24" r="1.5" fill="#78350F" />
          <circle cx="19" cy="21" r="1.3" fill="#78350F" />
        </svg>
      );
    case 'PELUCHES':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="9.5" cy="9.5" r="3.5" fill="#F3D5B5" stroke="#475569" strokeWidth="1.6" />
          <circle cx="22.5" cy="9.5" r="3.5" fill="#F3D5B5" stroke="#475569" strokeWidth="1.6" />
          <ellipse cx="16" cy="17" rx="9" ry="8" fill="#F3D5B5" stroke="#475569" strokeWidth="1.8" />
          <ellipse cx="16" cy="19.5" rx="3.5" ry="2.5" fill="#FFFBEB" />
          <circle cx="13" cy="15.5" r="1.2" fill="#1E2235" />
          <circle cx="19" cy="15.5" r="1.2" fill="#1E2235" />
          <circle cx="16" cy="18.5" r="1.1" fill="#78350F" />
        </svg>
      );
    case 'K-POP':
    default:
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path d="M14 17h4v10a2 2 0 0 1-4 0V17z" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
          <circle cx="16" cy="11.5" r="6.5" fill="#FBCFE8" stroke="#475569" strokeWidth="1.8" />
          <path d="M16 14.8l-2.6-2.4a1.8 1.8 0 0 1 2.6-2.4 1.8 1.8 0 0 1 2.6 2.4L16 14.8z" fill="#F43F5E" />
        </svg>
      );
  }
};

/* Conejito rosa pastel asomando en la esquina inferior izquierda de Categorías */
export const PeekBunnySvg = () => (
  <svg viewBox="0 0 100 110" className="w-16 h-18 select-none pointer-events-none" aria-hidden="true">
    <ellipse cx="32" cy="28" rx="10" ry="22" transform="rotate(-18 32 28)" fill="#FAD1E6" stroke="#6B4F4F" strokeWidth="2.8" />
    <ellipse cx="32" cy="30" rx="5" ry="13" transform="rotate(-18 32 30)" fill="#F9A8D4" />
    <ellipse cx="58" cy="24" rx="10" ry="22" transform="rotate(8 58 24)" fill="#FAD1E6" stroke="#6B4F4F" strokeWidth="2.8" />
    <ellipse cx="58" cy="26" rx="5" ry="13" transform="rotate(8 58 26)" fill="#F9A8D4" />
    <ellipse cx="52" cy="64" rx="32" ry="28" fill="#FCE7F3" stroke="#6B4F4F" strokeWidth="2.8" />
    <circle cx="38" cy="64" r="3.2" fill="#4A2E2B" />
    <circle cx="62" cy="60" r="3.2" fill="#4A2E2B" />
    <ellipse cx="33" cy="70" rx="5" ry="3" fill="#FDA4AF" opacity="0.75" />
    <ellipse cx="67" cy="66" rx="5" ry="3" fill="#FDA4AF" opacity="0.75" />
    <path d="M47 65q3 3 6 0" stroke="#6B4F4F" strokeWidth="2" strokeLinecap="round" fill="none" />
    <circle cx="80" cy="72" r="8" fill="#FCE7F3" stroke="#6B4F4F" strokeWidth="2.6" />
  </svg>
);

/* Pandita tierno asomando arriba a la derecha de la 3ra tarjeta */
export const PeekPandaSvg = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16 select-none pointer-events-none" aria-hidden="true">
    <circle cx="28" cy="28" r="10" fill="#332E38" />
    <circle cx="66" cy="22" r="10" fill="#332E38" />
    <ellipse cx="48" cy="52" rx="30" ry="26" fill="#FFFFFF" stroke="#332E38" strokeWidth="2.8" />
    <ellipse cx="37" cy="50" rx="7" ry="9" transform="rotate(-14 37 50)" fill="#332E38" />
    <ellipse cx="59" cy="48" rx="7" ry="9" transform="rotate(14 59 48)" fill="#332E38" />
    <circle cx="38" cy="49" r="2.2" fill="#FFFFFF" />
    <circle cx="58" cy="47" r="2.2" fill="#FFFFFF" />
    <ellipse cx="49" cy="57" rx="3" ry="2" fill="#332E38" />
    <ellipse cx="28" cy="59" rx="4.5" ry="2.5" fill="#FDA4AF" opacity="0.7" />
    <ellipse cx="68" cy="56" rx="4.5" ry="2.5" fill="#FDA4AF" opacity="0.7" />
    <circle cx="30" cy="74" r="9" fill="#332E38" />
    <circle cx="66" cy="72" r="9" fill="#332E38" />
  </svg>
);

/* Osito café suave asomando abajo a la derecha del grid */
export const PeekTeddySvg = () => (
  <svg viewBox="0 0 100 100" className="w-16 h-16 select-none pointer-events-none" aria-hidden="true">
    <circle cx="30" cy="26" r="10" fill="#D4A373" stroke="#5C4033" strokeWidth="2.8" />
    <circle cx="70" cy="26" r="10" fill="#D4A373" stroke="#5C4033" strokeWidth="2.8" />
    <circle cx="30" cy="26" r="5" fill="#FDE68A" opacity="0.7" />
    <circle cx="70" cy="26" r="5" fill="#FDE68A" opacity="0.7" />
    <ellipse cx="50" cy="52" rx="30" ry="26" fill="#E6B88A" stroke="#5C4033" strokeWidth="2.8" />
    <ellipse cx="50" cy="59" rx="11" ry="8" fill="#FFFBEB" />
    <circle cx="39" cy="48" r="3" fill="#3E2723" />
    <circle cx="61" cy="48" r="3" fill="#3E2723" />
    <ellipse cx="50" cy="56" rx="3.2" ry="2.2" fill="#5C4033" />
    <ellipse cx="31" cy="56" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.65" />
    <ellipse cx="69" cy="56" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.65" />
    <circle cx="32" cy="76" r="8.5" fill="#E6B88A" stroke="#5C4033" strokeWidth="2.6" />
  </svg>
);

/* Moñito rosa pastel para acento en tarjeta del carrito */
export const PastelBowSvg = () => (
  <svg viewBox="0 0 48 32" className="w-8 h-6 select-none pointer-events-none drop-shadow-sm" aria-hidden="true">
    <path d="M22 16C14 8 5 7 4 15c-1 7 8 10 18 2z" fill="#FDA4AF" stroke="#9D4E63" strokeWidth="2" strokeLinejoin="round" />
    <path d="M26 16c8-8 17-9 18-1 1 7-8 10-18 2z" fill="#FDA4AF" stroke="#9D4E63" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="24" cy="16" r="4.5" fill="#FECDD3" stroke="#9D4E63" strokeWidth="2" />
  </svg>
);

/* Florecita lila pastel para el botón de papelera */
export const PastelFlowerSvg = () => (
  <svg viewBox="0 0 36 36" className="w-5 h-5 select-none pointer-events-none" aria-hidden="true">
    <circle cx="18" cy="8" r="5" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="1.5" />
    <circle cx="27" cy="14" r="5" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="1.5" />
    <circle cx="24" cy="24" r="5" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="1.5" />
    <circle cx="12" cy="24" r="5" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="1.5" />
    <circle cx="9" cy="14" r="5" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="1.5" />
    <circle cx="18" cy="17" r="4" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.4" />
  </svg>
);

/* Estrellita pastel redondeada */
export const PastelStarSvg = () => (
  <svg viewBox="0 0 36 36" className="w-6 h-6 select-none pointer-events-none drop-shadow-sm" aria-hidden="true">
    <path
      d="M18 4l3.8 8.4 9.2 1-6.9 6.2 1.9 9L18 24l-8 4.6 1.9-9L5 13.4l9.2-1z"
      fill="#BAE6FD"
      stroke="#64748B"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

/* Doodles minimalistas flotantes para el fondo de Top Semanal */
export const DoodleSnackSvg = () => (
  <svg viewBox="0 0 40 46" className="w-9 h-10 select-none pointer-events-none" aria-hidden="true">
    <path d="M9 10l4-4h14l4 4v26l-4 4H13l-4-4V10z" fill="#FEF3C7" stroke="#6B4F4F" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="20" cy="23" r="6" fill="#FDA4AF" stroke="#6B4F4F" strokeWidth="1.6" />
    <path d="M12 10h16M12 36h16" stroke="#6B4F4F" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const DoodleRamenSvg = () => (
  <svg viewBox="0 0 44 44" className="w-9 h-9 select-none pointer-events-none" aria-hidden="true">
    <path d="M10 18h24l-2.5 17h-19L10 18z" fill="#FDE68A" stroke="#6B4F4F" strokeWidth="2" strokeLinejoin="round" />
    <ellipse cx="22" cy="18" rx="13" ry="3.5" fill="#FED7AA" stroke="#6B4F4F" strokeWidth="1.8" />
    <path d="M16 11c0-2 2-3 2-5M22 10c0-2 2-3 2-5M28 11c0-2 2-3 2-5" stroke="#EA7362" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
);

export const DoodleBobaSvg = () => (
  <svg viewBox="0 0 40 48" className="w-9 h-11 select-none pointer-events-none" aria-hidden="true">
    <path d="M11 16h18l-2 22H13l-2-22z" fill="#FBCFE8" stroke="#6B4F4F" strokeWidth="2" strokeLinejoin="round" />
    <path d="M10 16c0-3 4.5-5 10-5s10 2 10 5H10z" fill="#FCE7F3" stroke="#6B4F4F" strokeWidth="1.8" />
    <path d="M23 5l-2 11" stroke="#EA7362" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="16" cy="33" r="1.7" fill="#4A2E2B" />
    <circle cx="21" cy="34" r="1.7" fill="#4A2E2B" />
    <circle cx="24" cy="30" r="1.5" fill="#4A2E2B" />
  </svg>
);

export const DoodleGiftSvg = () => (
  <svg viewBox="0 0 42 42" className="w-9 h-9 select-none pointer-events-none" aria-hidden="true">
    <rect x="8" y="16" width="26" height="19" rx="3" fill="#DDD6FE" stroke="#6B4F4F" strokeWidth="2" />
    <rect x="6" y="12" width="30" height="6" rx="2" fill="#BAE6FD" stroke="#6B4F4F" strokeWidth="2" />
    <path d="M21 12v23" stroke="#EA7362" strokeWidth="2.4" />
    <path d="M21 12c-4-5-9-3-7 0h7zm0 0c4-5 9-3 7 0h-7z" fill="#FDA4AF" stroke="#6B4F4F" strokeWidth="1.6" />
  </svg>
);

export const DoodleCandySvg = () => (
  <svg viewBox="0 0 44 36" className="w-9 h-8 select-none pointer-events-none" aria-hidden="true">
    <path d="M10 18l-6-5v10l6-5zm24 0l6-5v10l-6-5z" fill="#C4B5FD" stroke="#6B4F4F" strokeWidth="1.8" strokeLinejoin="round" />
    <ellipse cx="22" cy="18" rx="10" ry="7" fill="#FBCFE8" stroke="#6B4F4F" strokeWidth="2" />
    <path d="M17 13c2 3 2 7 0 10M24 12c2 4 2 8 0 12" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
);
