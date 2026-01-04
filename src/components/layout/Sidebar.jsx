import React from 'react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const luckyItems = [
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJueHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpxeHpx/374pcIB5lepHO/giphy.gif",
  ];

  return (
    /* CAMBIO: Aumentamos un poco el margen derecho (right-4) para dar aire a la rotación y sombras */
    <div className="fixed right-4 top-32 z-40 flex flex-col gap-3 pointer-events-none md:pointer-events-auto overflow-visible">
      
      {/* Gatito de la Suerte Flotante */}
      <motion.img 
        animate={{ y: [0, -10, 0] }} 
        transition={{ repeat: Infinity, duration: 2 }}
        src={luckyItems[0]} 
        className="w-16 h-16 md:w-20 md:h-20 border-2 border-white bg-black p-1 shadow-[4px_4px_0_0_#FF5F00] self-end"
      />
      
      {/* Botones de Acción Rápida */}
      {['VIP', 'EVENT', 'HOT'].map((text, i) => (
        <motion.button
          key={i}
          /* CAMBIO: Eliminamos el x: -10 que puede causar conflicto y suavizamos el escalado */
          whileHover={{ scale: 1.1, rotate: 0 }}
          whileTap={{ scale: 0.9 }}
          /* CAMBIO: Ajustamos el margen para que la sombra y la rotación tengan espacio interno */
          className="bg-yellow-400 border-[3px] border-black font-[1000] text-black px-3 py-3 italic shadow-[4px_4px_0_0_#000] text-[10px] rotate-6 hover:rotate-0 transition-transform self-end"
        >
          {text}!!
        </motion.button>
      ))}
    </div>
  );
};

export default Sidebar;