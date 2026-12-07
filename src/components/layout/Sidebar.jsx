import React, { useEffect, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Flame, Crown } from 'lucide-react';
import nyanBadge from '../../assets/images/nyancat-badge.webp';

const Sidebar = ({ isCartOpen, onSelectVip, onOpenBest, onSelectKpop, forceShow = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolledPastHero(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (isCartOpen || (!forceShow && !isScrolledPastHero)) return null;

  const runAction = (action) => {
    action?.();
    setIsExpanded(false);
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[120] pointer-events-none flex flex-col items-end gap-2">
      <AnimatePresence>
        {isExpanded && (
          <Motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="pointer-events-auto bg-black border-4 border-[#FF5F00] p-3.5 shadow-[8px_8px_0_0_#000] flex flex-col gap-2.5 w-48"
          >
            <div className="flex items-center gap-2.5 pb-2 border-b border-white/15">
              <img
                src={nyanBadge}
                alt="Nyan Mascot"
                className="w-11 h-11 bg-white border-2 border-white p-0.5 object-contain shrink-0"
              />
              <div>
                <p className="text-[10px] font-black uppercase text-yellow-400 leading-none">
                  ACCESO RÁPIDO
                </p>
                <p className="text-white font-[1000] text-xs italic uppercase mt-0.5">
                  DROPS &amp; CLUB
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => runAction(onSelectVip)}
              className="w-full bg-yellow-400 text-black border-2 border-black py-2 px-3 font-[1000] text-xs uppercase italic shadow-[3px_3px_0_0_#FF5F00] hover:bg-white transition-colors flex items-center justify-between"
            >
              <span>VIP DROPS</span>
              <Crown size={14} />
            </button>

            <button
              type="button"
              onClick={() => runAction(onSelectKpop)}
              className="w-full bg-[#00E5FF] text-black border-2 border-black py-2 px-3 font-[1000] text-xs uppercase italic shadow-[3px_3px_0_0_#FF5F00] hover:bg-white transition-colors flex items-center justify-between"
            >
              <span>K-POP ZONE</span>
              <Sparkles size={14} />
            </button>

            <button
              type="button"
              onClick={() => runAction(onOpenBest)}
              className="w-full bg-[#FF5F00] text-white border-2 border-black py-2 px-3 font-[1000] text-xs uppercase italic shadow-[3px_3px_0_0_#fff] hover:bg-yellow-400 hover:text-black transition-colors flex items-center justify-between"
            >
              <span>LO MEJOR ★</span>
              <Flame size={14} />
            </button>
          </Motion.div>
        )}
      </AnimatePresence>

      {/* PÍLDORA LAUNCHER COMPACTA */}
      <button
        type="button"
        onClick={() => setIsExpanded((v) => !v)}
        aria-label={isExpanded ? 'Cerrar accesos rápidos' : 'Abrir accesos rápidos kawaii'}
        className="pointer-events-auto flex items-center gap-2 bg-black text-white px-3 py-2 border-3 border-[#FF5F00] shadow-[4px_4px_0_0_#000] hover:bg-[#FF5F00] hover:border-black transition-colors"
      >
        <img
          src={nyanBadge}
          alt=""
          className="w-6 h-6 object-contain bg-white rounded-sm p-0.5"
        />
        <span className="font-[1000] text-[11px] uppercase italic tracking-wide">
          {isExpanded ? 'Cerrar' : 'VIP / Drops'}
        </span>
        {isExpanded ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
      </button>
    </div>
  );
};

export default Sidebar;
