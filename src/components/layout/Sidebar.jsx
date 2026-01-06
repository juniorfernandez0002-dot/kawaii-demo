import React from 'react';
import { motion } from 'framer-motion';

// Recibimos "isCartOpen" desde el componente padre (App o Layout)
const Sidebar = ({ isCartOpen }) => {
  const luckyItems = [
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJueHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpx/374pcIB5lepHO/giphy.gif",
  ];

  return (
    <div className={`
      fixed z-[100] 
      bottom-0 md:bottom-auto 
      md:top-32 md:right-4 
      w-full md:w-auto 
      pointer-events-none
      transition-transform duration-500 ease-in-out
      /* Si el carrito está abierto en móvil, empujamos el sidebar 100px abajo para que no tape */
      ${isCartOpen ? 'translate-y-24 md:translate-y-0 md:opacity-20' : 'translate-y-0 opacity-100'}
    `}>
      <div className="
        flex flex-row md:flex-col 
        items-stretch md:items-end 
        justify-between md:justify-center 
        gap-2 md:gap-4 
        bg-black md:bg-transparent 
        p-2 md:p-0 
        border-t-[6px] border-[#FF5F00] md:border-0 
        pointer-events-auto
        pb-5 md:pb-0
      ">
        
        <div className="flex items-center justify-center px-2 md:px-0">
          <motion.img 
            animate={{ y: [0, -8, 0] }} 
            transition={{ repeat: Infinity, duration: 2.5 }}
            src={luckyItems[0]} 
            className="w-14 h-14 md:w-20 md:h-20 border-4 border-white md:border-black bg-white p-1 shadow-[4px_4px_0_0_#FF5F00] rounded-xl md:rounded-none"
          />
        </div>

        <div className="flex flex-row md:flex-col gap-2 md:gap-3 items-center flex-1 md:flex-none pr-2 md:pr-0">
          {['VIP', 'EVENT', 'HOT'].map((text, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.95 }}
              className={`
                flex-1 md:flex-none w-full md:w-32
                bg-yellow-400 border-[3px] border-black 
                font-[1000] text-black 
                py-3 md:py-3 
                italic shadow-[3px_3px_0_0_#FF5F00] md:shadow-[5px_5px_0_0_#000]
                text-[14px] md:text-[16px]
                ${i === 1 ? 'rotate-1' : '-rotate-2'} md:rotate-6
                hover:rotate-0 transition-all cursor-pointer whitespace-nowrap
              `}
            >
              {text}!!
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;