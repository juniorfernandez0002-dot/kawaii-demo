import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import animeGirl from '../../assets/images/videoframe_4661-removebg-preview.png';

const MarqueeBanner = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const messages = [
    "🔥 50% OFF RAMEN 🔥", "🌈 FREE SHIPPING 🌈", "✨ NEW KAWAII PLUSHIES ✨",
    "🥢 SPICY SNACKS 🥢", "🚀 FAST DELIVERY 🚀", "🍬 JAPANESE CANDY 🍬"
  ];

  const floatAnim = {
    y: [0, -10, 0],
    rotate: [0, 0.5, -0.5, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
  };

  return (
    <div className="relative w-full max-w-full mb-0 mt-56 flex flex-col items-center select-none z-10">

      {/* 1. CHICA FONDO */}
      <div className="absolute -top-56 md:-top-80 left-1/2 -translate-x-1/2 w-[350px] md:w-[550px] z-0 pointer-events-none h-[120%] overflow-hidden">
        <motion.img
          animate={floatAnim}
          src={animeGirl}
          className="w-full h-auto object-contain brightness-95 saturate-110"
          style={{ objectPosition: 'bottom' }}
        />
      </div>

      {/* 2. MARQUEE */}
      <motion.div
        animate={{ skewX: [-1, 1, -1] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="relative z-10 w-full bg-yellow-400 border-y-[10px] border-black py-10 overflow-hidden shadow-[0_15px_0_0_#FF5F00] -rotate-2"
      >
        <motion.div
          className="flex whitespace-nowrap gap-20"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: isMobile ? 15 : 25, ease: "linear" }}
        >
          {[...messages, ...messages].map((msg, i) => (
            <span
              key={i}
              className="text-5xl md:text-7xl font-[1000] italic uppercase flex items-center gap-12 text-black tracking-tighter drop-shadow-[2px_2px_0_white]"
            >
              {msg}
              <span className="text-white drop-shadow-[4px_4px_0_#000]">★</span>
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* 3. CHICA FRENTE */}
      <div className="absolute -top-56 md:-top-80 left-1/2 -translate-x-1/2 w-[350px] md:w-[550px] z-20 pointer-events-none">
        <motion.img
          animate={floatAnim}
          src={animeGirl}
          className="w-full h-auto object-contain"
          style={{
            filter: 'drop-shadow(0 15px 35px rgba(0,0,0,0.6))',
            clipPath: isMobile ? 'inset(0% 0% 35% 0%)' : 'inset(0% 0% 40% 0%)'
          }}
        />
      </div>

      {/* 4. BANNER AZUL */}
      <motion.div
        animate={{ scale: [1, 1.01, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="relative z-30 w-[94%] md:w-[95%] bg-[#00E5FF] border-[4px] md:border-[6px] border-black p-4 md:p-6 -mt-10 md:-mt-8 shadow-[6px_6px_0_0_#000] md:shadow-[10px_10px_0_0_#000] rotate-1"
      >
        <p className="text-black font-[1000] text-center text-[6.5vw] md:text-6xl italic uppercase tracking-tighter md:tracking-widest leading-none">
          🚀 MEGA SALE OPEN 🚀
        </p>
        <div className="absolute -top-6 -right-2 md:-top-10 md:-right-4 bg-pink-500 border-2 md:border-4 border-black px-2 md:px-4 py-1 font-black -rotate-12 text-white text-xs md:text-2xl shadow-[3px_3px_0_0_#000] animate-bounce">
          KAWAII!
        </div>
      </motion.div>

      {/* 5. EMOJIS — SOLO ANIMACIÓN CORREGIDA */}
      <div className="absolute inset-0 pointer-events-none z-50">
        {[...Array(isMobile ? 4 : 6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0, 1.2, 1, 0],
              y: [120, -260],
              rotate: [0, 30, -30, 0]
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              delay: i * 0.7,
              ease: "easeOut"
            }}
            className="absolute text-6xl"
            style={{
              left: `${15 + (i * 15)}%`,
              top: '25%',
              filter: 'drop-shadow(3px 3px 0 black)'
            }}
          >
            {["💖", "🍭", "🎀", "🍓", "✨", "☁️"][i % 6]}
          </motion.div>
        ))}
      </div>

    </div>
  );
};

export default MarqueeBanner;
