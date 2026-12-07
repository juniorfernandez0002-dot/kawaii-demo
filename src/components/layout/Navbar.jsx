import React, { useState, useRef, useEffect } from 'react';
import {
  ShoppingCart,
  SkipForward,
  SkipBack,
  Menu,
  X,
} from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import YouTube from 'react-youtube';
import useCartStore from '../../store/useCartStore';

const PLAYLIST = ['EUPBImVoRgI', 'M9XbJxKSTlk', 'nwWm3om-gSw'];
const WAVE_BAR_HEIGHTS = [4, 7, 5, 9, 12, 6, 10, 7, 13, 6, 8, 5];

const Navbar = ({ onOpenCart, isDucking, onNavigate, currentPage }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playerMounted, setPlayerMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const playerRef = useRef(null);

  const cart = useCartStore((state) => state.cart);
  const totalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const handleNavigation = (page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  const toggleAudio = () => {
    if (!playerMounted) {
      setPlayerMounted(true);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleTrackStep = (direction) => {
    if (!playerMounted) {
      setPlayerMounted(true);
      setIsPlaying(true);
    }
    setCurrentTrack((p) => (p + direction + PLAYLIST.length) % PLAYLIST.length);
  };

  useEffect(() => {
    if (!playerRef.current) return;
    try {
      if (isDucking) {
        playerRef.current.mute();
      } else {
        playerRef.current.unMute();
        playerRef.current.setVolume(32);
        if (isPlaying) playerRef.current.playVideo();
        else playerRef.current.pauseVideo();
      }
    } catch {
      // Player aún inicializando
    }
  }, [isDucking, isPlaying]);

  const onReady = (event) => {
    playerRef.current = event.target;
    playerRef.current.setVolume(32);
    if (isPlaying && !isDucking) {
      playerRef.current.playVideo();
    }
  };

  return (
    <nav className="w-full sticky top-0 z-[100] bg-[#EEF1FC]/92 backdrop-blur-md border-b-[1.5px] border-[#B8C4F0] shadow-[0_4px_16px_rgba(30,34,53,0.06)]">
      {/* REPRODUCTOR BGM (Lazy: solo monta iframe cuando usuario interactúa) */}
      {playerMounted && (
        <div className="hidden" aria-hidden="true">
          <YouTube
            videoId={PLAYLIST[currentTrack]}
            opts={{ playerVars: { autoplay: 1, controls: 0 } }}
            onReady={onReady}
            onStateChange={(e) =>
              e.data === 0 && setCurrentTrack((p) => (p + 1) % PLAYLIST.length)
            }
          />
        </div>
      )}

      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 py-2.5 gap-3">
        {/* IZQUIERDA: LOGOTIPO GEOMÉTRICO LIMPIO */}
        <button
          type="button"
          onClick={() => handleNavigation('inicio')}
          className="bg-transparent border-0 p-0 shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
        >
          <span className="font-kawaii-bubbly text-[22px] sm:text-[26px] leading-none tracking-tight block select-none">
            <span className="text-[#1E2235]">KAWAII</span>
            <span className="text-[#FF5A26]">.SHOP</span>
          </span>
        </button>

        {/* CENTRO: NAVEGACIÓN LIMPIA + PÍLDORA LO MEJOR */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-7">
          <button
            type="button"
            onClick={() => handleNavigation('inicio')}
            className={`text-[13px] tracking-wide uppercase transition-colors cursor-pointer px-1 py-1 ${
              currentPage === 'inicio'
                ? 'font-extrabold text-[#1E2235] underline underline-offset-4 decoration-2 decoration-[#FF5A26]'
                : 'font-bold text-[#2A3045] hover:text-[#FF5A26]'
            }`}
          >
            INICIO
          </button>

          <button
            type="button"
            onClick={() => handleNavigation('tienda')}
            className={`text-[13px] tracking-wide uppercase transition-colors cursor-pointer px-1 py-1 ${
              currentPage === 'tienda'
                ? 'font-extrabold text-[#1E2235] underline underline-offset-4 decoration-2 decoration-[#FF5A26]'
                : 'font-bold text-[#2A3045] hover:text-[#FF5A26]'
            }`}
          >
            TIENDA
          </button>

          <button
            type="button"
            onClick={() => handleNavigation('mejor')}
            className={`rounded-full bg-[#FF5A26] hover:bg-[#EA4D1C] text-white px-5 py-1.5 text-[12px] font-extrabold uppercase tracking-wide transition-all cursor-pointer shadow-sm ${
              currentPage === 'popular' ? 'ring-2 ring-[#1E2235]/20' : ''
            }`}
          >
            LO MEJOR
          </button>

          <button
            type="button"
            onClick={() => handleNavigation('nosotros')}
            className={`text-[13px] tracking-wide uppercase transition-colors cursor-pointer px-1 py-1 ${
              currentPage === 'nosotros'
                ? 'font-extrabold text-[#1E2235] underline underline-offset-4 decoration-2 decoration-[#FF5A26]'
                : 'font-bold text-[#2A3045] hover:text-[#FF5A26]'
            }`}
          >
            NOSOTROS
          </button>

          <button
            type="button"
            onClick={() => handleNavigation('contacto')}
            className={`text-[13px] tracking-wide uppercase transition-colors cursor-pointer px-1 py-1 ${
              currentPage === 'contacto'
                ? 'font-extrabold text-[#1E2235] underline underline-offset-4 decoration-2 decoration-[#FF5A26]'
                : 'font-bold text-[#2A3045] hover:text-[#FF5A26]'
            }`}
          >
            CONTACTO
          </button>
        </div>

        {/* DERECHA: CÁPSULA BGM AZUL OSCURO + BOTÓN CARRITO SOLO ÍCONO + MENÚ MÓVIL */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Cápsula compacta BGM con punto coral, onda minimalista y controles */}
          <div
            className="flex items-center rounded-full bg-[#1E2235] px-3 py-1.5 gap-2 shadow-sm"
            title="Radio BGM K-Pop / J-Pop"
          >
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={isPlaying ? 'Pausar música BGM' : 'Reproducir música BGM'}
              className="flex items-center gap-2 cursor-pointer focus:outline-none"
            >
              <span className="text-[11px] font-extrabold tracking-wider uppercase text-white">
                BGM
              </span>

              <span
                className={`w-2 h-2 rounded-full bg-[#FF5A26] ${
                  isPlaying ? 'animate-pulse shadow-[0_0_8px_#FF5A26]' : 'opacity-80'
                }`}
              />

              {/* Onda minimalista de audio */}
              <span
                aria-hidden="true"
                className="hidden sm:flex items-center gap-[2px] h-3.5"
              >
                {WAVE_BAR_HEIGHTS.map((h, idx) => (
                  <Motion.span
                    key={idx}
                    animate={
                      isPlaying
                        ? { height: [h * 0.55, Math.min(14, h * 1.15), h * 0.55] }
                        : { height: h }
                    }
                    transition={
                      isPlaying
                        ? {
                            duration: 0.75 + (idx % 4) * 0.14,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: idx * 0.05,
                          }
                        : { duration: 0.2 }
                    }
                    className={`w-[2px] rounded-full ${
                      idx === 8
                        ? 'bg-white'
                        : idx >= 7
                          ? 'bg-white/70'
                          : 'bg-[#FF5A26]/85'
                    }`}
                    style={{ height: h }}
                  />
                ))}
              </span>
            </button>

            <div className="flex items-center gap-1 pl-0.5 border-l border-white/15">
              <button
                type="button"
                onClick={() => handleTrackStep(-1)}
                aria-label="Pista anterior"
                className="p-0.5 text-[#FF7A52] hover:text-white transition-colors cursor-pointer"
              >
                <SkipBack size={12} fill="currentColor" />
              </button>
              <button
                type="button"
                onClick={() => handleTrackStep(1)}
                aria-label="Siguiente pista"
                className="p-0.5 text-[#FF7A52] hover:text-white transition-colors cursor-pointer"
              >
                <SkipForward size={12} fill="currentColor" />
              </button>
            </div>
          </div>

          {/* Botón del carrito coral (#FF5A26) estrictamente con ícono blanco y burbuja amarilla (#FFD600) */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir bolsa (${totalItems} productos)`}
            className="relative rounded-xl bg-[#FF5A26] hover:bg-[#EA4D1C] p-2.5 text-white shadow-sm active:scale-95 transition-all cursor-pointer flex items-center justify-center"
          >
            <ShoppingCart size={18} strokeWidth={2.4} />

            <AnimatePresence>
              {totalItems > 0 && (
                <Motion.span
                  initial={{ scale: 0, opacity: 0, y: 4 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0, opacity: 0 }}
                  key={totalItems}
                  className="absolute -top-1.5 -right-1.5 bg-[#FFD600] text-[#1E2235] rounded-full text-[10px] font-extrabold min-w-[19px] h-[19px] px-1 flex items-center justify-center shadow-sm tabular-nums"
                >
                  {totalItems}
                </Motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Menú móvil limpio */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden rounded-xl p-2 bg-white text-[#1E2235] border border-[#B8C4F0] shadow-sm cursor-pointer"
          >
            {isMenuOpen ? <X size={18} strokeWidth={2.4} /> : <Menu size={18} strokeWidth={2.4} />}
          </button>
        </div>
      </div>

      {/* CORTINA MENÚ MÓVIL EDITORIAL LIMPIA */}
      <AnimatePresence>
        {isMenuOpen && (
          <Motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed inset-x-0 bottom-0 top-[58px] bg-[#EEF1FC] z-[95] lg:hidden flex flex-col p-6 gap-4 border-t-[1.5px] border-[#B8C4F0]"
          >
            <button
              type="button"
              onClick={() => handleNavigation('inicio')}
              className="bg-white rounded-2xl border border-[#B8C4F0] px-5 py-4 text-[#1E2235] font-extrabold text-xl text-left uppercase shadow-sm"
            >
              INICIO
            </button>
            <button
              type="button"
              onClick={() => handleNavigation('tienda')}
              className="bg-white rounded-2xl border border-[#B8C4F0] px-5 py-4 text-[#1E2235] font-extrabold text-xl text-left uppercase shadow-sm"
            >
              TIENDA
            </button>
            <button
              type="button"
              onClick={() => handleNavigation('mejor')}
              className="bg-[#FF5A26] rounded-2xl px-5 py-4 text-white font-extrabold text-xl text-left uppercase shadow-sm"
            >
              LO MEJOR ★
            </button>
            <button
              type="button"
              onClick={() => handleNavigation('nosotros')}
              className="bg-white rounded-2xl border border-[#B8C4F0] px-5 py-4 text-[#1E2235] font-extrabold text-xl text-left uppercase shadow-sm"
            >
              NOSOTROS
            </button>
            <button
              type="button"
              onClick={() => handleNavigation('contacto')}
              className="bg-white rounded-2xl border border-[#B8C4F0] px-5 py-4 text-[#1E2235] font-extrabold text-xl text-left uppercase shadow-sm"
            >
              CONTACTO
            </button>
          </Motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
