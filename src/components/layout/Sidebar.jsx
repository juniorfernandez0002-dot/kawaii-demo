import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Sidebar = ({ isCartOpen }) => {
  const [isVisible, setIsVisible] = useState(true);

  const luckyItems = [
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJueHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpx/374pcIB5lepHO/giphy.gif",
  ];

  return (
    <div className={`
      fixed z-[100] 
      bottom-0 md:bottom-auto 
      md:top-32 md:right-0 
      w-full md:w-auto 
      pointer-events-none
      transition-all duration-500 ease-in-out
      ${isCartOpen 
        ? 'translate-y-full md:translate-y-0 md:translate-x-full md:opacity-0' 
        : 'translate-y-0 opacity-100'}
    `}>
      
      <div className="relative flex flex-row md:flex-col items-center md:items-end pointer-events-auto">
        
        {/* BOTÓN TOGGLE ÚNICAMENTE CON ICONO */}
        <button
          onClick={() => setIsVisible(!isVisible)}
          className="
            absolute -top-14 right-4 md:static
            bg-black text-white p-3
            border-4 border-black shadow-[4px_4px_0_0_#FF5F00]
            hover:bg-[#FF5F00] transition-all
            mb-2 flex items-center justify-center
          "
        >
          {isVisible ? (
            <ChevronRight size={28} strokeWidth={4} />
          ) : (
            <ChevronLeft size={28} strokeWidth={4} />
          )}
        </button>

        {/* CONTENIDO DEL SIDEBAR */}
        <AnimatePresence>
          {isVisible && (
            <motion.div
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              transition={{ type: "spring", stiffness: 250, damping: 25 }}
              className="
                flex flex-row md:flex-col 
                items-stretch md:items-end 
                justify-between md:justify-center 
                gap-2 md:gap-4 
                bg-black
                p-3 md:p-6 
                border-t-[8px] border-[#FF5F00] md:border-l-[8px] md:border-t-0
                w-full md:w-auto
                pb-6 md:pb-8
              "
            >
              <div className="flex items-center justify-center px-2 md:px-0">
                <motion.img 
                  animate={{ scale: [1, 1.05, 1] }} 
                  transition={{ repeat: Infinity, duration: 3 }}
                  src={luckyItems[0]} 
                  className="w-16 h-16 md:w-28 md:h-28 border-4 border-white bg-white p-1 shadow-[6px_6px_0_0_#FF5F00]"
                />
              </div>

              <div className="flex flex-row md:flex-col gap-3 md:gap-4 items-center flex-1 md:flex-none pr-2 md:pr-0">
                {[
                  { es: 'VIP' }, 
                  { es: 'EVENTO' }, 
                  { es: 'POPULAR' }
                ].map((item, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.05, x: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="
                      flex-1 md:flex-none w-full md:w-36
                      bg-yellow-400 border-4 border-black 
                      font-[1000] text-black 
                      py-4 italic shadow-[4px_4px_0_0_#FF5F00]
                      text-[12px] md:text-[15px]
                      hover:rotate-0 transition-all cursor-pointer uppercase
                    "
                  >
                    {item.es}!!
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Sidebar;