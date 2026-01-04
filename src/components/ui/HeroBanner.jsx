import React from 'react';
import { motion } from 'framer-motion';
import videoBg from '../../assets/video/videobaner.mp4';
import catHappy from '../../assets/images/cathapy.png';

const HeroBanner = () => {
  const floatingTexts = [
    { text: "KAWAII", x: -220, y: -160, rotate: -15, color: "text-pink-500", delay: 0 },
    { text: "MEOW!!", x: 240, y: -140, rotate: 20, color: "text-yellow-400", delay: 0.5 },
    { text: "SHOP NOW", x: -280, y: 50, rotate: -10, color: "text-cyan-400", delay: 1 },
    { text: "SALE!", x: 260, y: 30, rotate: 15, color: "text-[#FF5F00]", delay: 1.5 },
    { text: "OISHI", x: 0, y: -200, rotate: 5, color: "text-purple-500", delay: 2 },
    { text: "NYAN!", x: 0, y: 150, rotate: -5, color: "text-green-400", delay: 2.5 },
  ];

  return (
    /* AJUSTE 1: Forzamos el ancho a 100% real para que el video no estire nada */
    <div className="relative w-full max-w-full h-[600px] bg-black overflow-hidden border-b-8 border-[#FF5F00] flex items-center justify-center">
      
      {/* 1. VIDEO DE FONDO */}
      <video
        autoPlay loop muted playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
      >
        <source src={videoBg} type="video/mp4" />
      </video>

      {/* 2. TEXTOS EXPLOSIVOS */}
      {/* AJUSTE 2: Añadimos 'max-w-full' y 'left-0 right-0' para anclar el contenedor de textos */}
      <div className="absolute inset-0 left-0 right-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden max-w-full">
        {floatingTexts.map((item, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1.2, 1, 1.2, 0],
              x: [0, item.x], 
              y: [0, item.y], 
              opacity: [0, 1, 1, 1, 0],
              rotate: [0, item.rotate]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              delay: item.delay,
              ease: "easeInOut" 
            }}
            /* AJUSTE 3: 'will-change-transform' ayuda al navegador a optimizar el renderizado sin crear scroll fantasma */
            className={`absolute font-black text-4xl md:text-7xl italic drop-shadow-[6px_6px_0_#000] uppercase ${item.color} whitespace-nowrap will-change-transform`}
          >
            {item.text}
          </motion.span>
        ))}
      </div>

      {/* 3. GRUPO CENTRAL: Gato y Botones */}
      <div className="relative flex flex-col items-center pt-24 z-20 w-full">
        <motion.div
          animate={{ 
            y: [5, -10, 5],
            rotate: [-2, 2, -2],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="z-10 -mb-6 md:-mb-12 relative" 
        >
          <div className="absolute inset-0 bg-[#FF5F00] blur-[50px] opacity-60 rounded-full animate-pulse"></div>
          <img 
            src={catHappy} 
            alt="Happy Cat" 
            className="w-32 md:w-52 relative z-10 block drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]" 
          />
        </motion.div>

        {/* Botones - Ajustados para móviles (flex-wrap) */}
        <div className="relative z-20 flex flex-wrap justify-center gap-4 px-4">
          <motion.button 
            whileHover={{ scale: 1.1, rotate: -3 }}
            whileTap={{ scale: 0.9 }}
            className="bg-[#FF5F00] text-white md:text-black font-black text-xl md:text-4xl px-6 md:px-10 py-4 md:py-5 border-4 border-white shadow-[6px_6px_0_0_#000] md:shadow-[10px_10px_0_0_#000] uppercase italic transition-colors"
          >
            BUY NOW!
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1, rotate: 3 }}
            whileTap={{ scale: 0.9 }}
            className="bg-white text-black font-black text-xl md:text-4xl px-6 md:px-10 py-4 md:py-5 border-4 border-[#FF5F00] shadow-[6px_6px_0_0_#000] md:shadow-[10px_10px_0_0_#000] uppercase italic transition-colors"
          >
            K-POP!
          </motion.button>
        </div>
      </div>

      {/* 4. LÍNEAS DE VELOCIDAD */}
      <div className="absolute inset-0 pointer-events-none opacity-30 z-0 overflow-hidden max-w-full">
        <div className="relative w-full h-full">
          {[...Array(20)].map((_, i) => (
            <motion.div 
              key={i} 
              animate={{ opacity: [0.1, 0.5, 0.1] }}
              transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }}
              className="absolute bg-white"
              style={{
                width: '2px', 
                height: '200px', 
                left: '50%', 
                top: '50%',
                transform: `rotate(${i * 18}deg) translateY(-400px)`,
                transformOrigin: '0 0'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;