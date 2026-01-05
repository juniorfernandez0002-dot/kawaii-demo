import React from 'react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const luckyItems = [
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJueHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpx/374pcIB5lepHO/giphy.gif",
  ];

  return (
    /* UX LOGIC: 
       - PC: Se mantiene como Sidebar lateral derecho.
       - Móvil: Se convierte en una barra fija inferior que no estorba la visión central.
    */
    <div className="
      fixed z-[100]
      bottom-0 md:bottom-auto
      md:top-32 md:right-4
      w-full md:w-auto
      pointer-events-none
    ">
      <div className="
        flex flex-row md:flex-col
        items-center justify-center md:items-end
        gap-2 md:gap-4
        bg-black md:bg-transparent
        p-3 md:p-0
        border-t-4 border-black md:border-0
        pointer-events-auto
      ">
        
        {/* El Gatito ahora es un "Badge" que sobresale en móvil */}
        <div className="absolute -top-12 left-4 md:relative md:top-0 md:left-0">
          <motion.img 
            animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }} 
            transition={{ repeat: Infinity, duration: 2.5 }}
            src={luckyItems[0]} 
            className="w-16 h-16 md:w-20 md:h-20 border-4 border-black bg-white p-1 shadow-[4px_4px_0_0_#FF5F00]"
          />
        </div>

        {/* Botones Estilo Sticker */}
        <div className="flex flex-row md:flex-col gap-3 md:gap-3 items-center">
          {['VIP', 'EVENT', 'HOT'].map((text, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className={`
                bg-yellow-400 border-[3px] border-black 
                font-[1000] text-black 
                px-4 py-2 md:px-3 md:py-3 
                italic shadow-[4px_4px_0_0_#FF5F00] md:shadow-[4px_4px_0_0_#000]
                text-[11px] md:text-[12px]
                /* En móvil rotación mínima para legibilidad, en PC rotación neobrutalista */
                ${i % 2 === 0 ? 'rotate-2' : '-rotate-2'} md:rotate-6
                hover:rotate-0 transition-all cursor-pointer whitespace-nowrap
              `}
            >
              {text}!!
            </motion.button>
          ))}
        </div>

        {/* Decoración Neobrutalista solo para móvil (franja naranja abajo) */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-[#FF5F00] md:hidden"></div>
      </div>
    </div>
  );
};

export default Sidebar;