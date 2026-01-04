import React from 'react';
import { motion } from 'framer-motion';
import animeGirl from '../../assets/images/videoframe_4661-removebg-preview.png';

const MarqueeBanner = () => {
  const messages = [
    "🔥 50% OFF RAMEN 🔥",
    "🌈 FREE SHIPPING 🌈",
    "✨ NEW KAWAII PLUSHIES ✨",
    "🥢 SPICY SNACKS 🥢",
    "🚀 FAST DELIVERY 🚀",
    "🍬 JAPANESE CANDY 🍬"
  ];

  const floatAnim = {
    y: [0, -12, 0],
    rotate: [0, 1, -1, 0],
    transition: { 
      duration: 3.5, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }
  };

  return (
    /* CAMBIO: Eliminamos cualquier posible desborde con max-w-full */
    <div className="relative w-full max-w-full mb-32 mt-40 flex flex-col items-center select-none overflow-x-hidden md:overflow-visible">
      
      {/* --- AURA KAWAII --- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-cyan-500/20 opacity-40 blur-[140px] rounded-full -z-20 animate-pulse" />

      {/* 1. CAPA TRASERA (PIERNAS) */}
      <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[340px] md:w-[460px] z-0 pointer-events-none h-[480px] overflow-hidden">
        <motion.img 
          animate={floatAnim}
          src={animeGirl} 
          className="w-full h-auto object-contain brightness-95 saturate-110"
        />
      </div>

      {/* 2. CAPA CENTRAL: MARQUEE CORREGIDO
          CAMBIO: Quitamos w-screen y usamos w-[200%] o similar para que el fondo sea continuo 
          o simplemente w-full con overflow-hidden para evitar la barra horizontal. */}
      <motion.div 
        animate={{ skewX: [-1, 1, -1] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="relative z-10 w-full bg-yellow-400 border-y-[10px] border-black py-10 overflow-hidden shadow-[0_15px_0_0_#FF5F00] -rotate-2"
      >
        <motion.div
          className="flex whitespace-nowrap gap-20"
          animate={{ x: [0, -1500] }} // Ajustado para un loop más suave
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        >
          {/* Duplicamos los mensajes para asegurar el loop sin huecos */}
          {[...messages, ...messages, ...messages].map((msg, i) => (
            <span key={i} className="text-5xl md:text-7xl font-[1000] italic uppercase flex items-center gap-12 text-black tracking-tighter drop-shadow-[2px_2px_0_white]">
              {msg}
              <motion.span 
                animate={{ 
                  scale: [1, 1.4, 1],
                  rotate: [0, 90, 180, 270, 360]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-7xl text-white drop-shadow-[4px_4px_0_#000]"
              >
                ★
              </motion.span>
            </span>
          ))}
        </motion.div>
        {/* Brillo tipo cristal sobre el amarillo */}
        <div className="absolute top-0 left-0 w-full h-[30%] bg-white/30 pointer-events-none" />
      </motion.div>

      {/* 3. CAPA FRONTAL (TORSO) */}
      <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[340px] md:w-[460px] z-20 h-[278px] md:h-[332px] overflow-hidden pointer-events-none">
        <motion.img 
          animate={floatAnim}
          src={animeGirl} 
          alt="Kawaii Hero" 
          className="w-full h-auto object-contain"
          style={{ 
            filter: 'drop-shadow(0 15px 35px rgba(0,0,0,0.6)) contrast(1.1) brightness(1.05)',
          }}
        />
      </div>

      {/* 4. BANNER INFERIOR "HEARTBEAT" */}
      <motion.div 
        animate={{ scale: [1, 1.01, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="relative z-30 w-[90%] md:w-[95%] bg-[#00E5FF] border-[6px] border-black p-6 -mt-6 shadow-[10px_10px_0_0_#000] rotate-1"
      >
        <p className="text-black font-[1000] text-center text-3xl md:text-5xl italic uppercase tracking-widest">
          🚀 MEGA SALE OPEN 🚀
        </p>
        <div className="absolute -top-10 -right-4 bg-pink-500 border-4 border-black px-4 py-2 font-black -rotate-12 text-white text-xl shadow-[5px_5px_0_0_#000] animate-bounce">
          KAWAII!
        </div>
      </motion.div>

      {/* 5. EXPLOSIÓN DE EMOJIS CORREGIDA
          CAMBIO: Usamos un contenedor con ancho controlado para que los emojis no se salgan */}
      <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden max-w-full">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0, y: 50 }}
            animate={{ 
              opacity: [0, 1, 1, 0],
              scale: [0, 1.2, 1, 0.5],
              y: [50, -150],
              x: (i % 2 === 0 ? -20 : 20) * (i + 1), // Reducido el desplazamiento en X
              rotate: [0, 20, -20, 0]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              delay: i * 0.7,
              ease: "easeOut" 
            }}
            className="absolute text-5xl"
            style={{ 
              left: `${20 + (i * 12)}%`, // Ajustado el margen izquierdo
              top: '20%',
              filter: 'drop-shadow(3px 3px 0px black)'
            }}
          >
            {["💖", "🎀", "🍭", "🍡", "🍓", "☁️"][i]}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeBanner;