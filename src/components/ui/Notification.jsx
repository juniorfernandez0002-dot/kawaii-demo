import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import arigatoSound from '../../assets/sonido/arigato-37624.mp3';

const Notification = ({ message, isVisible, onClose, onPlaySound }) => {
  const audioRef = useRef(null);
  const timerRef = useRef(null);

  // Inicializar audio solo una vez
  useEffect(() => {
    audioRef.current = new Audio(arigatoSound);
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible && audioRef.current) {
      // 1. Sonido y Control de Volumen del Padre
      if (onPlaySound) onPlaySound(true);
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});

      // 2. Limpieza automática para evitar el bucle
      timerRef.current = setTimeout(() => {
        if (onPlaySound) onPlaySound(false);
        onClose();
      }, 3500);

      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        if (onPlaySound) onPlaySound(false);
      };
    }
  }, [isVisible]); // Solo reacciona al cambio de visibilidad, no a las funciones

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0, filter: "blur(10px)" }}
          className="fixed top-0 left-0 w-full md:top-20 md:left-auto md:right-10 md:w-[400px] z-[99999] pointer-events-none"
        >
          {/* CONTENEDOR DE CAOS (Efecto de capas duplicadas) */}
          <div className="relative p-4 md:p-0 pointer-events-auto">
            
            {/* Capa de fondo 1 (Cian Glitch) */}
            <div className="absolute inset-0 bg-[#00F0FF] translate-x-1 translate-y-1 border-2 border-black md:hidden" />
            
            {/* CUERPO PRINCIPAL (Móvil: Barra / PC: Cuadrado) */}
            <div className="relative bg-[#FF0055] border-[4px] border-black overflow-hidden shadow-[8px_8px_0_0_#000]">
              
              {/* Trama de fondo (Scanlines de TV vieja) */}
              <div className="absolute inset-0 pointer-events-none opacity-30" 
                style={{ backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 4px, 3px 100%' }} 
              />

              <div className="relative z-10 p-4 flex items-center justify-between md:flex-col md:items-start gap-4">
                
                {/* Lado Izquierdo / Arriba */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-white text-black text-[9px] font-[1000] px-1 border border-black animate-pulse">
                      LIVE_FEED
                    </span>
                    <span className="text-white font-black text-[10px] tracking-widest opacity-80 uppercase">
                      Area_51_Stock
                    </span>
                  </div>
                  <h2 className="text-white font-[1000] text-xl md:text-3xl italic uppercase leading-none tracking-tighter drop-shadow-[3px_3px_0_#000]">
                    {message}
                  </h2>
                </div>

                {/* Lado Derecho / Abajo */}
                <div className="flex items-center gap-2 md:w-full md:justify-between border-l-2 md:border-l-0 md:border-t-2 border-black/20 pl-4 md:pl-0 md:pt-3">
                  <div className="hidden md:flex gap-1">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-2 h-2 bg-yellow-400 border border-black" />
                    ))}
                  </div>
                  <div className="bg-black text-yellow-400 px-3 py-1 font-[1000] text-[10px] italic skew-x-[-10deg] border border-yellow-400">
                    LIMITED_ACCESS
                  </div>
                </div>

              </div>

              {/* Decoraciones de Caos Estático */}
              <div className="absolute -right-2 -bottom-2 text-6xl opacity-20 grayscale select-none">
                🏮
              </div>
              <div className="absolute top-0 right-0 h-full w-1 bg-white/20" />
            </div>

            {/* Stickers que sobresalen (Solo PC para no saturar) */}
            <div className="hidden md:block absolute -top-4 -left-4 bg-white border-4 border-black p-2 -rotate-12 shadow-[4px_4px_0_0_#000] z-20">
               <p className="text-black font-[1000] text-xs">UWA! KAWAII!</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Notification;