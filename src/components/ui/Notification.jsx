import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import arigatoSound from '../../assets/sonido/arigato-37624.mp3'; // Importación relativa

const Notification = ({ message, isVisible, onClose, onPlaySound }) => {
  const audioRef = useRef(new Audio(arigatoSound));

  useEffect(() => {
    if (isVisible) {
      // 1. Ejecutamos la función que bajará el volumen en el Navbar
      if (onPlaySound) onPlaySound(true);

      // 2. Reproducimos el sonido "Arigato"
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(err => console.log("Audio play blocked", err));

      // 3. Cuando el sonido termine, restauramos el volumen
      audioRef.current.onended = () => {
        if (onPlaySound) onPlaySound(false);
      };

      const timer = setTimeout(onClose, 3000);
      return () => {
        clearTimeout(timer);
        // Si se cierra antes de tiempo, restauramos volumen
        if (onPlaySound) onPlaySound(false);
      };
    }
  }, [isVisible, onClose, onPlaySound]);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed top-24 right-0 z-[300] pointer-events-none overflow-hidden p-10">
          <div className="relative">
            <motion.div
              initial={{ scale: 0, rotate: 20, x: 150 }}
              animate={{ scale: 1, rotate: -4, x: 0 }}
              exit={{ scale: 0, opacity: 0, rotate: 45, x: 50 }}
              className="relative bg-[#FF0055] border-[5px] border-black p-5 shadow-[8px_8px_0_0_#000] min-w-[260px] pointer-events-auto"
            >
              <div className="absolute inset-0 opacity-10 pointer-events-none" 
                   style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 10px, transparent 10px, transparent 20px)' }} />

              <motion.div 
                animate={{ scale: [1, 1.2, 1], backgroundColor: ['#FFE600', '#FFFFFF', '#FFE600'] }}
                transition={{ duration: 0.2, repeat: Infinity }}
                className="absolute -top-6 -left-6 bg-yellow-400 border-4 border-black px-2 py-1 text-black font-[1000] text-xs -rotate-12 shadow-[4px_4px_0_0_#000]"
              >
                HOT ITEM!
              </motion.div>

              <div className="relative z-10">
                <p className="font-[1000] text-white uppercase italic text-xl leading-none tracking-tighter drop-shadow-[3px_3px_0_#000]">
                  {message}
                </p>
                <div className="mt-2 h-1 w-full bg-black/20" />
                <p className="text-[10px] text-yellow-300 font-bold mt-1 animate-pulse">
                  CHECK IT OUT • CHECK IT OUT • CHECK IT OUT
                </p>
              </div>

              <motion.span 
                animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="absolute -top-8 right-0 text-4xl"
              >
                💥
              </motion.span>
            </motion.div>
            <div className="absolute inset-0 -z-10 bg-white opacity-20 blur-xl animate-ping" />
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Notification;