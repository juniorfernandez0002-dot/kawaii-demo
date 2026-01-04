import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import nyanCursor from '../../assets/images/nyancatcursor.png';

const CustomCursor = () => {
  const [hasMoved, setHasMoved] = useState(false);

  // Configuración de movimiento ultra-rápida para que no tenga lag
  const springConfig = { damping: 35, stiffness: 600, mass: 0.5 };
  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!hasMoved) setHasMoved(true);
      
      // Ajuste exacto: La cabeza del gato es el punto de impacto del clic
      cursorX.set(e.clientX - 10);
      cursorY.set(e.clientY - 12);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorX, cursorY, hasMoved]);

  // Evita el destello inicial en la esquina 0,0
  if (!hasMoved) return (
    <style>{`* { cursor: none !important; } a, button { cursor: none !important; }`}</style>
  );

  return (
    <>
      <style>
        {`
          /* Ocultar cursor nativo en toda la pantalla y elementos */
          * { cursor: none !important; }
          a, button, input, select, [role="button"] { cursor: none !important; }
        `}
      </style>

      {/* Contenedor del Gato Único - Sin arcoíris ni sombras extra */}
      <motion.div
        className="fixed top-0 left-0 z-[999999] pointer-events-none"
        style={{ x: cursorX, y: cursorY }}
      >
        <img 
          src={nyanCursor} 
          alt="Nyan Cursor" 
          className="w-14 h-auto drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
          style={{ 
            display: 'block',
            imageRendering: 'pixelated' // Mantiene la nitidez si es pixel art
          }}
        />
      </motion.div>
    </>
  );
};

export default CustomCursor;