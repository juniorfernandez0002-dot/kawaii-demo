import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import animeGirl from "../../assets/images/videoframe_4661-removebg-preview.png";

const MarqueeBanner = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const messages = ["🔥 50% OFF RAMEN 🔥", "🌈 FREE SHIPPING 🌈", "✨ NEW KAWAII ✨", "🚀 FAST DELIVERY 🚀"];

  return (
    <div className="relative w-full h-[500px] md:h-[650px] mt-24 md:mt-32 flex flex-col items-center justify-center select-none z-10 overflow-hidden md:overflow-visible">
      
      {/* 1. FONDO ESTÁTICO (Estrellas) */}
      <div className="absolute inset-0 flex justify-center items-center z-0 pointer-events-none">
        <span className="absolute top-[15%] left-[22%] text-4xl rotate-12 opacity-70">⭐</span>
        <span className="absolute top-[8%] right-[22%] text-5xl -rotate-12 opacity-80">⭐</span>
      </div>

      {/* 2. CAPA INFERIOR PERSONAJE (Atrás) */}
      <div className="absolute inset-0 flex justify-center items-end z-10">
        <img
          src={animeGirl}
          className="w-auto h-[110%] md:h-[130%] object-contain brightness-90 saturate-[0.85]"
          alt="body-back"
        />
      </div>

      {/* 3. MARQUEE AMARILLO (Capa Intermedia) */}
      <div className="relative z-20 w-full">
        <div className="w-full bg-yellow-400 border-y-[6px] md:border-y-[10px] border-black py-8 md:py-14 shadow-[0_8px_0_0_#FF5F00] -rotate-2 scale-110 overflow-hidden">
          <motion.div
            className="flex whitespace-nowrap gap-10 md:gap-20"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: isMobile ? 18 : 25, ease: "linear" }}
          >
            {[...messages, ...messages].map((msg, i) => (
              <span key={i} className="text-5xl md:text-8xl font-[1000] italic uppercase text-black">
                {msg}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* 4. CAPA SUPERIOR PERSONAJE (Torso/Cabeza - Siempre encima) */}
      <div className="absolute inset-0 flex justify-center items-end z-30 pointer-events-none">
        <img
          src={animeGirl}
          className="w-auto h-[110%] md:h-[130%] object-contain"
          style={{
            /* Ajuste de clipPath para que el torso "toque" el banner azul */
            clipPath: isMobile ? "inset(0% 0% 40% 0%)" : "inset(0% 0% 38% 0%)",
            filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.6))"
          }}
          alt="body-front"
        />
      </div>

      {/* 5. BANNER AZUL (Ajuste de +10px de cercanía en PC) */}
      <div className="relative z-40 w-[94%] md:w-[80%] bg-[#00E5FF] border-[5px] md:border-[8px] border-black p-4 md:p-8 -mt-16 md:-mt-32 shadow-[8px_8px_0_0_#000] rotate-1">
        <p className="text-black font-[1000] text-center text-3xl md:text-7xl italic uppercase leading-none tracking-tighter">
          🚀 MEGA SALE OPEN 🚀
        </p>
      </div>

      {/* 6. EMOJIS (Decoración estática lateral) */}
      <div className="absolute inset-0 pointer-events-none z-50">
          <span className="absolute bottom-[10%] left-[12%] text-5xl md:text-7xl rotate-12">💖</span>
          <span className="absolute bottom-[15%] right-[12%] text-5xl md:text-7xl -rotate-12">🔥</span>
      </div>
    </div>
  );
};

export default MarqueeBanner;