import { useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const rafId = useRef(null);

  const cursorX = useSpring(-100, { stiffness: 500, damping: 35, mass: 0.4 });
  const cursorY = useSpring(-100, { stiffness: 500, damping: 35, mass: 0.4 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch || window.innerWidth < 768) return;

    setIsVisible(true);

    const moveCursor = (e) => {
      if (rafId.current) return;
      rafId.current = requestAnimationFrame(() => {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
        rafId.current = null;
      });
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      <style>
        {`
          @media (min-width: 769px) {
            * { cursor: none !important; }
            /* Esto asegura que los botones tampoco muestren el cursor nativo */
            button, a, select, input { cursor: none !important; }
          }
        `}
      </style>

      <motion.div
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
          zIndex: 9999999,
          width: '40px',   // Ajusta al tamaño de tu imagen
          height: '40px',
          marginLeft: '-20px', // Centra el cursor exactamente en la punta del mouse
          marginTop: '-20px',
          backgroundImage: "url('/cursor-gold.png')", // Ruta directa a public
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          imageRendering: 'pixelated',
          willChange: 'transform'
        }}
      />
    </>
  );
};

export default CustomCursor;