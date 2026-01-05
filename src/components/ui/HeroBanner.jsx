import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import videoBg from '../../assets/video/videobaner.mp4';
import spaceBg from '../../assets/images/space.jpg';
import catHappy from '../../assets/images/cathapy.png';

const HeroBanner = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  /* Textos SOLO desktop */
  const floatingTexts = useMemo(() => {
    if (isMobile) return [];
    return [
      { text: "KAWAII", x: -220, y: -160, rotate: -15, color: "text-pink-500", delay: 0 },
      { text: "MEOW!!", x: 240, y: -140, rotate: 20, color: "text-yellow-400", delay: 0.5 },
      { text: "SHOP NOW", x: -280, y: 50, rotate: -10, color: "text-cyan-400", delay: 1 },
      { text: "SALE!", x: 260, y: 30, rotate: 15, color: "text-[#FF5F00]", delay: 1.5 },
      { text: "OISHI", x: 0, y: -200, rotate: 5, color: "text-purple-500", delay: 2 },
      { text: "NYAN!", x: 0, y: 150, rotate: -5, color: "text-green-400", delay: 2.5 }
    ];
  }, [isMobile]);

  return (
    <div className="relative w-full h-[600px] overflow-hidden border-b-8 border-[#FF5F00] flex items-center justify-center bg-black">

      {/* BACKGROUND DINÁMICO */}
      {!isMobile ? (
        /* DESKTOP → VIDEO */
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
        >
          <source src={videoBg} type="video/mp4" />
        </video>
      ) : (
        /* MÓVIL → IMAGEN ESTÁTICA */
        <img
          src={spaceBg}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover opacity-45 pointer-events-none"
          loading="eager"
        />
      )}

      {/* TEXTOS EXPLOSIVOS SOLO DESKTOP */}
      {!isMobile && (
        <div className="absolute inset-0 pointer-events-none z-10">
          {floatingTexts.map((item, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: [0, item.x],
                y: [0, item.y],
                rotate: item.rotate
              }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                delay: item.delay,
                ease: "easeOut"
              }}
              className={`absolute font-[1000] text-7xl italic uppercase ${item.color}
                drop-shadow-[4px_4px_0_#000] whitespace-nowrap`}
            >
              {item.text}
            </motion.span>
          ))}
        </div>
      )}

      {/* GATO CENTRAL (ÚNICA ANIMACIÓN EN MÓVIL) */}
      <div className="relative z-20 flex flex-col items-center pt-24">
        <motion.div
          animate={{ y: [4, -6, 4] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          {/* Glow estático → barato para GPU */}
          <div className="absolute inset-0 bg-[#FF5F00] blur-[30px] opacity-40 rounded-full" />

          <img
            src={catHappy}
            alt="Happy Cat"
            className="w-32 md:w-52 relative z-10"
            loading="lazy"
          />
        </motion.div>

        {/* BOTONES */}
        <div className="flex gap-4 mt-6 px-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="bg-[#FF5F00] text-white font-[1000] text-xl md:text-4xl px-6 py-4 border-4 border-white shadow-[6px_6px_0_0_#000] uppercase italic"
          >
            BUY NOW!
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black font-[1000] text-xl md:text-4xl px-6 py-4 border-4 border-[#FF5F00] shadow-[6px_6px_0_0_#000] uppercase italic"
          >
            K-POP!
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
