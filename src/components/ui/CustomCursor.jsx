import { useEffect, useRef, useState } from 'react';

const canUseCustomCursor = () => {
  if (typeof window === 'undefined') return false;
  const isFine = window.matchMedia('(pointer: fine)').matches;
  return isFine && window.innerWidth >= 769;
};

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(canUseCustomCursor);
  const [isPointerVisible, setIsPointerVisible] = useState(false);
  const [imageError, setImageError] = useState(false);
  const cursorRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const syncVisibility = () => {
      const enabled = mediaQuery.matches && window.innerWidth >= 769;
      setIsVisible(enabled);
      if (!enabled) setIsPointerVisible(false);
    };

    mediaQuery.addEventListener('change', syncVisibility);
    window.addEventListener('resize', syncVisibility, { passive: true });

    const moveCursor = (e) => {
      if (!canUseCustomCursor()) return;
      setIsPointerVisible(true);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const hideOnLeave = () => setIsPointerVisible(false);

    window.addEventListener('mousemove', moveCursor, { passive: true });
    document.addEventListener('mouseleave', hideOnLeave);

    return () => {
      mediaQuery.removeEventListener('change', syncVisibility);
      window.removeEventListener('resize', syncVisibility);
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', hideOnLeave);
    };
  }, []);

  if (!isVisible || imageError) {
    return null;
  }

  return (
    <>
      <style>
        {`
          @media (pointer: fine) and (min-width: 769px) {
            *,
            button,
            a,
            select,
            input,
            [role="button"],
            .cursor-pointer {
              cursor: none !important;
            }
          }
        `}
      </style>

      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 pointer-events-none transition-opacity duration-150 ${
          isPointerVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          zIndex: 9999999,
          width: '32px',
          height: '32px',
          marginLeft: '-16px',
          marginTop: '-16px',
          backgroundImage: "url('/cursor-gold.webp')",
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          imageRendering: 'pixelated',
          willChange: 'transform',
          backfaceVisibility: 'hidden',
        }}
      >
        <img
          src="/cursor-gold.webp"
          className="hidden"
          alt=""
          onError={() => setImageError(true)}
        />
      </div>
    </>
  );
};

export default CustomCursor;
