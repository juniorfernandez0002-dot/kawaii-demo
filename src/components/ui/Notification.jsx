import React, { useEffect, useRef } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import toastPandaBunny from '../../assets/images/toast-panda-bunny.webp';

const Notification = ({ message, isVisible, onClose, onPlaySound, onOpenCart }) => {
  const timerRef = useRef(null);
  const callbacksRef = useRef({ onClose, onPlaySound });

  useEffect(() => {
    callbacksRef.current = { onClose, onPlaySound };
  }, [onClose, onPlaySound]);

  useEffect(() => {
    if (!isVisible) return undefined;

    callbacksRef.current.onPlaySound?.(true);

    timerRef.current = setTimeout(() => {
      callbacksRef.current.onPlaySound?.(false);
      callbacksRef.current.onClose?.();
    }, 3600);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      callbacksRef.current.onPlaySound?.(false);
    };
  }, [isVisible, message]);

  return (
    <AnimatePresence>
      {isVisible && (
        <Motion.div
          role="status"
          aria-live="polite"
          initial={{ y: -80, opacity: 0, scale: 0.94 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ scale: 0.88, opacity: 0, y: -20 }}
          transition={{ type: 'spring', stiffness: 340, damping: 24 }}
          className="fixed top-20 left-3 right-5 md:top-22 md:left-auto md:right-10 md:w-[465px] z-[99999] pointer-events-none"
        >
          <div className="relative pointer-events-auto">
            {/* STICKER SUPERIOR FLOTANTE SIMPLE */}
            <div className="absolute -top-3.5 left-4 z-30 -rotate-6 bg-[#FEF3C7] border-[2.5px] border-white px-3 py-0.5 rounded-full shadow-[0_4px_12px_rgba(30,34,53,0.18)]">
              <p className="text-[#1E2235] font-extrabold text-[10px] sm:text-[11px] tracking-wide uppercase whitespace-nowrap">
                ¡LISTO!
              </p>
            </div>

            {/* PANDA BEBÉ CON CAPUCHA DE CONEJITO ROSA ABRAZANDO EL BORDE DERECHO */}
            <img
              src={toastPandaBunny}
              alt="Panda kawaii con capucha de conejo"
              className="w-20 sm:w-24 h-auto absolute -right-4 sm:-right-7 top-1/2 -translate-y-1/2 z-30 pointer-events-none select-none drop-shadow-[0_6px_12px_rgba(30,34,53,0.22)]"
            />

            {/* DESTELLOS Y CORAZONES SUTILES FLOTANTES */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -top-2 left-32 text-pink-300 text-xs pointer-events-none z-25 animate-pulse"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-2 left-10 text-sky-200 text-xs pointer-events-none z-25"
            >
              ✦
            </span>

            {/* CUERPO NUBE 3D ALGODÓN DE AZÚCAR (#F7C5CE → #E4C6F5 → #C2E5F8) */}
            <div className="relative">
              {/* Lóbulos redondeados superiores/inferiores para silueta orgánica de nube */}
              <div
                aria-hidden="true"
                className="flex justify-center items-end -mb-5 px-8 pointer-events-none relative z-0"
              >
                <span className="w-16 sm:w-20 h-9 rounded-full bg-[#F7C5CE]" />
                <span className="w-20 sm:w-24 h-11 rounded-full bg-[#EEC5E3] -mx-3" />
                <span className="w-20 sm:w-24 h-11 rounded-full bg-[#E4C6F5] -mx-3" />
                <span className="w-16 sm:w-20 h-9 rounded-full bg-[#C2E5F8]" />
              </div>

              <div
                className="relative z-10 rounded-full pl-5 pr-16 sm:pl-6 sm:pr-20 py-3.5 sm:py-4 border-[2px] border-white/85 overflow-hidden"
                style={{
                  background: 'linear-gradient(90deg, #F7C5CE 0%, #E4C6F5 52%, #C2E5F8 100%)',
                  boxShadow:
                    'inset 0 6px 14px rgba(255,255,255,0.75), inset 0 -6px 14px rgba(148,163,184,0.25), 0 14px 30px rgba(30,34,53,0.2)',
                }}
              >
                {/* Brillo azucarado sutil */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none opacity-45"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.65) 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                    backgroundPosition: '0 0, 9px 9px',
                  }}
                />

                <div className="relative z-10 flex items-center justify-between gap-2.5 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="bg-[#F9A8D4] text-[#1E2235] text-[9px] sm:text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-white/90 uppercase tracking-wide shadow-[inset_0_2px_4px_rgba(255,255,255,0.55),0_2px_6px_rgba(244,114,182,0.3)]"
                      >
                        ✓ PRODUCTO AGREGADO
                      </span>
                    </div>

                    <h2
                      className="font-kawaii-bubbly text-white text-sm sm:text-[17px] uppercase leading-tight tracking-tight truncate"
                      style={{
                        WebkitTextStroke: '3px #8B5CF6',
                        paintOrder: 'stroke fill',
                        filter: 'drop-shadow(0 2px 4px rgba(109, 40, 217, 0.28))',
                      }}
                    >
                      {message}
                    </h2>
                  </div>

                  {/* BOTÓN PÍLDORA 3D CORAL "CARRITO" */}
                  <button
                    type="button"
                    onClick={() => {
                      onClose?.();
                      onOpenCart?.();
                    }}
                    className="shrink-0 rounded-full bg-gradient-to-b from-[#FF8F6B] to-[#FF5E3A] border-2 border-[#FFD2C4]/80 px-3.5 sm:px-4 py-1.5 sm:py-2 font-extrabold text-[10px] sm:text-xs text-[#FEF3C7] uppercase tracking-wide shadow-[0_4px_0_#D94826,0_6px_12px_rgba(225,29,72,0.28)] active:translate-y-0.5 active:shadow-[0_2px_0_#D94826] transition-all cursor-pointer hover:brightness-105"
                  >
                    CARRITO
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
};

export default Notification;
