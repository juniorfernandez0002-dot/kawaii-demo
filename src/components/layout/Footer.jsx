import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Mail, Truck, BookOpen, MapPin, Phone } from 'lucide-react';
import footerPets from '../../assets/images/footerkawaii.webp';
import yapeLogo from '../../assets/logos/yape-logo.png';
import plinLogo from '../../assets/logos/plin-logo.png';
import visaLogo from '../../assets/logos/visa-logo-blue.png';

const INFO_TOPICS = {
  privacy:
    'Política de Privacidad (Ley N° 29733): Protegemos tus datos personales exclusivamente para facturación electrónica, coordinación de entregas y atención postventa en Perú.',
  returns:
    'Política de Cambios y Devoluciones: Aceptamos cambios o reembolsos por empaque dañado, producto erróneo o falla dentro de los 7 días calendario posteriores a la recepción.',
  terms:
    'Términos y Condiciones: Todos los precios se muestran en Soles (PEN S/) e incluyen IGV. Emitimos boleta y factura electrónica.',
  reclamaciones:
    'Libro de Reclamaciones Virtual (Código de Protección al Consumidor · Ley N° 29571): Registra cualquier queja o reclamo escribiendo a HOLA@KAWAII.SHOP indicando tu número de orden para atención en un plazo máximo de 15 días hábiles.',
};

/* Logos SVG reales reconocibles para redes sociales */
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.84 4.84 0 0 1-1-.1z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

const KawaiiRamenMiniSvg = () => (
  <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
    <path d="M5 16h22c0 6.5-5 11-11 11S5 22.5 5 16z" fill="#FFF7ED" stroke="#9A3412" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M9 12c0-2 2-3 2-5M15 11c0-2 2-3 2-5M21 12c0-2 2-3 2-5" stroke="#FF5A26" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    <path d="M7 16c2.5 1.8 5 1.8 9 0s6.5-1.8 9 0" stroke="#F59E0B" strokeWidth="1.6" fill="none" />
  </svg>
);

const Footer = () => {
  const [infoToast, setInfoToast] = useState('');

  return (
    <footer
      className="relative mt-16 border-t-[3px] border-[#FFE4D6]/85 overflow-hidden text-[#FFFDF9]"
      style={{
        background: 'linear-gradient(180deg, #FF5F00 0%, #EA4B00 100%)',
      }}
    >
      {/* Destellos sutiles pastel en las esquinas sin recargar el centro */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-0">
        <span className="hidden md:block absolute top-8 left-8 text-[#E8E2F8] text-xl opacity-80">
          ✦
        </span>
        <span className="hidden md:block absolute bottom-24 right-8 text-[#FFD6E0] text-2xl opacity-85">
          ✦
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 px-4 md:px-6 pt-10 pb-8">
        {/* FILA SUPERIOR */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-[#FFFDF9]/25 pb-7">
          {/* Izquierda: Logotipo KAWAII.SHOP sin fondo, solo con text-shadow armónico */}
          <div className="relative pt-2">
            <span className="inline-block bg-[#FEF3C7] text-[#2C1810] border border-white rounded-full px-2.5 py-0.5 -rotate-6 text-[10px] font-extrabold uppercase shadow-sm mb-1">
              FRESH DROP!
            </span>
            <h2
              className="font-kawaii-bubbly text-3xl sm:text-[34px] tracking-tight leading-none select-none"
              style={{
                WebkitTextStroke: '3px #7C2D12',
                paintOrder: 'stroke fill',
                textShadow: '0 4px 12px rgba(44, 24, 16, 0.32)',
              }}
            >
              <span className="text-[#FFFDF9]">KAWAII</span>
              <span className="text-[#FFE55C]">.SHOP</span>
            </h2>
          </div>

          {/* Centro: Mood del día */}
          <div className="hidden md:flex items-center gap-3 bg-[#FFFDF9]/95 border border-[#FFE4D6] rounded-2xl px-4 py-2 shadow-sm">
            <div className="text-right">
              <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#9A3412] leading-none">
                MOOD DEL DÍA
              </p>
              <p className="text-xs font-extrabold text-[#2C1810] uppercase mt-0.5">
                HUNGRY FOR RAMEN &amp; K-POP
              </p>
            </div>
            <KawaiiRamenMiniSvg />
          </div>

          {/* Derecha: Íconos reales de Instagram, TikTok y Facebook */}
          <div className="flex gap-3">
            {[
              { id: 'ig', name: 'Instagram @kawaii.shop.pe', icon: <InstagramIcon /> },
              { id: 'tk', name: 'TikTok @kawaiishop.pe', icon: <TikTokIcon /> },
              { id: 'fb', name: 'Facebook Kawaii Shop Perú', icon: <FacebookIcon /> },
            ].map((social) => (
              <Motion.a
                key={social.id}
                href="#catalogo"
                onClick={(e) => {
                  e.preventDefault();
                  setInfoToast(`Síguenos en ${social.name}`);
                }}
                whileHover={{ scale: 1.07, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.name}
                title={social.name}
                className="w-11 h-11 rounded-2xl bg-[#FFFDF9] text-[#2C1810] border border-[#E8E2F8] flex items-center justify-center shadow-[0_6px_14px_rgba(44,24,16,0.14)] hover:bg-[#FFF0F3] hover:text-[#FF5A26] transition-colors"
              >
                {social.icon}
              </Motion.a>
            ))}
          </div>
        </div>

        {/* BLOQUE INFORMATIVO Y LEGAL + MASCOTAS DERECHA */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mt-8 gap-8">
          <div className="flex flex-col gap-5 w-full md:flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Columna 1: EMPRESA & SEDE LEGAL */}
              <div className="text-center sm:text-left space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2C1810]/85 text-[#FFFDF9] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                  <MapPin size={11} className="text-[#FFE55C]" />
                  <span>EMPRESA &amp; SEDE</span>
                </span>
                <p className="text-[#FFFDF9] font-extrabold text-xs uppercase tracking-wide">
                  KAWAII.SHOP IMPORTACIONES E.I.R.L.
                </p>
                <p className="text-[#FFF7ED]/90 font-semibold text-[11px] leading-snug">
                  RUC: 20612849510 · Av. Petit Thouars 2450, Lince, Lima – Perú
                </p>
              </div>

              {/* Columna 2: SOPORTE Y HORARIO */}
              <div className="text-center sm:text-left space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2C1810]/85 text-[#FFFDF9] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                  <Mail size={11} className="text-[#FFD6E0]" />
                  <span>SOPORTE</span>
                </span>
                <p className="text-[#FFFDF9] font-extrabold text-xs uppercase tracking-wide">
                  HOLA@KAWAII.SHOP
                </p>
                <p className="text-[#FFF7ED]/90 font-semibold text-[11px] flex items-center justify-center sm:justify-start gap-1">
                  <Phone size={11} className="shrink-0" />
                  <span>+51 984 312 640 · Lun–Sáb 9am–8pm</span>
                </p>
              </div>

              {/* Columna 3: PAGOS CON LOGOS REALES (YAPE, PLIN, VISA) */}
              <div className="text-center sm:text-left space-y-1.5">
                <span className="inline-block rounded-full bg-[#2C1810]/85 text-[#FFFDF9] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                  PASARELAS DE PAGO
                </span>
                <div
                  className="hm-hero__logo-item hm-hero__logo-item--payments flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-0.5"
                  title="Pasarelas de Pago: Yape, Plin y Tarjetas Visa"
                >
                  <div className="rounded-xl bg-[#742384] border border-white/80 px-2.5 py-1 shadow-xs flex items-center justify-center">
                    <img
                      src={yapeLogo}
                      alt="Yape"
                      className="hm-logo-img hm-logo-img--yape h-5 w-auto object-contain"
                    />
                  </div>
                  <div className="rounded-xl bg-[#FFFDF9] border border-[#FFE4D6] px-2.5 py-1 shadow-xs flex items-center justify-center">
                    <img
                      src={plinLogo}
                      alt="Plin"
                      className="hm-logo-img hm-logo-img--plin h-5 w-auto object-contain"
                    />
                  </div>
                  <div className="rounded-xl bg-[#FFFDF9] border border-[#FFE4D6] px-2.5 py-1.5 shadow-xs flex items-center justify-center">
                    <img
                      src={visaLogo}
                      alt="Visa"
                      className="hm-logo-img hm-logo-img--visa h-3.5 w-auto object-contain"
                    />
                  </div>
                </div>
                <p className="text-[#FFF7ED]/90 font-semibold text-[11px]">
                  Boleta o factura electrónica (PEN S/)
                </p>
              </div>

              {/* Columna 4: DESPACHO & LIBRO DE RECLAMACIONES */}
              <div className="text-center sm:text-left space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2C1810]/85 text-[#FFFDF9] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                  <Truck size={11} className="text-[#E8E2F8]" />
                  <span>DESPACHO</span>
                </span>
                <p className="text-[#FFFDF9] font-extrabold text-xs uppercase tracking-wide flex items-center justify-center sm:justify-start gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#6EE7B7] border border-white/80 rounded-full animate-pulse" />
                  <span>ENVÍOS EXPRESS 24–48H</span>
                </p>
                <button
                  type="button"
                  onClick={() => setInfoToast(INFO_TOPICS.reclamaciones)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFFDF9]/95 hover:bg-white text-[#2C1810] border border-[#FFE4D6] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide shadow-xs transition-colors cursor-pointer"
                >
                  <BookOpen size={12} className="text-[#EA4B00]" />
                  <span>Libro de Reclamaciones</span>
                </button>
              </div>
            </div>

            {infoToast && (
              <div className="rounded-2xl bg-[#FFFDF9] border border-[#FFE4D6] text-[#2C1810] px-4 py-2.5 text-xs font-bold flex items-center justify-between gap-3 shadow-sm">
                <span>{infoToast}</span>
                <button
                  type="button"
                  onClick={() => setInfoToast('')}
                  className="text-[#9A3412] font-extrabold uppercase text-[10px] underline shrink-0 cursor-pointer"
                >
                  OK
                </button>
              </div>
            )}
          </div>

          {/* MASCOTAS LATERAL DERECHA */}
          <div className="w-[165px] md:w-[205px] relative shrink-0 pt-6 md:pt-0">
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-3 top-6 text-[#FFD6E0] text-sm pointer-events-none"
            >
              ✦
            </span>
            <Motion.div
              animate={{ rotate: [-5, 4] }}
              transition={{ repeat: Infinity, duration: 3.5, repeatType: 'reverse' }}
              className="absolute -top-2 md:-top-8 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 rounded-full bg-[#FFFDF9] text-[#2C1810] border border-[#E8E2F8] px-3.5 py-1 shadow-md z-20 whitespace-nowrap"
            >
              <p className="text-[10px] font-extrabold uppercase tracking-wide">
                STICKERS GRATIS!
              </p>
            </Motion.div>

            <img
              src={footerPets}
              alt="Personajes Kawaii Shop"
              loading="lazy"
              className="w-full h-auto object-contain relative z-10 drop-shadow-[0_10px_18px_rgba(44,24,16,0.22)]"
            />
          </div>
        </div>
      </div>

      {/* FRANJA INFERIOR TERRACOTA PROFUNDO (COPYRIGHT Y LEGALES) */}
      <div className="bg-[#9A3412] border-t border-[#FFFDF9]/15 px-4 md:px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3 text-[#FFFDF9] text-center">
          <div className="flex items-center gap-2">
            <span className="text-base">✌️</span>
            <p className="font-extrabold text-xs uppercase tracking-wider">
              PEACE, LOVE &amp; RAMEN
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-[11px] font-bold uppercase text-[#FFF7ED]/95">
            <button
              type="button"
              onClick={() => setInfoToast(INFO_TOPICS.reclamaciones)}
              className="hover:text-white hover:underline cursor-pointer"
            >
              Libro de Reclamaciones
            </button>
            <span aria-hidden="true" className="opacity-50">·</span>
            <button
              type="button"
              onClick={() => setInfoToast(INFO_TOPICS.privacy)}
              className="hover:text-white hover:underline cursor-pointer"
            >
              Privacidad
            </button>
            <span aria-hidden="true" className="opacity-50">·</span>
            <button
              type="button"
              onClick={() => setInfoToast(INFO_TOPICS.returns)}
              className="hover:text-white hover:underline cursor-pointer"
            >
              Cambios y Devoluciones
            </button>
            <span aria-hidden="true" className="opacity-50">·</span>
            <button
              type="button"
              onClick={() => setInfoToast(INFO_TOPICS.terms)}
              className="hover:text-white hover:underline cursor-pointer"
            >
              Términos
            </button>
          </div>

          <p className="font-extrabold text-[11px] tracking-wider text-[#FFF7ED]/90">
            © 2026 KAWAII.SHOP IMPORTACIONES E.I.R.L. · PERÚ
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
