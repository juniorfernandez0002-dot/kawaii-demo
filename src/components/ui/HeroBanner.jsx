import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import videoBg from '../../assets/video/videobaner.mp4';
import catHappy from '../../assets/images/cathapy.png';

const HeroBanner = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  /* Memo = no recalcular en cada render */
  const floatingTexts = useMemo(() => [
    { text: "KAWAII", x: -220, y: -160, rotate: -15, color: "text-pink-500", delay: 0 },
    { text: "MEOW!!", x: 240, y: -140, rotate: 20, color: "text-yellow-400", delay: 0.5 },
    { text: "SHOP NOW", x: -280, y: 50, rotate: -10, color: "text-cyan-400", delay: 1 },
    { text: "SALE!", x: 260, y: 30, rotate: 15, color: "text-[#FF5F00]", delay: 1.5 },
    ...(!isMobile ? [
      { text: "OISHI", x: 0, y: -200, rotate: 5, color: "text-purple-500", delay: 2 },
      { text: "NYAN!", x: 0, y: 150, rotate: -5, color: "text-green-400", delay: 2.5 }
    ] : [])
  ], [isMobile]);

  return (
    <div className="relative w-full h-[600px] bg-black overflow-hidden border-b-8 border-[#FF5F00] flex items-center justify-center">

      {/* VIDEO OPTIMIZADO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none transform-gpu"
      >
        <source src={videoBg} type="video/mp4" />
      </video>

      {/* TEXTOS FLOTANTES */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        {floatingTexts.map((item, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.1, 1, 0],
              x: [0, item.x * (isMobile ? 0.5 : 1)],
              y: [0, item.y * (isMobile ? 0.5 : 1)],
              opacity: [0, 1, 1, 0],
              rotate: item.rotate
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              delay: item.delay,
              ease: "easeOut"
            }}
            className={`absolute font-[1000] text-4xl md:text-7xl italic uppercase ${item.color}
              drop-shadow-[4px_4px_0_#000] whitespace-nowrap transform-gpu`}
          >
            {item.text}
          </motion.span>
        ))}
      </div>

      {/* GATO CENTRAL */}
      <div className="relative flex flex-col items-center pt-24 z-20 w-full">
        <motion.div
          animate={{
            y: [6, -6, 6],
            rotate: [-2, 2, -2],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="relative -mb-6 md:-mb-12 transform-gpu"
        >
          {/* Glow NO animado (clave) */}
          <div className="absolute inset-0 bg-[#FF5F00] blur-[35px] opacity-50 rounded-full" />
          <img
            src={catHappy}
            alt="Happy Cat"
            className="w-32 md:w-52 relative z-10 block drop-shadow-[0_0_16px_rgba(255,255,255,0.5)]"
            loading="lazy"
          />
        </motion.div>

        {/* BOTONES */}
        <div className="relative z-20 flex flex-wrap justify-center gap-4 px-4">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#FF5F00] text-white font-[1000] text-xl md:text-4xl px-6 md:px-10 py-4 md:py-5 border-4 border-white shadow-[6px_6px_0_0_#000] uppercase italic"
          >
            BUY NOW!
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black font-[1000] text-xl md:text-4xl px-6 md:px-10 py-4 md:py-5 border-4 border-[#FF5F00] shadow-[6px_6px_0_0_#000] uppercase italic"
          >
            K-POP!
          </motion.button>
        </div>
      </div>

      {/* LÍNEAS DE VELOCIDAD OPTIMIZADAS */}
      <div className="absolute inset-0 pointer-events-none opacity-25 z-0">
        {[...Array(isMobile ? 6 : 12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.15, 0.4, 0.15] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.08 }}
            className="absolute bg-white transform-gpu"
            style={{
              width: '2px',
              height: isMobile ? '100px' : '160px',
              left: '50%',
              top: '50%',
              transform: `rotate(${i * (isMobile ? 60 : 30)}deg) translateY(-320px)`
            }}
          />
        ))}
      </div>

    </div>
  );
};

export default HeroBanner;
