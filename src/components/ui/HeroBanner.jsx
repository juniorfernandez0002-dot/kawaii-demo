import React, { useEffect, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

import catHappy from '../../assets/images/cathapy.webp';
import cutoutRamen from '../../assets/cutouts/cutout-ramen.webp';
import cutoutPuppy from '../../assets/cutouts/cutout-puppy.webp';
import cutoutBoba from '../../assets/cutouts/cutout-boba.webp';
import cutoutKitty from '../../assets/cutouts/cutout-kitty.webp';

import { productsData } from '../../data/products';
import useCartStore from '../../store/useCartStore';
import {
  DoodleSnackSvg,
  DoodleGiftSvg,
} from './KawaiiAccents';

const getIsMobile = () =>
  typeof window !== 'undefined' ? window.innerWidth < 1024 : false;

/* Nubes suaves 3D algodón de azúcar en el cielo */
const FAR_CLOUDS = [
  { id: 'fc1', top: '9%', direction: 'right', duration: 36, delay: -8, scale: 0.9, opacity: 0.85, tint: 'pink' },
  { id: 'fc2', top: '24%', direction: 'left', duration: 42, delay: -18, scale: 0.72, opacity: 0.75, tint: 'white' },
  { id: 'fc3', top: '60%', direction: 'right', duration: 32, delay: -12, scale: 0.95, opacity: 0.8, tint: 'lilac' },
];

const SPARKLES = [
  { id: 's1', top: '12%', left: '28%', color: 'text-[#FEF08A]', size: 'text-xl md:text-2xl', delay: 0 },
  { id: 's2', top: '16%', right: '26%', color: 'text-[#FBCFE8]', size: 'text-xl md:text-2xl', delay: 0.5 },
  { id: 's3', top: '48%', left: '26%', color: 'text-white', size: 'text-lg md:text-2xl', delay: 0.9 },
  { id: 's4', top: '46%', right: '26%', color: 'text-[#FEF08A]', size: 'text-lg md:text-2xl', delay: 1.3 },
  { id: 's5', top: '76%', left: '24%', color: 'text-white', size: 'text-base md:text-xl', delay: 0.7 },
  { id: 's6', top: '75%', right: '24%', color: 'text-[#FBCFE8]', size: 'text-base md:text-xl', delay: 1.6 },
];

/* Nube 3D pastel algodón de azúcar sin bordes negros */
const CottonSkyCloudSvg = ({ tint = 'white' }) => {
  const fillBottom =
    tint === 'pink' ? '#FBCFE8' : tint === 'lilac' ? '#DDD6FE' : '#DBEAFE';
  return (
    <svg
      viewBox="0 0 240 112"
      className="w-36 sm:w-52 md:w-56 h-auto drop-shadow-[0_10px_18px_rgba(30,64,175,0.12)]"
      aria-hidden="true"
    >
      <path
        d="M48 96 H192 C212 96 226 83 226 67 C226 52 215 41 200 38 C194 20 176 9 154 9 C136 9 120 17 111 30 C103 24 93 21 81 21 C57 21 38 38 37 59 C23 63 14 72 14 82 C14 91 26 96 48 96 Z"
        fill="#FFFFFF"
      />
      <path
        d="M44 90 H196 C206 90 214 85 216 78 C205 83 193 85 180 85 H56 C41 85 31 83 24 78 C27 86 35 90 44 90 Z"
        fill={fillBottom}
        opacity="0.85"
      />
    </svg>
  );
};

/* Gran nube pedestal mullida 3D blanca y lavanda suave bajo el gato */
const PedestalCloudSvg = () => (
  <svg
    viewBox="0 0 560 155"
    className="w-[320px] sm:w-[460px] md:w-[530px] h-auto"
    aria-hidden="true"
  >
    <defs>
      <filter id="pedestalShadow" x="-12%" y="-12%" width="124%" height="132%">
        <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#6077C8" floodOpacity="0.22" />
      </filter>
      <linearGradient id="pedestalBody" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="72%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#DDE7FF" />
      </linearGradient>
    </defs>
    <path
      d="M62 132 H498 C532 132 550 112 550 90 C550 70 532 54 506 51 C497 26 470 10 436 10 C410 10 387 21 374 37 C358 17 328 5 292 5 C254 5 222 19 206 41 C192 27 171 19 146 19 C108 19 78 42 74 72 C42 75 14 91 14 109 C14 123 32 132 62 132 Z"
      fill="url(#pedestalBody)"
      stroke="#FFFFFF"
      strokeWidth="3"
      filter="url(#pedestalShadow)"
    />
  </svg>
);

/* Título curvado fluido "SUPER PRECIOS!!" estilo caramelo amarillo-naranja con borde blanco y contorno lila */
const CurvedSuperPreciosSvg = () => (
  <svg
    viewBox="0 0 560 220"
    className="w-[320px] sm:w-[480px] md:w-[540px] h-auto overflow-visible pointer-events-none select-none"
    aria-label="SUPER PRECIOS!!"
  >
    <defs>
      <path id="superPreciosArc" d="M 54 202 A 226 184 0 0 1 506 202" />
      <linearGradient id="candyArcGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFE55C" />
        <stop offset="48%" stopColor="#FF9E3D" />
        <stop offset="100%" stopColor="#FF5A2A" />
      </linearGradient>
      <filter id="arcCandyShadow" x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#5B46A8" floodOpacity="0.34" />
      </filter>
    </defs>

    {/* Capa 1: contorno exterior lila muy fino + sombra 3D */}
    <text
      className="font-kawaii-bubbly"
      fontSize="54"
      fontWeight="700"
      letterSpacing="1.5"
      fill="none"
      stroke="#8B7CE8"
      strokeWidth="15"
      strokeLinejoin="round"
      filter="url(#arcCandyShadow)"
    >
      <textPath href="#superPreciosArc" startOffset="50%" textAnchor="middle">
        SUPER PRECIOS!!
      </textPath>
    </text>

    {/* Capa 2: borde de glaseado / pegatina blanco */}
    <text
      className="font-kawaii-bubbly"
      fontSize="54"
      fontWeight="700"
      letterSpacing="1.5"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="9.5"
      strokeLinejoin="round"
    >
      <textPath href="#superPreciosArc" startOffset="50%" textAnchor="middle">
        SUPER PRECIOS!!
      </textPath>
    </text>

    {/* Capa 3: relleno degradado caramelo amarillo → naranja encendido */}
    <text
      className="font-kawaii-bubbly"
      fontSize="54"
      fontWeight="700"
      letterSpacing="1.5"
      fill="url(#candyArcGrad)"
    >
      <textPath href="#superPreciosArc" startOffset="50%" textAnchor="middle">
        SUPER PRECIOS!!
      </textPath>
    </text>

    {/* Pequeñas estrellas y destellos alrededor del arco */}
    <text x="64" y="138" fontSize="18" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="1">✦</text>
    <text x="150" y="54" fontSize="14" fill="#FFFFFF">✦</text>
    <text x="404" y="52" fontSize="15" fill="#FEF08A">✦</text>
    <text x="488" y="134" fontSize="18" fill="#FBCFE8" stroke="#FFFFFF" strokeWidth="1">✦</text>
  </svg>
);

/* Sello festivo "-27% FLASH!" con acabado sticker blanco sin borde negro */
const BurstDiscountSeal = () => (
  <Motion.div
    animate={{ scale: [1, 1.07, 1], rotate: [-6, 5, -6] }}
    transition={{ repeat: Infinity, duration: 2.3, ease: 'easeInOut' }}
    className="relative flex items-center justify-center w-22 h-22 sm:w-26 sm:h-26 select-none pointer-events-none will-change-transform"
  >
    <svg
      viewBox="0 0 120 120"
      className="w-full h-full drop-shadow-[0_6px_14px_rgba(30,58,138,0.22)]"
      aria-hidden="true"
    >
      <polygon
        points="60,4 72,22 94,10 92,33 115,35 102,55 117,74 96,81 102,104 79,99 70,116 55,101 35,114 34,92 12,94 21,73 4,58 22,45 12,23 34,26 40,6"
        fill="#FDE047"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none -rotate-6">
      <span className="font-kawaii-bubbly text-[9px] sm:text-[10px] text-[#1E2235]">激安!!</span>
      <span className="font-kawaii-bubbly text-xl sm:text-2xl text-[#EA4335] leading-none">-27%</span>
      <span className="text-[8px] sm:text-[9px] font-extrabold text-[#1E2235] uppercase tracking-tight">
        FLASH!
      </span>
    </div>
  </Motion.div>
);

/* Tarjeta flotante kawaii-editorial de acceso rápido para los 4 productos destacados */
const FloatingProductCard = ({
  title,
  img,
  price,
  badgeText,
  floatDelay,
  onClick,
}) => (
  <Motion.button
    type="button"
    onClick={onClick}
    animate={{ y: [0, -7, 0] }}
    transition={{ repeat: Infinity, duration: 3.4, delay: floatDelay, ease: 'easeInOut' }}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.96 }}
    className="group relative w-[150px] xl:w-[168px] rounded-[22px] bg-white/95 border-[1.5px] border-white p-2.5 shadow-[0_12px_28px_rgba(30,58,138,0.18)] flex flex-col items-center cursor-pointer will-change-transform text-center"
    title={`${title} — Clic para agregar a tu bolsa`}
  >
    <span className="text-[11px] font-extrabold text-[#1E2235] leading-tight mb-1.5 truncate w-full px-1">
      {title}
    </span>

    <div className="relative w-full h-[94px] xl:h-[106px] rounded-2xl bg-[#F8FAFF] border border-[#E2E8F8] flex items-center justify-center p-1.5 overflow-hidden">
      {badgeText && (
        <span className="absolute top-1.5 right-1.5 z-10 rounded-full bg-[#EA4335] text-white text-[9px] font-extrabold px-2 py-0.5 shadow-sm">
          {badgeText}
        </span>
      )}
      <img
        src={img}
        alt={title}
        decoding="async"
        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
      />
    </div>

    <div className="mt-2 -mb-0.5 rounded-full bg-white border border-[#CBD5F5] px-3.5 py-0.5 shadow-sm text-[11px] font-extrabold text-[#1E2235] tabular-nums group-hover:bg-[#EA7362] group-hover:text-white group-hover:border-[#EA7362] transition-colors">
      S/ {Number(price).toFixed(2)}
    </div>
  </Motion.button>
);

const HeroBanner = ({ onBuyNow, onSelectKpop, onQuickAdd }) => {
  const [isMobile, setIsMobile] = useState(getIsMobile);
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleQuickProduct = (product) => {
    if (!product) return;
    addToCart(product);
    onQuickAdd?.(product.name);
  };

  const prodRamen = productsData.find((p) => p.id === 1);
  const prodKitty = productsData.find((p) => p.id === 5);
  const prodBoba = productsData.find((p) => p.id === 9);
  const prodPuppy = productsData.find((p) => p.id === 10);

  return (
    <section
      className="relative w-full flex-1 overflow-hidden flex flex-col justify-center items-center py-6 lg:py-8 select-none"
      style={{
        background:
          'linear-gradient(180deg, #1E9DF2 0%, #5AC3FA 56%, #B4D2FC 82%, #EBE2FA 93%, #FFF2E8 100%)',
      }}
    >
      {/* Rayos de luz descendentes suaves integrados en el cielo */}
      <Motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 54, ease: 'linear' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-25 pointer-events-none z-[1] will-change-transform"
        style={{
          background:
            'repeating-conic-gradient(from 0deg, rgba(255,255,255,0.55) 0deg 8deg, transparent 8deg 18deg)',
          maskImage: 'radial-gradient(circle, black 14%, transparent 56%)',
          WebkitMaskImage: 'radial-gradient(circle, black 14%, transparent 56%)',
        }}
      />

      {/* Nubes algodón de azúcar flotantes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]">
        {FAR_CLOUDS.map((cloud) => {
          const fromX = cloud.direction === 'right' ? '-26vw' : '108vw';
          const toX = cloud.direction === 'right' ? '108vw' : '-26vw';
          return (
            <Motion.div
              key={cloud.id}
              className="absolute left-0 will-change-transform"
              style={{ top: cloud.top, opacity: cloud.opacity }}
              initial={{ x: fromX, scale: cloud.scale }}
              animate={{ x: [fromX, toX], y: [0, -5, 0, 5, 0] }}
              transition={{
                x: { repeat: Infinity, duration: cloud.duration, ease: 'linear', delay: cloud.delay },
                y: { repeat: Infinity, duration: 6.5, ease: 'easeInOut' },
              }}
            >
              <CottonSkyCloudSvg tint={cloud.tint} />
            </Motion.div>
          );
        })}
      </div>

      {/* Stickers verticales asiáticos con glaseado blanco suave (sin bordes negros) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex absolute left-4 xl:left-6 inset-y-6 items-center pointer-events-none z-[9]"
      >
        <span
          className="writing-vertical font-kawaii-bubbly text-2xl xl:text-[28px] text-white tracking-[0.2em]"
          style={{
            WebkitTextStroke: '3px #2D5BB9',
            paintOrder: 'stroke fill',
            filter: 'drop-shadow(0 3px 6px rgba(30, 58, 138, 0.25))',
          }}
        >
          東京・ソウルお菓子天国
        </span>
      </div>

      <div
        aria-hidden="true"
        className="hidden lg:flex absolute right-4 xl:right-6 inset-y-6 items-center pointer-events-none z-[9]"
      >
        <span
          className="writing-vertical font-kawaii-bubbly text-2xl xl:text-[28px] text-[#FBCFE8] tracking-[0.2em]"
          style={{
            WebkitTextStroke: '3px #4B3B8F',
            paintOrder: 'stroke fill',
            filter: 'drop-shadow(0 3px 6px rgba(30, 58, 138, 0.25))',
          }}
        >
          限定ドロップ!! 可愛館
        </span>
      </div>

      {/* Mini doodles & corazoncitos flotantes */}
      <div className="hidden lg:block absolute top-[58%] left-[25%] pointer-events-none z-[8] opacity-85 -rotate-12">
        <DoodleSnackSvg />
      </div>
      <div className="hidden lg:block absolute top-[62%] right-[25%] pointer-events-none z-[8] opacity-85 rotate-12">
        <DoodleGiftSvg />
      </div>

      {/* Destellos sutiles en el cielo */}
      <div className="absolute inset-0 pointer-events-none z-[10]">
        {SPARKLES.map((sp) => (
          <Motion.span
            key={sp.id}
            animate={{ scale: [0.85, 1.3, 0.85], rotate: [0, 16, 0], opacity: [0.7, 1, 0.7] }}
            transition={{ repeat: Infinity, duration: 2.3, delay: sp.delay, ease: 'easeInOut' }}
            className={`absolute font-bold ${sp.color} ${sp.size} drop-shadow-sm`}
            style={{ top: sp.top, left: sp.left, right: sp.right }}
          >
            ✦
          </Motion.span>
        ))}
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-8 flex items-center justify-center gap-6 xl:gap-10">
        {/* COLUMNA IZQUIERDA DESKTOP: 2 TARJETAS FLOTANTES */}
        <div className="hidden lg:flex flex-col items-end gap-5 shrink-0">
          <FloatingProductCard
            title="Ramen Buldak"
            img={cutoutRamen}
            price={prodRamen?.price ?? 45}
            badgeText="-27%"
            floatDelay={0}
            onClick={() => handleQuickProduct(prodRamen)}
          />
          <FloatingProductCard
            title="Hello Kitty"
            img={cutoutKitty}
            price={prodKitty?.price ?? 120}
            floatDelay={0.8}
            onClick={() => handleQuickProduct(prodKitty)}
          />
        </div>

        {/* NÚCLEO CENTRAL: ARCO "SUPER PRECIOS!!" + HAPPY CAT + NUBE + BOTONES GOMINOLA */}
        <div className="relative flex flex-col items-center justify-center max-w-[540px] w-full">
          {/* Arco curvo "SUPER PRECIOS!!" envolviendo la coronilla del gato */}
          <div className="relative z-25 -mb-24 sm:-mb-32 md:-mb-36 flex justify-center">
            <CurvedSuperPreciosSvg />
          </div>

          {/* Gato Happy Cat + Sello Flash derecha */}
          <div className="relative flex items-end justify-center w-full mt-2">
            {/* Sello amarillo "-27% FLASH!" */}
            <div className="absolute top-2 right-2 sm:right-6 md:right-8 z-35">
              <BurstDiscountSeal />
            </div>

            <div className="relative flex justify-center -mb-10 sm:-mb-14 md:-mb-16">
              <div className="absolute inset-0 bg-white/55 blur-[28px] rounded-full scale-110 pointer-events-none" />
              <Motion.img
                src={catHappy}
                alt="Happy Cat Kawaii Shop"
                fetchPriority="high"
                decoding="async"
                animate={{ y: [0, -7, 0], scale: [1, 1.02, 1], rotate: [-1.2, 1.2, -1.2] }}
                transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                className="w-36 sm:w-48 md:w-56 relative z-10 will-change-transform drop-shadow-[0_12px_22px_rgba(30,58,138,0.28)]"
              />
            </div>
          </div>

          {/* Nube pedestal blanca esponjosa */}
          <div className="relative z-20 pointer-events-none -mb-11 sm:-mb-16 md:-mb-18 flex justify-center">
            <PedestalCloudSvg />
          </div>

          {/* Botones tipo gominola 3D redondeados */}
          <div className="relative z-40 grid grid-cols-2 sm:flex sm:flex-row justify-center gap-2.5 sm:gap-4 items-center w-full sm:w-auto px-1">
            <Motion.button
              type="button"
              onClick={onBuyNow}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="relative overflow-hidden rounded-full bg-gradient-to-b from-[#FF8B66] to-[#FF502F] border-2 border-[#FFD2C4]/85 text-white font-extrabold text-xs sm:text-xl px-4 sm:px-8 py-3 sm:py-3.5 uppercase tracking-wide shadow-[0_6px_0_#D8381B,0_12px_24px_rgba(255,80,47,0.34),inset_0_2px_6px_rgba(255,255,255,0.45)] cursor-pointer flex items-center justify-center gap-2 will-change-transform"
            >
              <Motion.span
                aria-hidden="true"
                animate={{ x: ['-150%', '260%'] }}
                transition={{ repeat: Infinity, repeatDelay: 2.2, duration: 0.9, ease: 'easeInOut' }}
                className="absolute inset-y-0 left-0 w-12 bg-white/45 -skew-x-20 pointer-events-none"
              />
              <span className="relative z-10 whitespace-nowrap">¡COMPRAR YA!</span>
              <ShoppingCart size={18} strokeWidth={2.6} className="relative z-10 shrink-0" />
            </Motion.button>

            <Motion.button
              type="button"
              onClick={onSelectKpop}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#FFF0F2] border-2 border-[#FF8566] text-[#1E2235] font-extrabold text-xs sm:text-xl px-4 sm:px-7 py-3 sm:py-3.5 uppercase tracking-wide shadow-[0_5px_0_#F7B2A3,0_10px_22px_rgba(30,58,138,0.16)] cursor-pointer flex items-center justify-center gap-1.5 will-change-transform"
            >
              <span className="whitespace-nowrap">K-POP!</span>
              <span className="text-[#FF5A36] text-base sm:text-xl leading-none">★</span>
            </Motion.button>
          </div>

          {/* Propuesta de valor en una sola línea limpia */}
          <p
            className="relative z-30 mt-3.5 sm:mt-4 text-center text-white text-[11px] sm:text-sm font-semibold px-3"
            style={{ textShadow: '0 1px 4px rgba(30, 58, 138, 0.55)' }}
          >
            Snacks importados de Japón y Corea · Stock real en Perú y envíos rápidos
          </p>

          {/* Accesos rápidos limpios en móvil (< lg) sin colisiones */}
          {isMobile && (
            <div className="relative z-30 mt-4 grid grid-cols-2 gap-2.5 w-full max-w-[330px]">
              {[
                { p: prodRamen, label: 'Ramen Buldak', img: cutoutRamen, badge: '-27%' },
                { p: prodKitty, label: 'Hello Kitty', img: cutoutKitty },
                { p: prodPuppy, label: 'Perrito Starlight', img: cutoutPuppy },
                { p: prodBoba, label: 'Boba Matcha', img: cutoutBoba },
              ].map(({ p, label, img, badge }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleQuickProduct(p)}
                  className="bg-white/95 border border-white rounded-2xl p-2 shadow-sm flex items-center gap-2 text-left active:scale-95 transition-transform cursor-pointer"
                >
                  <div className="relative w-10 h-10 rounded-xl bg-[#F8FAFF] border border-[#E2E8F8] p-1 shrink-0 flex items-center justify-center">
                    {badge && (
                      <span className="absolute -top-1 -right-1 bg-[#EA4335] text-white text-[8px] font-extrabold px-1 rounded-full">
                        {badge}
                      </span>
                    )}
                    <img src={img} alt={label} decoding="async" className="w-full h-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-extrabold text-[#1E2235] truncate">
                      {label}
                    </span>
                    <span className="block text-[11px] font-extrabold text-[#EA7362]">
                      S/ {Number(p?.price ?? 0).toFixed(2)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* COLUMNA DERECHA DESKTOP: 2 TARJETAS FLOTANTES */}
        <div className="hidden lg:flex flex-col items-start gap-5 shrink-0">
          <FloatingProductCard
            title="Perrito Starlight"
            img={cutoutPuppy}
            price={prodPuppy?.price ?? 95}
            floatDelay={0.4}
            onClick={() => handleQuickProduct(prodPuppy)}
          />
          <FloatingProductCard
            title="Boba Matcha"
            img={cutoutBoba}
            price={prodBoba?.price ?? 34}
            floatDelay={1.2}
            onClick={() => handleQuickProduct(prodBoba)}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
