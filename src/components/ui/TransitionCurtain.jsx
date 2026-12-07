import React from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';

const CottonEdgeCloud = ({ className = '', tint = '#E4ECFE' }) => (
  <svg
    viewBox="0 0 240 112"
    className={`h-auto pointer-events-none select-none drop-shadow-[0_10px_20px_rgba(30,58,138,0.12)] ${className}`}
    aria-hidden="true"
  >
    <path
      d="M48 96 H192 C212 96 226 83 226 67 C226 52 215 41 200 38 C194 20 176 9 154 9 C136 9 120 17 111 30 C103 24 93 21 81 21 C57 21 38 38 37 59 C23 63 14 72 14 82 C14 91 26 96 48 96 Z"
      fill="#FFFFFF"
    />
    <path
      d="M44 90 H196 C206 90 214 85 216 78 C205 83 193 85 180 85 H56 C41 85 31 83 24 78 C27 86 35 90 44 90 Z"
      fill={tint}
      opacity="0.85"
    />
  </svg>
);

const TransitionCurtain = ({ warpData }) => (
  <AnimatePresence>
    {warpData && (
      <Motion.div
        role="status"
        aria-live="polite"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="fixed inset-0 z-[2500] pointer-events-none flex flex-col items-center justify-center overflow-hidden px-4 select-none"
        style={{
          background:
            'linear-gradient(180deg, #27A7F5 0%, #7BBDF9 42%, #C9D2F5 76%, #FFF5EE 100%)',
        }}
      >
        {/* Rayos de luz suaves integrados en el tono azul */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            background:
              'repeating-conic-gradient(from 0deg at 50% 45%, rgba(255,255,255,0.55) 0deg 10deg, transparent 10deg 22deg)',
            maskImage: 'radial-gradient(circle at 50% 45%, black 12%, transparent 62%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 45%, black 12%, transparent 62%)',
          }}
        />

        {/* Nubes 3D suaves de algodón de azúcar en laterales/base */}
        <CottonEdgeCloud
          tint="#FBCFE8"
          className="w-40 sm:w-56 absolute -left-8 top-14 opacity-90"
        />
        <CottonEdgeCloud
          tint="#DBEAFE"
          className="w-44 sm:w-64 absolute -right-10 bottom-10 opacity-95"
        />
        <CottonEdgeCloud
          tint="#E8E2F8"
          className="hidden sm:block w-52 absolute left-8 bottom-8 opacity-85"
        />

        {/* Destellos minimalistas pastel */}
        <span aria-hidden="true" className="absolute top-[22%] left-[22%] text-white text-xl opacity-90">
          ✦
        </span>
        <span aria-hidden="true" className="absolute top-[25%] right-[24%] text-[#FFE4D6] text-2xl opacity-95">
          ✦
        </span>
        <span aria-hidden="true" className="absolute bottom-[28%] left-[28%] text-[#E8E2F8] text-lg opacity-90">
          ✦
        </span>
        <span aria-hidden="true" className="absolute bottom-[26%] right-[27%] text-[#FF5A26] text-base opacity-80">
          ✦
        </span>

        {/* Insignia central caramelo "KAWAII DROP →" */}
        <div className="relative z-10 flex flex-col items-center gap-3.5">
          <Motion.div
            initial={{ scale: 0.85, opacity: 0, rotate: -2 }}
            animate={{ scale: 1, opacity: 1, rotate: -2 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14 }}
            className="relative overflow-hidden rounded-full border-2 border-[#FFF3B0] px-8 sm:px-11 py-3.5 sm:py-4 flex items-center gap-2.5 sm:gap-3"
            style={{
              background: 'linear-gradient(180deg, #FFE866 0%, #FFD600 62%, #F5B800 100%)',
              boxShadow:
                '0 8px 0 #FF5A26, 0 18px 34px rgba(255, 90, 38, 0.34), inset 0 3px 6px rgba(255, 255, 255, 0.7)',
            }}
          >
            {/* Shimmer diagonal suave */}
            <Motion.span
              aria-hidden="true"
              initial={{ x: '-140%' }}
              animate={{ x: '260%' }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              className="absolute inset-y-0 w-20 -skew-x-20 bg-gradient-to-r from-transparent via-white/55 to-transparent pointer-events-none"
            />

            <span className="relative z-10 font-kawaii-bubbly text-2xl sm:text-4xl tracking-tight uppercase leading-none flex items-center gap-2">
              <span className="text-[#1E2235]">{warpData.lead}</span>
              <span className="text-[#FF5A26]">{warpData.accent}</span>
            </span>

            <Motion.span
              aria-hidden="true"
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 font-extrabold text-2xl sm:text-3xl text-[#1E2235] leading-none"
            >
              →
            </Motion.span>
          </Motion.div>

          {/* Micro-etiqueta limpia inferior */}
          <Motion.p
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.25, delay: 0.08 }}
            className="rounded-full bg-white/80 backdrop-blur-xs border border-white/90 px-4 py-1 text-[11px] sm:text-xs font-bold text-[#1E2235] shadow-xs"
          >
            {warpData.subtitle}
          </Motion.p>
        </div>
      </Motion.div>
    )}
  </AnimatePresence>
);

export default TransitionCurtain;
