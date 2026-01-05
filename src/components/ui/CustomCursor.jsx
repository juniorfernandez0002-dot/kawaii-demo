import { useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [imageError, setImageError] = useState(false);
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

  // Si hubo error de imagen o es móvil, restauramos cursor normal
  if (!isVisible || imageError) {
    return (
      <style>{`* { cursor: auto !important; }`}</style>
    );
  }

  return (
    <>
      <style>
        {`
          @media (min-width: 769px) {
            * { cursor: none !important; }
            button, a, select, input, [role="button"] { 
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
          zIndex: 9999999,
          width: '32px',
          height: '32px',
          marginLeft: '-16px',
          marginTop: '-16px',
          backgroundImage: "url('/cursor-gold.png')",
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          imageRendering: 'pixelated',
          willChange: 'transform'
        }}
      >
        {/* Invisible img para detectar si la ruta realmente existe */}
        <img 
          src="/cursor-gold.png" 
          className="hidden" 
          onError={() => {
            console.error("Cursor image not found in /public/cursor-gold.png");
            setImageError(true);
          }} 
        />
      </motion.div>
    </>
  );
};

export default CustomCursor;