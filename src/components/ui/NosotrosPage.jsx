import React from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import nosotrosChicaAsombro from '../../assets/images/nosotros-chica-asombro.webp';
import nosotrosChicaGato from '../../assets/images/nosotros-chica-gato.webp';

/* Mini iconos kawaii para las 4 tarjetas de estadísticas */
const StatSparklesIcon = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 select-none" aria-hidden="true">
    <path d="M14 4l2.2 5.8L22 12l-5.8 2.2L14 20l-2.2-5.8L6 12l5.8-2.2z" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1.2" />
    <path d="M27 16l1.3 3.4L32 20.8l-3.7 1.3L27 25.5l-1.3-3.4L22 20.8l3.7-1.4z" fill="#FBCFE8" />
  </svg>
);

const StatHappyPeachIcon = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0 select-none" aria-hidden="true">
    <circle cx="18" cy="18" r="13" fill="#FDE2E4" stroke="#F4A2B2" strokeWidth="1.4" />
    <path d="M12.5 16.5q1.5-2 3 0" stroke="#7F3944" strokeWidth="1.7" strokeLinecap="round" fill="none" />
    <path d="M20.5 16.5q1.5-2 3 0" stroke="#7F3944" strokeWidth="1.7" strokeLinecap="round" fill="none" />
    <ellipse cx="12" cy="19.8" rx="2" ry="1.2" fill="#FDA4AF" />
    <ellipse cx="24" cy="19.8" rx="2" ry="1.2" fill="#FDA4AF" />
    <path d="M16 20.5q2 2 4 0" stroke="#7F3944" strokeWidth="1.6" strokeLinecap="round" fill="none" />
  </svg>
);

const StatHappyCloudIcon = () => (
  <svg viewBox="0 0 42 34" className="w-9 h-7 shrink-0 select-none" aria-hidden="true">
    <path
      d="M11 26h20a6 6 0 0 0 1-11.9A8.5 8.5 0 0 0 15.5 11 6.5 6.5 0 0 0 11 26z"
      fill="#DBEAFE"
      stroke="#93C5FD"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="17" cy="18" r="1.3" fill="#3B4263" />
    <circle cx="25" cy="18" r="1.3" fill="#3B4263" />
    <path d="M19.5 20.5q1.5 1.5 3 0" stroke="#3B4263" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    <path d="M35 5l1 2.4L38.5 8.5 36 9.6 35 12l-1-2.4-2.5-1.1L34 7.4z" fill="#FDE047" />
  </svg>
);

const StatStarBadgeIcon = () => (
  <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0 select-none" aria-hidden="true">
    <path
      d="M18 5l3.6 7.8 8.4 1-6.2 5.8 1.6 8.4L18 24l-7.4 4 1.6-8.4L6 13.8l8.4-1z"
      fill="#C4B5FD"
      stroke="#8B5CF6"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);

/* Iconos ilustrados lineales kawaii para los 3 pilares */
const PillarSnackIcon = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0 select-none" aria-hidden="true">
    <circle cx="22" cy="22" r="20" fill="#FCE7F3" stroke="#F9A8D4" strokeWidth="1.4" />
    <path d="M15 13l2.5-2.5h9L29 13v17l-2.5 2.5h-9L15 30V13z" fill="#FFF1F2" stroke="#831843" strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="22" cy="21" r="4.2" fill="#FDA4AF" stroke="#831843" strokeWidth="1.3" />
    <circle cx="20.6" cy="20.5" r="0.9" fill="#831843" />
    <circle cx="23.4" cy="20.5" r="0.9" fill="#831843" />
  </svg>
);

const PillarBoxIcon = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0 select-none" aria-hidden="true">
    <circle cx="22" cy="22" r="20" fill="#E0E7FF" stroke="#A5B4FC" strokeWidth="1.4" />
    <path d="M12 17l10-5 10 5v11l-10 5-10-5V17z" fill="#FFF5EB" stroke="#312E81" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M12 17l10 5 10-5M22 22v11" stroke="#312E81" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
    <circle cx="25.5" cy="24.5" r="0.9" fill="#312E81" />
    <circle cx="29" cy="23" r="0.9" fill="#312E81" />
  </svg>
);

const PillarTruckIcon = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0 select-none" aria-hidden="true">
    <circle cx="22" cy="22" r="20" fill="#DCFCE7" stroke="#86EFAC" strokeWidth="1.4" />
    <rect x="11" y="16" width="14" height="11" rx="2" fill="#FFFFFF" stroke="#166534" strokeWidth="1.6" />
    <path d="M25 19h5l3 3.5V27h-8v-8z" fill="#BBF7D0" stroke="#166534" strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="16" cy="28" r="2.2" fill="#166534" />
    <circle cx="29" cy="28" r="2.2" fill="#166534" />
    <circle cx="16.5" cy="21" r="0.9" fill="#166534" />
    <circle cx="19.5" cy="21" r="0.9" fill="#166534" />
  </svg>
);

const KawaiiShieldSvg = () => (
  <svg viewBox="0 0 48 48" className="w-10 h-10 shrink-0 select-none" aria-hidden="true">
    <path d="M8 10l1.5 3.5L13 15l-3.5 1.5L8 20l-1.5-3.5L3 15l3.5-1.5z" fill="#FDA4AF" />
    <path d="M40 32l1.2 2.8L44 36l-2.8 1.2L40 40l-1.2-2.8L36 36l2.8-1.2z" fill="#FBBF24" />
    <path
      d="M24 6L9 11.5v11.8c0 9.6 6.4 16.9 15 19.7 8.6-2.8 15-10.1 15-19.7V11.5L24 6z"
      fill="#FDE2E4"
      stroke="#9D4E59"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M24 10.5L13 14.5v8.8c0 7.2 4.7 12.8 11 15.1 6.3-2.3 11-7.9 11-15.1v-8.8L24 10.5z"
      fill="#FFF5F5"
      stroke="#F9A8D4"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M17.5 22.5q1.8-2.2 3.5 0" stroke="#7F3944" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    <path d="M27 22.5q1.8-2.2 3.5 0" stroke="#7F3944" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    <ellipse cx="17.2" cy="25.2" rx="2.1" ry="1.2" fill="#FDA4AF" />
    <ellipse cx="30.8" cy="25.2" rx="2.1" ry="1.2" fill="#FDA4AF" />
    <path d="M22 25.5q2 2 4 0" stroke="#7F3944" strokeWidth="1.7" strokeLinecap="round" fill="none" />
  </svg>
);

const STATS = [
  {
    value: '+2,400',
    label: 'Pedidos entregados en Perú',
    valueColor: 'text-[#EB6345]',
    accent: <StatSparklesIcon />,
  },
  {
    value: '100%',
    label: 'Productos sellados de origen',
    valueColor: 'text-[#EE6C8A]',
    accent: <StatHappyPeachIcon />,
  },
  {
    value: '24-48h',
    label: 'Despacho express nacional',
    valueColor: 'text-[#4F67D8]',
    accent: <StatHappyCloudIcon />,
  },
  {
    value: '4.9 ★',
    label: 'Valoración promedio clientes',
    valueColor: 'text-[#8B5CF6]',
    accent: <StatStarBadgeIcon />,
  },
];

const PILLARS = [
  {
    step: '01 · ORIGEN',
    badgeClass: 'bg-[#FCE7F3] text-[#9D4E63]',
    title: 'Importación Directa Tokio & Seúl',
    desc: 'Seleccionamos personalmente snacks virales de konbini, bebidas japonesas, ramen Buldak y colecciones oficiales K-Pop directamente desde origen.',
    iconNode: <PillarSnackIcon />,
  },
  {
    step: '02 · STOCK REAL',
    badgeClass: 'bg-[#E0E7FF] text-[#3730A3]',
    title: 'Disponibilidad Inmediata en Perú',
    desc: 'Todo nuestro catálogo ya pasó aduanas y vive en nuestro almacén en Lima en Soles (PEN S/), listo para salir el mismo día.',
    iconNode: <PillarBoxIcon />,
  },
  {
    step: '03 · ENVÍOS',
    badgeClass: 'bg-[#DCFCE7] text-[#166534]',
    title: 'Despacho Express 24-48h',
    desc: 'Preparamos cada caja con protección anti-golpes, seguimiento a todo el Perú y stickers kawaii coleccionables de regalo.',
    iconNode: <PillarTruckIcon />,
  },
];

const CARD_SURFACE_STYLE =
  'bg-white border-[1.5px] border-[#E3C8E8] border-b-[5px] border-b-[#ECC2DD] shadow-[0_10px_28px_rgba(30,34,53,0.08)]';

const NosotrosPage = ({ onNavigate }) => (
  <div className="min-h-screen text-[#1E2235] py-10 sm:py-14 px-4 sm:px-6 overflow-x-clip">
    <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
      {/* BLOQUE SUPERIOR: "SOBRE KAWAII.SHOP" + PERSONAJE ASOMBRO DERECHA */}
      <Motion.section
        initial={{ y: 18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className={`relative rounded-[28px] ${CARD_SURFACE_STYLE} overflow-hidden`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-end">
          <div className="lg:col-span-8 px-7 py-7 sm:px-10 sm:py-9 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF9273] to-[#FF7659] text-white px-4 py-1 text-[11px] font-extrabold uppercase tracking-wider shadow-xs">
              <Heart size={12} fill="currentColor" />
              <span>SOBRE KAWAII.SHOP</span>
            </div>

            <div className="relative">
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -left-5 -top-1 text-[#C4B5FD] text-xs select-none"
              >
                ♥
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -left-4 bottom-2 text-[#C4B5FD] text-sm select-none"
              >
                ✦
              </span>
              <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-extrabold text-[#1B2038] uppercase tracking-tight leading-[1.08]">
                EL PUENTE DIRECTO ENTRE AKIHABARA, SEÚL Y TU CASA
                <span
                  aria-hidden="true"
                  className="ml-2 text-[#C4B5FD] text-2xl align-middle select-none"
                >
                  ✦
                </span>
              </h1>
            </div>

            <p className="text-sm sm:text-[15px] font-medium text-[#2D334A] leading-relaxed max-w-2xl">
              Somos importadores apasionados por la cultura pop asiática en el Perú. Curamos snacks,
              bebidas, peluches oficiales y lanzamientos K-Pop para acercarte lo mejor de Japón y
              Corea con stock real y entrega rápida.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('tienda')}
                className="rounded-full bg-gradient-to-b from-[#FF8468] via-[#FF5E3A] to-[#EF442B] border-2 border-[#FFA994] text-white font-extrabold text-xs sm:text-[13px] uppercase tracking-wide px-6 py-3 shadow-[0_4px_0_#D13420,0_8px_16px_rgba(239,68,43,0.25),inset_0_2px_4px_rgba(255,255,255,0.45)] flex items-center gap-2 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer"
              >
                <span>EXPLORAR CATÁLOGO</span>
                <ArrowRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('mejor')}
                className="rounded-full bg-[#EEF2FE] hover:bg-[#E1E7FC] border border-[#B8C4F0] text-[#1B2038] font-extrabold text-xs sm:text-[13px] uppercase tracking-wide px-6 py-3 transition-colors cursor-pointer"
              >
                VER TOP SEMANAL ★
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end items-end self-end px-4 lg:pr-6">
            <Motion.img
              src={nosotrosChicaAsombro}
              alt="Chica anime sorprendida Kawaii.Shop"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="w-[215px] sm:w-[245px] lg:w-[275px] h-auto object-contain object-bottom select-none pointer-events-none drop-shadow-[0_10px_20px_rgba(30,34,53,0.14)]"
            />
          </div>
        </div>
      </Motion.section>

      {/* FILA DE ESTADÍSTICAS (4 TARJETAS INDIVIDUALES) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className={`relative rounded-[20px] ${CARD_SURFACE_STYLE} px-5 py-4 flex flex-col justify-center text-center`}
          >
            <div className="absolute top-2.5 right-3 pointer-events-none">{stat.accent}</div>
            <span className={`text-2xl sm:text-[30px] font-extrabold tracking-tight pr-4 ${stat.valueColor}`}>
              {stat.value}
            </span>
            <span className="text-[11px] sm:text-xs font-bold text-[#2D334A] mt-1">
              {stat.label}
            </span>
          </div>
        ))}
      </section>

      {/* FILA DE BENEFICIOS (3 COLUMNAS VERTICALES) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {PILLARS.map(({ step, badgeClass, title, desc, iconNode }) => (
          <article
            key={step}
            className={`rounded-[24px] ${CARD_SURFACE_STYLE} p-6 flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wide ${badgeClass}`}
                >
                  {step}
                </span>
                {iconNode}
              </div>
              <h2 className="text-lg font-extrabold text-[#1B2038] mb-2 leading-snug">
                {title}
              </h2>
              <p className="text-xs sm:text-[13px] font-medium text-[#475569] leading-relaxed">
                {desc}
              </p>
            </div>
          </article>
        ))}
      </section>

      {/* BLOQUE INFERIOR: NUESTRA HISTORIA + CHICA CON GATO BLANCO */}
      <section
        className="relative rounded-[28px] border-[2px] border-[#F39DB8] border-b-[6px] border-b-[#F6B4CA] px-6 pt-7 sm:px-10 sm:pt-9 pb-0 shadow-[0_14px_38px_rgba(30,34,53,0.1)] overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #FFFFFF 0%, #FFFDF9 56%, #FFF5EE 100%)',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-end">
          <div className="lg:col-span-7 xl:col-span-8 pb-7 sm:pb-9 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FDEEE7] border border-[#F5CBBF] text-[#9A4D3E] px-3.5 py-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
              <Heart size={12} fill="currentColor" className="text-[#F07D67]" />
              <span>NUESTRA HISTORIA · CULTURA POP ASIÁTICA</span>
            </div>

            <div className="relative">
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -left-5 -top-2 text-[#B4A7E8] text-xs select-none"
              >
                ♥
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -left-4 bottom-2 text-[#C4B5FD] text-sm select-none"
              >
                ✦
              </span>
              <h2 className="text-2xl sm:text-[32px] lg:text-[34px] font-extrabold text-[#1B2038] leading-[1.15] tracking-tight">
                Compartimos nuestra pasión por Japón y
                <br className="hidden sm:inline" /> Corea en cada caja que enviamos
                <span aria-hidden="true" className="ml-2 text-[#C4B5FD] text-xl align-middle select-none">
                  ✦
                </span>
              </h2>
            </div>

            <div className="space-y-3.5 text-sm sm:text-[15px] font-medium text-[#22273D] leading-relaxed max-w-[630px]">
              <p>
                Kawaii.Shop empezó entre amigos fanáticos del anime, los doramas, la música y el
                K-Pop que viajaban o encargaban cajas llenas de ramen picante, bebidas de plátano,
                Pocky de temporada y peluches que simplemente no se conseguían en tiendas locales.
              </p>
              <p>
                Con el tiempo dimos el paso de convertir esa afición en una{' '}
                <strong className="font-extrabold text-[#111528]">importadora</strong>: hoy
                negociamos lotes auténticos desde Tokio y Seúl para traer sabores de edición
                limitada, álbumes y coleccionables oficiales con precios claros en Soles y entrega
                rápida a todo el Perú.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              <div className="flex items-center gap-3 rounded-2xl bg-[#FFF4CF] border-[1.5px] border-[#E7CFA2] px-4 py-2.5 shadow-xs">
                <KawaiiShieldSvg />
                <div>
                  <p className="text-[11px] sm:text-xs font-extrabold text-[#1B2038] uppercase tracking-tight leading-snug">
                    COMPRA PROTEGIDA · 7 DÍAS DE GARANTÍA
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-semibold text-[#2D334A]">
                    Cada envío incluye stickers coleccionables de regalo.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('contacto')}
                className="shrink-0 rounded-full bg-gradient-to-b from-[#FF8468] via-[#FF5E3A] to-[#EF442B] border-2 border-[#FFA994] text-white font-extrabold text-xs sm:text-[13px] uppercase tracking-wide px-7 py-3.5 shadow-[0_4px_0_#D13420,0_8px_18px_rgba(239,68,43,0.28),inset_0_2px_4px_rgba(255,255,255,0.45)] hover:brightness-105 active:translate-y-0.5 active:shadow-[0_2px_0_#D13420] transition-all cursor-pointer self-start sm:self-center whitespace-nowrap"
              >
                ESCRÍBENOS →
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 xl:col-span-4 relative flex justify-center lg:justify-end items-end self-end">
            <Motion.img
              src={nosotrosChicaGato}
              alt="Fundadora Kawaii.Shop abrazando a su gato blanco"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="relative z-10 w-[260px] sm:w-[300px] lg:w-[345px] xl:w-[365px] h-auto object-contain object-bottom select-none pointer-events-none drop-shadow-[0_12px_22px_rgba(30,34,53,0.16)]"
            />
          </div>
        </div>
      </section>
    </div>
  </div>
);

export default NosotrosPage;
