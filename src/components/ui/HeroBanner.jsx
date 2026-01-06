import React, { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";

import videoBg from "../../assets/video/videobaner.mp4";
import mobileBg from "../../assets/images/space.jpg";
import catHappy from "../../assets/images/cathapy.png";

const HeroBanner = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const arcTexts = useMemo(() => [
    { text: "KAWAII", x: -280, y: -160, rotate: -25, color: "text-pink-500", size: "text-4xl md:text-7xl" },
    { text: "OISHI", x: 0, y: -240, rotate: 0, color: "text-purple-500", size: "text-3xl md:text-6xl" },
    { text: "MEOW!!", x: 280, y: -160, rotate: 25, color: "text-yellow-400", size: "text-4xl md:text-7xl" },
    { text: "SHOP NOW", x: -320, y: 70, rotate: -15, color: "text-cyan-400", size: "text-2xl md:text-5xl" },
    { text: "SALE!", x: 320, y: 70, rotate: 15, color: "text-[#FF5F00]", size: "text-5xl md:text-8xl" },
    { text: "NYAN!", x: 0, y: 220, rotate: 0, color: "text-green-400", size: "text-3xl md:text-6xl" }
  ], []);

  return (
    <div className="relative w-full h-[650px] md:h-[750px] overflow-hidden border-b-[10px] border-black flex items-center justify-center bg-black select-none">

      {/* 1. BACKGROUND */}
      <div className="absolute inset-0 z-0">
        {!isMobile ? (
          <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-30 brightness-50">
            <source src={videoBg} type="video/mp4" />
          </video>
        ) : (
          <div className="w-full h-full bg-cover bg-center opacity-40" style={{ backgroundImage: `url(${mobileBg})` }} />
        )}
      </div>

      {/* 2. AMOR (사랑 & 愛) - AJUSTE FINAL ABSOLUTO: -10px adicionales (Total -75px PC) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <span 
          className="absolute translate-x-[-150px] md:translate-x-[-220px] translate-y-[-45px] md:translate-y-[-75px] 
                     text-6xl md:text-9xl font-black text-pink-400 opacity-90 rotate-[-15deg]"
          style={{ 
            filter: 'drop-shadow(0 0 15px #ff69b4) drop-shadow(0 0 40px #ff1493)',
            WebkitTextStroke: "2px white"
          }}
        >
          사랑
        </span>

        <span 
          className="absolute translate-x-[150px] md:translate-x-[220px] translate-y-[-45px] md:translate-y-[-75px] 
                     text-6xl md:text-9xl font-black text-cyan-300 opacity-90 rotate-[15deg]"
          style={{ 
            filter: 'drop-shadow(0 0 15px #00ffff) drop-shadow(0 0 40px #00ced1)',
            WebkitTextStroke: "2px white"
          }}
        >
          愛
        </span>
      </div>

      {/* 3. TEXTOS EN ARCO (Z-20) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
        {arcTexts.map((item, i) => (
          <span
            key={i}
            className={`absolute font-[1000] ${item.size} italic uppercase ${item.color} 
              drop-shadow-[4px_4px_0_#000] tracking-tighter whitespace-nowrap`}
            style={{
              transform: `translate(${item.x * (isMobile ? 0.45 : 1)}px, ${item.y * (isMobile ? 0.65 : 1)}px) rotate(${item.rotate}deg)`,
              WebkitTextStroke: "1.5px black"
            }}
          >
            {item.text}
          </span>
        ))}
      </div>

      {/* 4. GATO (Z-25: Detrás de botones) */}
      <div className="relative flex flex-col items-center z-25 w-full mt-20">
        <div className="relative -mb-12 md:-mb-20">
          <div className="absolute inset-0 bg-[#FF5F00] blur-[80px] opacity-40 rounded-full scale-150" />
          <img
            src={catHappy}
            alt="Happy Cat"
            className="w-48 md:w-72 relative z-10 drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] filter contrast-125"
          />
        </div>

        {/* 5. BOTONES (Z-40: Encima del gato) */}
        <div className="relative z-40 flex flex-col md:flex-row justify-center gap-6 px-4">
          <motion.button
            whileHover={{ scale: 1.1, rotate: -2 }}
            whileTap={{ scale: 0.9 }}
            className="bg-[#FF5F00] text-white font-[1000] text-3xl md:text-6xl px-10 py-5 border-[6px] border-black shadow-[10px_10px_0_0_#000] uppercase italic tracking-tighter transition-colors hover:bg-[#ff7a2e]"
          >
            BUY NOW!
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1, rotate: 2 }}
            whileTap={{ scale: 0.9 }}
            className="bg-white text-black font-[1000] text-3xl md:text-6xl px-10 py-5 border-[6px] border-black shadow-[10px_10px_0_0_#FF5F00] uppercase italic tracking-tighter transition-colors hover:text-[#FF5F00]"
          >
            K-POP!
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;