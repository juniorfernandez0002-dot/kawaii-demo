import React, { useEffect, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import animeGirl from '../../assets/images/anime-girl.webp';

const getIsMobile = () =>
  typeof window !== 'undefined' ? window.innerWidth < 768 : false;

const DRIFT_CLOUDS = [
  { id: 'mc1', top: '10%', direction: 'right', duration: 36, delay: -9, scale: 0.9, opacity: 0.65 },
  { id: 'mc2', top: '26%', direction: 'left', duration: 30, delay: -15, scale: 1.05, opacity: 0.55 },
];

const SoftCloudSvg = () => (
  <svg viewBox="0 0 240 110" className="w-40 sm:w-56 md:w-64 h-auto" aria-hidden="true">
    <path
      d="M48 96 H192 C212 96 226 83 226 67 C226 52 215 41 200 38 C194 20 176 9 154 9 C136 9 120 17 111 30 C103 24 93 21 81 21 C57 21 38 38 37 59 C23 63 14 72 14 82 C14 91 26 96 48 96 Z"
      fill="#FFFFFF"
    />
    <path
      d="M44 89 H196 C206 89 214 84 216 77 C205 82 193 84 180 84 H56 C41 84 31 82 24 77 C27 85 35 89 44 89 Z"
      fill="#E0F2FE"
    />
  </svg>
);

// Nube base anclada que continúa la estética de la nube pedestal del Hero y oculta el corte inferior
const BaseCloudDividerSvg = () => (
  <svg
    viewBox="0 0 560 140"
    className="w-[340px] sm:w-[480px] md:w-[560px] h-auto drop-shadow-[0_6px_0_rgba(0,0,0,0.9)]"
    aria-hidden="true"
  >
    <path
      d="M52 126 H508 C536 126 552 108 552 88 C552 69 534 55 508 52 C499 28 472 12 438 12 C412 12 389 22 376 38 C360 18 330 6 294 6 C256 6 224 20 208 42 C194 28 173 20 148 20 C110 20 80 43 76 72 C44 75 16 90 16 107 C16 120 34 126 52 126 Z"
      fill="#FFFFFF"
      stroke="#000000"
      strokeWidth="6"
      strokeLinejoin="round"
    />
    <path
      d="M46 115 H514 C529 115 538 107 541 98 C526 105 506 108 484 108 H84 C60 108 42 105 30 99 C33 109 39 115 46 115 Z"
      fill="#BAE6FD"
      opacity="0.85"
    />
  </svg>
);

const MarqueeBanner = () => {
  const [isMobile, setIsMobile] = useState(getIsMobile);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const messages = [
    '50% OFF RAMEN',
    '東京・ソウル直送',
    'ENVÍO GRATIS +S/120',
    'K-POP NEW DROP',
    '激安セール!!',
  ];

  return (
    <section
      aria-label="Promoción Mega Sale"
      className="relative w-full h-[470px] sm:h-[550px] md:h-[610px] flex flex-col items-center justify-end select-none overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #BAE6FD 0%, #7DD3FC 36%, #38BDF8 62%, #0D1B2A 84%, #050505 100%)',
      }}
    >
      {/* NUBES SUAVES PARA CONTINUIDAD ATMOSFÉRICA CON EL HERO */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        {DRIFT_CLOUDS.map((cloud) => {
          const fromX = cloud.direction === 'right' ? '-25vw' : '110vw';
          const toX = cloud.direction === 'right' ? '110vw' : '-25vw';
          return (
            <Motion.div
              key={cloud.id}
              className="absolute left-0 will-change-transform"
              style={{ top: cloud.top, opacity: cloud.opacity }}
              initial={{ x: fromX, scale: cloud.scale }}
              animate={{ x: [fromX, toX] }}
              transition={{
                repeat: Infinity,
                duration: cloud.duration,
                ease: 'linear',
                delay: cloud.delay,
              }}
            >
              <SoftCloudSvg />
            </Motion.div>
          );
        })}
      </div>

      {/* RESPLANDOR BLANCO DETRÁS DE LA MASCOTA ANIME */}
      <div
        aria-hidden="true"
        className="absolute top-[18%] left-1/2 -translate-x-1/2 w-64 sm:w-80 h-64 sm:h-80 rounded-full bg-white/55 blur-[48px] pointer-events-none z-[2]"
      />

      {/* TIPOGRAFÍA ASIÁTICA FLOTANDO LIBRE EN LOS COSTADOS (ESTILO HERO) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none z-[5]">
        <span
          className="font-jp-heavy absolute top-[14%] left-[8%] text-3xl xl:text-4xl text-yellow-300 -rotate-12 drop-shadow-[4px_4px_0_#000]"
          style={{ WebkitTextStroke: '1.8px #000' }}
        >
          超お買得!!
        </span>
        <span
          className="font-kr-heavy absolute top-[14%] right-[8%] text-3xl xl:text-4xl text-pink-500 rotate-12 drop-shadow-[4px_4px_0_#000]"
          style={{ WebkitTextStroke: '1.8px #000' }}
        >
          한정 특가★
        </span>
      </div>

      {/* DESTELLOS ✦ ARCADE SINCRONIZADOS */}
      <div className="absolute inset-0 pointer-events-none z-[4]">
        <Motion.span
          animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.7, 1, 0.7] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="absolute top-[18%] left-[18%] sm:left-[26%] text-2xl sm:text-3xl text-yellow-300 font-black drop-shadow-[2px_2px_0_#000]"
        >
          ✦
        </Motion.span>
        <Motion.span
          animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.7, 1, 0.7] }}
          transition={{ repeat: Infinity, duration: 2.2, delay: 0.9, ease: 'easeInOut' }}
          className="absolute top-[16%] right-[18%] sm:right-[26%] text-2xl sm:text-3xl text-pink-400 font-black drop-shadow-[2px_2px_0_#000]"
        >
          ✦
        </Motion.span>
      </div>

      {/* CAPA TRASERA PERSONAJE */}
      <div className="absolute inset-x-0 bottom-4 sm:bottom-6 h-[90%] md:h-[94%] flex justify-center items-end z-10 pointer-events-none">
        <img
          src={animeGirl}
          className="w-auto h-full object-contain brightness-95"
          alt=""
        />
      </div>

      {/* CINTA MARQUEE AMARILLA INTERMEDIA CON COPY BILINGÜE DE ALTO IMPACTO */}
      <div className="relative z-20 w-full mb-16 sm:mb-24 md:mb-28">
        <div className="w-[108%] -ml-[4%] bg-yellow-400 border-y-[5px] md:border-y-[7px] border-black py-3.5 sm:py-5 md:py-7 shadow-[0_8px_0_0_#FF5F00] -rotate-2 overflow-hidden">
          <Motion.div
            className="flex whitespace-nowrap gap-8 md:gap-14 will-change-transform items-center"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              duration: isMobile ? 16 : 22,
              ease: 'linear',
            }}
          >
            {[...messages, ...messages, ...messages].map((msg, i) => (
              <span
                key={i}
                className="font-jp-heavy text-2xl sm:text-5xl md:text-6xl italic uppercase text-black flex items-center gap-6"
              >
                <span>{msg}</span>
                <span className="text-[#FF5F00]">★</span>
              </span>
            ))}
          </Motion.div>
        </div>
      </div>

      {/* CAPA DELANTERA TORSO/CABEZA SOBRE LA CINTA AMARILLA */}
      <div className="absolute inset-x-0 bottom-4 sm:bottom-6 h-[90%] md:h-[94%] flex justify-center items-end z-30 pointer-events-none">
        <img
          src={animeGirl}
          className="w-auto h-full object-contain"
          style={{
            clipPath: isMobile ? 'inset(0% 0% 42% 0%)' : 'inset(0% 0% 40% 0%)',
          }}
          alt="Mascota Anime Kawaii Shop"
        />
      </div>

      {/* NUBE BASE ANCLADA QUE TAPA EL CORTE INFERIOR DE LAS PIERNAS Y CONECTA CON EL CATÁLOGO OSCURO */}
      <div className="relative z-35 pointer-events-none -mb-12 sm:-mb-14 flex justify-center">
        <BaseCloudDividerSvg />
      </div>

      {/* BANNER INFERIOR INTEGRADO SOBRE LA NUBE Y LA TRANSICIÓN AL CATÁLOGO */}
      <div className="relative z-40 mb-4 sm:mb-6 px-3 flex flex-col items-center">
        <Motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          className="bg-[#00E5FF] border-[4px] md:border-[6px] border-black px-5 sm:px-10 py-2.5 md:py-4 shadow-[6px_6px_0_0_#FF5F00] -rotate-1"
        >
          <p className="text-black font-[1000] text-center text-xl sm:text-4xl md:text-5xl italic uppercase leading-none tracking-tighter whitespace-nowrap flex items-center gap-2.5 sm:gap-3">
            <span className="bg-black text-yellow-300 font-black text-xs sm:text-lg px-2.5 py-1 border-2 border-black not-italic">
              開催中!
            </span>
            <span>MEGA SALE OPEN</span>
            <span className="font-kr-heavy text-sm sm:text-2xl text-black not-italic">
              오픈★
            </span>
          </p>
        </Motion.div>
      </div>
    </section>
  );
};

export default MarqueeBanner;
