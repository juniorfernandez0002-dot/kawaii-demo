import { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [imageError, setImageError] = useState(false);
  const cursorRef = useRef(null);

  useEffect(() => {
    // 1. Detectar si es móvil o táctil para no activar el cursor
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch || window.innerWidth < 768) return;

    setIsVisible(true);

    const moveCursor = (e) => {
      if (cursorRef.current) {
        // Usamos translate3d para forzar la aceleración por hardware (GPU)
        // Mantenemos el z-index extremo para estar por encima de Navbar y CartDrawer
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  // Si no es visible o hay error de imagen, restauramos cursor normal
  if (!isVisible || imageError) {
    return <style>{`* { cursor: auto !important; }`}</style>;
  }

  return (
    <>
      <style>
        {`
          @media (min-width: 769px) {
            * { cursor: none !important; }
            /* Aseguramos que los elementos interactivos tampoco muestren el cursor nativo */
            button, a, select, input, [role="button"], .cursor-pointer { 
              cursor: none !important; 
            }
          }
        `}
      </style>

      <div
        ref={cursorRef}
        /* CAMBIO: zIndex elevado al máximo absoluto para estar por encima de todo el sistema */
        className="fixed top-0 left-0 pointer-events-none transition-opacity duration-300"
        style={{
          zIndex: 9999999, 
          width: '32px',
          height: '32px',
          marginLeft: '-16px', // Centramos la imagen en la punta del mouse
          marginTop: '-16px',
          backgroundImage: "url('/cursor-gold.png')",
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          imageRendering: 'pixelated', // Mantiene el estilo retro/limpio
          willChange: 'transform', 
          backfaceVisibility: 'hidden',
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Detector de error de imagen */}
        <img 
          src="/cursor-gold.png" 
          className="hidden" 
          alt="cursor-check"
          onError={() => setImageError(true)} 
        />
      </div>
    </>
  );
};

export default CustomCursor;