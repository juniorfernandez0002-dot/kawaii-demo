import { useEffect, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';
import cursorGold from '../../assets/images/cursor-gold.png';

const CustomCursor = () => {
  const isEnabled = useRef(false);
  const rafId = useRef(null);

  // Springs optimizados (más suaves, menos CPU)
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
    // Detectar móvil correctamente (sin renders)
    const isMobile =
      window.matchMedia('(pointer: coarse)').matches ||
      window.innerWidth < 768;

    if (isMobile) return;

    isEnabled.current = true;

    const moveCursor = (e) => {
      if (rafId.current) return;

      rafId.current = requestAnimationFrame(() => {
        cursorX.set(e.clientX - 16);
        cursorY.set(e.clientY - 16);
        rafId.current = null;
      });
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [cursorX, cursorY]);

  if (!isEnabled.current) return null;

  return (
    <>
      {/* Ocultar cursor nativo SOLO en PC */}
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
          zIndex: 2147483647,
          transform: 'translate3d(0,0,0)',
          willChange: 'transform'
        }}
      >
        <img
          src={cursorGold}
          alt="custom cursor"
          className="w-10 h-auto select-none"
          draggable={false}
          style={{
            imageRendering: 'auto'
          }}
        />
      </motion.div>
    </>
  );
};

export default CustomCursor;
