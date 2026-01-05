import { useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
  // Usamos un estado para forzar el re-render solo cuando confirmamos que es PC
  const [isVisible, setIsVisible] = useState(false);
  const rafId = useRef(null);

  // Springs optimizados
  const cursorX = useSpring(-100, {
    stiffness: 500,
    damping: 35,
    mass: 0.4
  });

  const cursorY = useSpring(-100, {
    stiffness: 500,
    damping: 35,
    mass: 0.4
  });

  useEffect(() => {
    // Detectar si es móvil o tablet (dispositivos táctiles)
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    const isSmallScreen = window.innerWidth < 768;

    if (isTouchDevice || isSmallScreen) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);

    const moveCursor = (e) => {
      if (rafId.current) return;

      rafId.current = requestAnimationFrame(() => {
        // Centramos el cursor (asumiendo que la imagen mide aprox 40px -> -20)
        cursorX.set(e.clientX - 20);
        cursorY.set(e.clientY - 20);
        rafId.current = null;
      });
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [cursorX, cursorY]);

  // Si es móvil, no renderizamos nada para ahorrar recursos
  if (!isVisible) return null;

  return (
    <>
      {/* Ocultar cursor nativo SOLO en pantallas grandes */}
      <style>
        {`
          @media (min-width: 769px) {
            * {
              cursor: none !important;
            }
          }
        `}
      </style>

      <motion.div
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
          zIndex: 9999999, // Un valor alto pero estándar
          willChange: 'transform'
        }}
      >
        <img
          /* IMPORTANTE: Ya no usamos la variable 'cursorGold'.
             Al estar en public/cursor-gold.png, la ruta es simplemente "/cursor-gold.png"
          */
          src="/cursor-gold.png"
          alt="custom cursor"
          className="w-10 h-auto select-none"
          draggable={false}
          style={{
            imageRendering: 'pixelated' // Para que el estilo Neobrutalista/Gold se vea nítido
          }}
        />
      </motion.div>
    </>
  );
};

export default CustomCursor;