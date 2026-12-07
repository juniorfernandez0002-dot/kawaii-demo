import React, { useEffect, useRef, useState } from 'react';
import {
  motion as Motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Star,
  ShoppingBag,
  ShieldCheck,
  Trophy,
  Clock,
  ArrowLeft,
} from 'lucide-react';
import { productsData } from '../../data/products';
import useCartStore from '../../store/useCartStore';
import weeklyBunnyImg from '../../assets/images/weekly-bunny.webp';
import weeklyPandaImg from '../../assets/images/weekly-panda.webp';
import {
  DoodleSnackSvg,
  DoodleRamenSvg,
  DoodleBobaSvg,
  DoodleGiftSvg,
  DoodleCandySvg,
} from './KawaiiAccents';

const formatTimeLeft = () => {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = Math.max(0, Math.floor((midnight - now) / 1000));
  const h = String(Math.floor(diff / 3600)).padStart(2, '0');
  const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
  const s = String(diff % 60).padStart(2, '0');
  return `${h}H ${m}M ${s}S`;
};

const SPRING_CONFIG = { type: 'spring', stiffness: 260, damping: 20 };

const rightColVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const rightItemVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: SPRING_CONFIG,
  },
};

const FLOATING_DOODLES = [
  { id: 'snack', node: <DoodleSnackSvg />, pos: 'top-14 left-6 xl:left-12', duration: 5.4, rotate: [-6, 6, -6] },
  { id: 'ramen', node: <DoodleRamenSvg />, pos: 'bottom-12 left-8 xl:left-16', duration: 6.2, rotate: [5, -5, 5] },
  { id: 'boba', node: <DoodleBobaSvg />, pos: 'top-16 right-8 xl:right-14', duration: 5.8, rotate: [4, -6, 4] },
  { id: 'candy', node: <DoodleCandySvg />, pos: 'top-1/2 right-6 xl:right-12', duration: 6.8, rotate: [-8, 8, -8] },
  { id: 'gift', node: <DoodleGiftSvg />, pos: 'bottom-14 right-12 xl:right-20', duration: 5.2, rotate: [6, -4, 6] },
];

const TAG_BADGE_STYLES = {
  'SPICY HOT': 'bg-[#DC2626] text-white',
  'K-POP VIP': 'bg-[#7C3AED] text-white',
  'TOP DRINK': 'bg-[#F59E0B] text-white',
  'LIMITED DROP': 'bg-[#6D28D9] text-white',
  OFICIAL: 'bg-[#9333EA] text-white',
  'NEW DROP': 'bg-[#059669] text-white',
  KAWAII: 'bg-[#EC4899] text-white',
  'ULTRA SOFT': 'bg-[#0EA5E9] text-white',
};

/* Puntos simétricos de nube mullida continua alrededor del marco 420x420 */
const CLOUD_LOBES = [
  // Arriba
  [76, 76, 48],
  [143, 72, 47],
  [210, 68, 49],
  [277, 72, 47],
  [344, 76, 48],
  // Abajo
  [76, 344, 48],
  [143, 348, 47],
  [210, 352, 49],
  [277, 348, 47],
  [344, 344, 48],
  // Izquierda
  [72, 143, 47],
  [68, 210, 49],
  [72, 277, 47],
  // Derecha
  [348, 143, 47],
  [352, 210, 49],
  [348, 277, 47],
];

const CloudFrameSvg = () => (
  <svg
    viewBox="0 0 420 420"
    className="w-full h-full block select-none pointer-events-none"
    aria-hidden="true"
  >
    <defs>
      <filter id="weeklyCloudShadow" x="-16%" y="-14%" width="132%" height="134%">
        <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#7888D0" floodOpacity="0.34" />
      </filter>
      <linearGradient id="weeklyCloudRim" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#E1E8FC" />
        <stop offset="100%" stopColor="#BFCBF4" />
      </linearGradient>
      <radialGradient id="weeklyCloudSurface" cx="46%" cy="40%" r="62%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="78%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#EEF2FE" />
      </radialGradient>
    </defs>

    {/* Halo acolchado 3D exterior */}
    <g filter="url(#weeklyCloudShadow)" fill="url(#weeklyCloudRim)">
      <rect x="68" y="68" width="284" height="284" rx="44" />
      {CLOUD_LOBES.map(([cx, cy, r], i) => (
        <circle key={`rim-${i}`} cx={cx} cy={cy} r={r + 5} />
      ))}
    </g>

    {/* Superficie blanca continua de la nube */}
    <g fill="url(#weeklyCloudSurface)">
      <rect x="74" y="74" width="272" height="272" rx="40" />
      {CLOUD_LOBES.map(([cx, cy, r], i) => (
        <circle key={`face-${i}`} cx={cx} cy={cy} r={r} />
      ))}
    </g>
  </svg>
);

const TiendaPage = ({ onNavigate, triggerNotification }) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const [countdown, setCountdown] = useState(formatTimeLeft);
  const [isProductHovered, setIsProductHovered] = useState(false);

  const heroSectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start end', 'end start'],
  });
  const weeklyParallaxX = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  /* Valores 3D suaves a 60fps para la inclinación interactiva del producto */
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rotateX = useSpring(rawTiltX, { stiffness: 180, damping: 20 });
  const rotateY = useSpring(rawTiltY, { stiffness: 180, damping: 20 });
  const packOffsetX = useTransform(rotateY, [-10, 10], [-7, 7]);
  const packOffsetY = useTransform(rotateX, [-10, 10], [7, -7]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(formatTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const topDrops = productsData.filter((p) => p.isBestSeller);
  const heroProduct = topDrops[0] || productsData[0];
  const gridProducts = topDrops.slice(1);
  const heroDiscount =
    heroProduct.oldPrice > heroProduct.price
      ? Math.round(
          ((heroProduct.oldPrice - heroProduct.price) / heroProduct.oldPrice) * 100
        )
      : 0;

  const handleAddAction = (product) => {
    addToCart(product);
    triggerNotification?.(product.name);
  };

  const handleShowcaseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(px * 16);
    rawTiltX.set(-py * 16);
  };

  const handleShowcaseLeave = () => {
    setIsProductHovered(false);
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  return (
    <div className="min-h-screen text-[#1E2235]">
      {/* HERO TOP SEMANAL KAWAII-EDITORIAL */}
      <section
        ref={heroSectionRef}
        className="relative py-12 sm:py-16 lg:py-20 flex items-center justify-center overflow-hidden border-b border-[#9BA8D8]/60"
      >
        {/* Texto gigante de fondo "WEEKLY" con parallax horizontal sutil */}
        <Motion.div
          style={{ x: weeklyParallaxX }}
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        >
          <span className="text-[24vw] font-extrabold leading-none tracking-tighter uppercase text-[#A5B4EC]/40 whitespace-nowrap">
            WEEKLY
          </span>
        </Motion.div>

        {/* Doodles line-art flotantes de ambiente en escritorio */}
        {FLOATING_DOODLES.map(({ id, node, pos, duration, rotate }) => (
          <Motion.div
            key={id}
            aria-hidden="true"
            animate={{ y: [-7, 7, -7], rotate }}
            transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
            className={`hidden lg:block absolute ${pos} z-0 opacity-85 pointer-events-none will-change-transform`}
          >
            {node}
          </Motion.div>
        ))}

        {/* Destellos sutiles */}
        <span
          aria-hidden="true"
          className="hidden sm:block absolute top-10 left-1/4 text-white text-sm opacity-90 pointer-events-none"
        >
          ✦
        </span>
        <span
          aria-hidden="true"
          className="hidden sm:block absolute bottom-12 right-1/4 text-white text-sm opacity-90 pointer-events-none"
        >
          ✦
        </span>
        <span
          aria-hidden="true"
          className="hidden md:block absolute top-24 right-1/3 text-[#FDA4AF] text-xs pointer-events-none"
        >
          ♥
        </span>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center relative z-10">
          {/* COLUMNA IZQUIERDA: SHOWCASE NUBE 3D + MASCOTAS + TILT INTERACTIVO 60FPS */}
          <div
            className="relative flex justify-center py-6 sm:py-8"
            style={{ perspective: 1100 }}
          >
            {/* Aura luminosa cálida detrás de la nube para destacar la oferta */}
            <Motion.div
              aria-hidden="true"
              animate={{ scale: [0.96, 1.06, 0.96], opacity: [0.5, 0.78, 0.5] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-6 sm:inset-10 rounded-full pointer-events-none will-change-transform"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,180,162,0.55) 0%, rgba(228,198,245,0.4) 48%, rgba(201,210,245,0) 72%)',
              }}
            />

            {/* Contenedor con entrada elástica + flotación continua suave */}
            <Motion.div
              initial={{ scale: 0.84, y: 28, opacity: 0, rotate: -3 }}
              animate={{ scale: 1, y: 0, opacity: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 210, damping: 18 }}
              onMouseEnter={() => setIsProductHovered(true)}
              onMouseMove={handleShowcaseMove}
              onMouseLeave={handleShowcaseLeave}
              className="relative w-full max-w-[355px] sm:max-w-[405px] aspect-square will-change-transform"
            >
              {/* Inclinación 3D interactiva al pasar el mouse + levitación continua */}
              <Motion.div
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4.5, ease: 'easeInOut', repeat: Infinity }}
                className="relative w-full h-full will-change-transform"
              >
                {/* Marco de nube blanca continuo con relieve 3D */}
                <CloudFrameSvg />

                {/* Insignia amarilla festoneada "TOP SEMANAL" con estrella coral */}
                <Motion.div
                  initial={{ scale: 0, rotate: -14 }}
                  animate={{ scale: 1, rotate: -7 }}
                  transition={{ ...SPRING_CONFIG, delay: 0.25 }}
                  className="absolute -top-2 left-3 sm:left-4 z-30 select-none pointer-events-none"
                >
                  <div className="relative flex flex-col items-center">
                    {/* Corona amarilla de nube encima del badge */}
                    <div className="relative -mb-2.5 flex items-center justify-center">
                      <span className="w-7 h-5 rounded-full bg-[#FEF08A] border-2 border-white shadow-sm -mr-2" />
                      <span className="w-9 h-7 rounded-full bg-[#FEF08A] border-2 border-white shadow-sm z-10 flex items-center justify-center">
                        <span className="text-[#EA7362] text-xs leading-none">★</span>
                      </span>
                      <span className="w-7 h-5 rounded-full bg-[#FEF08A] border-2 border-white shadow-sm -ml-2" />
                    </div>
                    <div className="relative z-10 bg-gradient-to-b from-[#FEF9C3] to-[#FDE047] border-2 border-white text-[#1E2235] px-4 py-1.5 rounded-full font-extrabold text-[11px] sm:text-xs uppercase shadow-[0_6px_16px_rgba(30,34,53,0.16)] flex items-center gap-1.5 whitespace-nowrap">
                      <Trophy size={14} className="text-[#EA7362]" strokeWidth={2.5} />
                      <span>TOP SEMANAL</span>
                    </div>
                  </div>
                </Motion.div>

                {/* Panda chibi abrazando el borde superior derecho */}
                <Motion.img
                  src={weeklyPandaImg}
                  alt="Panda kawaii asomando sobre la nube"
                  initial={{ scale: 0, rotate: -15 }}
                  animate={{
                    scale: 1,
                    rotate: isProductHovered ? 18 : 10,
                    y: isProductHovered ? -4 : 0,
                  }}
                  transition={{ ...SPRING_CONFIG, delay: 0.35 }}
                  className="w-24 sm:w-28 h-auto absolute -top-5 right-1 sm:-right-3 z-30 pointer-events-none select-none will-change-transform drop-shadow-[0_6px_12px_rgba(30,34,53,0.18)]"
                />

                {/* Conejito chibi rosa abrazando el borde inferior izquierdo */}
                <Motion.img
                  src={weeklyBunnyImg}
                  alt="Conejito pastel abrazando la nube"
                  initial={{ scale: 0, rotate: -15 }}
                  animate={{
                    scale: 1,
                    rotate: isProductHovered ? -12 : -4,
                    x: isProductHovered ? -4 : 0,
                  }}
                  transition={{ ...SPRING_CONFIG, delay: 0.35 }}
                  className="w-20 sm:w-24 h-auto absolute bottom-5 -left-5 sm:-left-7 z-30 pointer-events-none select-none will-change-transform drop-shadow-[0_6px_12px_rgba(30,34,53,0.18)]"
                />

                {/* Ventana interior cremosa con el producto + destello comercial */}
                <div className="absolute inset-[18%] z-20 bg-[#FFF9F2] border border-[#E2E8F8] rounded-[24px] sm:rounded-[28px] p-4 sm:p-5 flex items-center justify-center overflow-hidden shadow-inner">
                  {/* Destello diagonal satinado sobre la vitrina del producto */}
                  <Motion.span
                    aria-hidden="true"
                    initial={{ x: '-160%' }}
                    animate={{ x: '260%' }}
                    transition={{
                      duration: 1.15,
                      repeat: Infinity,
                      repeatDelay: 3.1,
                      ease: 'easeInOut',
                    }}
                    className="absolute inset-y-0 w-20 -skew-x-20 bg-gradient-to-r from-transparent via-white/75 to-transparent pointer-events-none z-20 will-change-transform"
                  />

                  {/* Etiqueta llamativa de descuento en esquina inferior derecha */}
                  {heroDiscount > 0 && (
                    <Motion.span
                      animate={{ scale: [1, 1.07, 1] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute bottom-2.5 right-2.5 z-30 rounded-full bg-gradient-to-b from-[#FF7E66] to-[#E14830] border border-white text-white px-2.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold uppercase shadow-md will-change-transform"
                    >
                      -{heroDiscount}% HOT
                    </Motion.span>
                  )}

                  {/* Foto del producto con profundidad paralaje 3D */}
                  <Motion.img
                    src={heroProduct.img}
                    alt={heroProduct.name}
                    style={{ x: packOffsetX, y: packOffsetY }}
                    animate={{
                      scale: isProductHovered ? 1.07 : 1,
                      rotate: isProductHovered ? -1.5 : 0,
                    }}
                    transition={SPRING_CONFIG}
                    className="relative z-10 w-full h-full object-contain will-change-transform drop-shadow-[0_10px_18px_rgba(30,34,53,0.14)]"
                  />
                </div>
              </Motion.div>
            </Motion.div>
          </div>

          {/* COLUMNA DERECHA: CONVERSIÓN Y COPY CON ENTRADA EN CASCADA */}
          <Motion.div
            variants={rightColVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start"
          >
            {/* Badge temporizador coral */}
            <Motion.div
              variants={rightItemVariants}
              className="inline-flex items-center gap-2 mb-4 rounded-full bg-gradient-to-b from-[#FF8F76] to-[#EA684C] border border-white/80 px-4 py-1.5 text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-wide shadow-[0_6px_16px_rgba(234,104,76,0.28)]"
            >
              <Clock size={14} strokeWidth={2.6} />
              <span className="tabular-nums">DROP TERMINA EN: {countdown}</span>
            </Motion.div>

            {/* Titular apilado 3D */}
            <Motion.h1
              variants={rightItemVariants}
              className="font-kawaii-bubbly text-5xl sm:text-6xl md:text-[72px] uppercase leading-[0.9] tracking-tight mb-4 relative"
            >
              <span
                className="block text-white"
                style={{
                  WebkitTextStroke: '3px rgba(155, 168, 216, 0.55)',
                  paintOrder: 'stroke fill',
                  filter: 'drop-shadow(0 6px 14px rgba(124, 138, 200, 0.4))',
                }}
              >
                OFERTA
              </span>
              <span className="relative inline-block">
                <span
                  className="text-[#F26D52]"
                  style={{
                    WebkitTextStroke: '3px #FFFFFF',
                    paintOrder: 'stroke fill',
                    filter: 'drop-shadow(0 6px 14px rgba(234, 104, 76, 0.36))',
                  }}
                >
                  EXCLUSIVA
                </span>
                <span
                  aria-hidden="true"
                  className="ml-2 text-white text-2xl sm:text-3xl align-top drop-shadow-sm"
                >
                  ✦
                </span>
              </span>
            </Motion.h1>

            {/* Descripción */}
            <Motion.p
              variants={rightItemVariants}
              className="text-[#1E2235]/85 font-semibold text-sm sm:text-base max-w-md mb-5 leading-relaxed"
            >
              {heroProduct.name} — {heroProduct.desc}
            </Motion.p>

            {/* Precio coral + tachado */}
            <Motion.div
              variants={rightItemVariants}
              className="flex items-baseline gap-3.5 mb-6"
            >
              <span className="text-4xl sm:text-[52px] font-extrabold text-[#EA7362] tracking-tight leading-none tabular-nums">
                S/ {heroProduct.price.toFixed(2)}
              </span>
              {heroProduct.oldPrice > heroProduct.price && (
                <span className="text-xl sm:text-2xl font-bold text-[#64748B] line-through tabular-nums">
                  S/ {heroProduct.oldPrice.toFixed(2)}
                </span>
              )}
            </Motion.div>

            {/* CTA Principal con Shimmer + Halo + Stickers de urgencia */}
            <Motion.div
              variants={rightItemVariants}
              className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-5 w-full"
            >
              <Motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_CONFIG}
                onClick={() => handleAddAction(heroProduct)}
                className="relative overflow-hidden rounded-full bg-gradient-to-b from-[#FF8B73] to-[#EA6352] border-2 border-[#FFD2C4]/80 text-white px-7 sm:px-9 py-3.5 sm:py-4 font-extrabold text-sm sm:text-base uppercase tracking-wide shadow-[0_6px_0_#D14B3B,0_12px_24px_rgba(234,99,82,0.34),inset_0_2px_6px_rgba(255,255,255,0.45)] cursor-pointer flex items-center gap-2 will-change-transform"
              >
                {/* Destello diagonal continuo cada 3s */}
                <Motion.span
                  aria-hidden="true"
                  initial={{ x: '-140%' }}
                  animate={{ x: '260%' }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    repeatDelay: 2.2,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-y-0 w-16 -skew-x-20 bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none will-change-transform"
                />
                <span aria-hidden="true" className="text-xs opacity-90">
                  ✦
                </span>
                <span className="relative z-10">AGREGAR AL CARRITO</span>
                <span aria-hidden="true" className="text-xs opacity-90">
                  ✦
                </span>
              </Motion.button>

              {/* Stickers de urgencia con impacto elástico y vibración cada 4s */}
              <Motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{
                  scale: [0.5, 1.12, 1],
                  opacity: 1,
                  rotate: [0, -3, 3, -2, 0],
                }}
                transition={{
                  scale: { duration: 0.45, delay: 0.55, ease: 'easeOut' },
                  opacity: { duration: 0.3, delay: 0.55 },
                  rotate: {
                    delay: 1.5,
                    duration: 0.5,
                    repeat: Infinity,
                    repeatDelay: 4,
                    ease: 'easeInOut',
                  },
                }}
                className="flex flex-col items-start gap-1 select-none pointer-events-none will-change-transform"
              >
                <span className="bg-white text-[#1E2235] border border-[#CBD5F5] rounded-2xl px-3 py-1 text-[10px] font-extrabold uppercase -rotate-3 shadow-sm">
                  ¡COMPRAR AHORA!
                </span>
                <span className="bg-[#8B98D8] text-white rounded-xl px-2.5 py-0.5 text-[10px] font-extrabold uppercase rotate-2 shadow-sm ml-2">
                  ¡QUEDAN POCOS!
                </span>
              </Motion.div>
            </Motion.div>

            {/* CTA Secundario hacia catálogo */}
            <Motion.div variants={rightItemVariants}>
              <button
                type="button"
                onClick={() => onNavigate('tienda')}
                className="rounded-full bg-[#A5B4EB]/80 hover:bg-[#8D9FE4] border border-white/70 text-[#1E2235] px-5 py-2.5 font-extrabold text-xs uppercase tracking-wide flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} strokeWidth={2.5} />
                <span>VER CATÁLOGO COMPLETO</span>
              </button>
            </Motion.div>
          </Motion.div>
        </div>
      </section>

      {/* BEST SELLERS GRID */}
      <main className="max-w-7xl mx-auto py-14 sm:py-20 px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-[#EA7362] text-white px-3.5 py-1 font-extrabold text-[11px] uppercase tracking-wide shadow-sm mb-2.5">
              RANKING DEL MES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E2235] uppercase tracking-tight">
              LOS FAVORITOS DE LA COMUNIDAD
            </h2>
          </div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#475569]">
            {gridProducts.length} Best Sellers disponibles
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridProducts.map((product, index) => (
            <Motion.article
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="group kawaii-card-surface p-4 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_14px_30px_rgba(30,34,53,0.12)]"
            >
              <div>
                <div className="relative aspect-square rounded-2xl bg-[#F8FAFF] border border-[#E2E8F8] overflow-hidden mb-4">
                  <div className="absolute top-2.5 right-2.5 z-10 bg-white/95 border border-[#CBD5F5] text-[#1E2235] rounded-full px-2.5 py-0.5 text-[11px] font-extrabold flex items-center gap-1 shadow-sm">
                    <Star size={11} fill="#F59E0B" className="text-[#F59E0B]" />
                    {product.rating.toFixed(1)}
                  </div>
                  <div
                    className={`absolute top-2.5 left-2.5 z-10 rounded-full px-2.5 py-0.5 font-extrabold text-[10px] uppercase shadow-sm ${
                      TAG_BADGE_STYLES[product.tag] || 'bg-[#EA7362] text-white'
                    }`}
                  >
                    {product.tag}
                  </div>
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <h3 className="text-base sm:text-lg font-extrabold uppercase mb-1.5 text-[#1E2235] leading-snug">
                  {product.name}
                </h3>
                <p className="text-[#64748B] font-medium text-xs leading-relaxed mb-4">
                  {product.desc}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0]">
                <div className="flex flex-col">
                  {product.oldPrice > product.price && (
                    <span className="text-[#94A3B8] line-through font-semibold text-xs">
                      S/ {product.oldPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="text-2xl font-extrabold text-[#1E2235] tracking-tight tabular-nums">
                    S/ {product.price.toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleAddAction(product)}
                  aria-label={`Agregar ${product.name} al carrito`}
                  className="rounded-full bg-[#EA7362] hover:bg-[#DC5A47] text-white px-4 py-2.5 font-extrabold text-xs uppercase flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                >
                  <ShoppingBag size={15} />
                  <span>Agregar</span>
                </button>
              </div>
            </Motion.article>
          ))}
        </div>
      </main>

      {/* BLOQUE DE CONFIANZA Y REGRESO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="kawaii-card-surface p-8 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF1EE] border border-[#FFD2C4] flex items-center justify-center shrink-0">
                <ShieldCheck size={28} className="text-[#EA7362]" />
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-[#1E2235] leading-tight uppercase">
                GARANTÍA KAWAII.SHOP
              </h3>
            </div>
            <p className="font-semibold text-[#64748B] text-sm sm:text-base max-w-md">
              Importación directa desde Tokio y Seúl con despacho seguro a todo el Perú.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end justify-center">
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="group text-left md:text-right cursor-pointer"
            >
              <span className="text-[#64748B] font-extrabold uppercase tracking-widest text-xs block mb-1">
                VOLVER A LA TIENDA PRINCIPAL
              </span>
              <span className="text-4xl sm:text-6xl font-extrabold text-[#1E2235] leading-none group-hover:text-[#EA7362] transition-colors">
                EXPLORAR →
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TiendaPage;
