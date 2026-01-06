import React, { useState, useRef, useEffect } from 'react';
import { ShoppingCart, Volume2, VolumeX, SkipForward, SkipBack, Menu, X, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import YouTube from 'react-youtube';

const Navbar = ({ onOpenCart, isDucking }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const playerRef = useRef(null);

  const playlist = ["EUPBImVoRgI", "M9XbJxKSTlk", "nwWm3om-gSw"];

  // SINCRONIZACIÓN REAL DEL REPRODUCTOR
  useEffect(() => {
    if (!playerRef.current) return;

    try {
      if (isDucking) {
        playerRef.current.mute();
      } else {
        playerRef.current.unMute();
        playerRef.current.setVolume(35);
        
        // Sincronizar estado visual con el reproductor real
        if (isPlaying) {
          playerRef.current.playVideo();
        } else {
          playerRef.current.pauseVideo();
        }
      }
    } catch (error) {
      console.warn("YouTube Player not ready yet");
    }
  }, [isDucking, isPlaying]);

  const onReady = (event) => {
    playerRef.current = event.target;
    playerRef.current.setVolume(35);
    
    // Política de Navegador: Esperar interacción para el primer Play
    const enableAudio = () => {
      if (playerRef.current) {
        playerRef.current.playVideo();
        setIsPlaying(true);
      }
      ["click", "touchstart"].forEach(ev => window.removeEventListener(ev, enableAudio));
    };
    ["click", "touchstart"].forEach(ev => window.addEventListener(ev, enableAudio));
  };

  const togglePlay = () => {
    if (!playerRef.current) return;
    setIsPlaying(!isPlaying);
  };

  return (
    <nav className="w-full bg-[#FF5F00] border-b-[3px] md:border-b-4 border-black sticky top-0 z-[100] shadow-[0_4px_0_0_#000]">
      
      {/* 1. TICKER ANIMADO */}
      <div className="bg-black text-white py-1.5 overflow-hidden border-b border-white/20">
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 20, repeat: Infinity }}
        >
          {[...Array(8)].map((_, i) => (
            <span key={i} className="flex items-center gap-4 mx-4 text-[10px] md:text-xs font-black uppercase italic tracking-widest">
              <Star size={10} className="fill-yellow-400 text-yellow-400" />
              🌈 NYAN MODE ACTIVE 🌈 🔥 50% OFF 🔥 ✨ WELCOME TO KAWAII ✨
            </span>
          ))}
        </motion.div>
      </div>

      {/* REPRODUCTOR OCULTO (Corregido ID y State) */}
      <div className="absolute w-0 h-0 opacity-0 pointer-events-none overflow-hidden">
        <YouTube
          videoId={playlist[currentTrack]}
          opts={{ 
            playerVars: { 
              autoplay: 1, 
              controls: 0, 
              modestbranding: 1,
              origin: window.location.origin 
            } 
          }}
          onReady={onReady}
          onStateChange={(e) => {
            // Si el video termina (0), pasar al siguiente
            if (e.data === 0) setCurrentTrack(p => (p + 1) % playlist.length);
          }}
          onError={() => setCurrentTrack(p => (p + 1) % playlist.length)}
        />
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between px-3 md:px-6 py-2 md:py-3">
        
        {/* IZQUIERDA: LOGO */}
        <div className="flex items-center gap-2 md:gap-4">
          <div className="bg-white border-[2px] md:border-[3px] border-black px-2 md:px-4 py-1 rotate-[-2deg] shadow-[3px_3px_0_0_#000] md:shadow-[4px_4px_0_0_#000]">
            <h1 className="text-black font-[1000] text-base md:text-2xl italic leading-none">KAWAII.SHOP</h1>
          </div>
          
          <div className="hidden lg:flex items-center gap-2">
            {['HOME', 'SHOP', 'BEST'].map((item) => (
              <button key={item} className="bg-white border-2 border-black px-4 py-1 font-black text-xs hover:-translate-y-1 transition-transform shadow-[2px_2px_0_0_#000]">
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* DERECHA: CONTROLES */}
        <div className="flex items-center gap-2 md:gap-6">
          
          <div className="flex items-center bg-black/10 rounded-full md:rounded-lg p-1 gap-1">
            <button 
              onClick={() => setCurrentTrack(p => (p - 1 + playlist.length) % playlist.length)} 
              className="p-1 hover:scale-110 active:scale-90 transition-transform"
            >
              <SkipBack size={14} className="md:w-4 md:h-4 text-black" />
            </button>

            <button 
              onClick={togglePlay}
              className={`flex items-center gap-2 px-2 md:px-4 py-1 border-[2px] border-black font-black text-[9px] md:text-[10px] shadow-[2px_2px_0_0_#000] transition-all active:translate-y-[2px] active:shadow-none ${
                isPlaying ? 'bg-yellow-400' : 'bg-red-500 text-white'
              }`}
            >
              {isPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span className="hidden sm:inline">{isPlaying ? 'ON' : 'OFF'}</span>
            </button>

            <button 
              onClick={() => setCurrentTrack(p => (p + 1) % playlist.length)} 
              className="p-1 hover:scale-110 active:scale-90 transition-transform"
            >
              <SkipForward size={14} className="md:w-4 md:h-4 text-black" />
            </button>
          </div>

          {/* ICONOS ACCIÓN */}
          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={onOpenCart} 
              className="relative bg-black p-2 md:p-3 border-2 border-white shadow-[3px_3px_0_0_#000] active:translate-y-1 transition-all"
            >
              <ShoppingCart size={18} className="text-white md:w-5 md:h-5" />
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-[9px] font-black px-1.5 border-2 border-black rounded-sm">
                9
              </span>
            </button>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="lg:hidden p-2 bg-white border-2 border-black shadow-[2px_2px_0_0_#000] active:scale-90 transition-all"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* MENÚ MÓVIL */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[90px] bg-[#FF5F00] z-[90] lg:hidden flex flex-col p-8 gap-4 border-t-4 border-black"
          >
            {['HOME', 'SHOP', 'BEST SELLERS', 'SALE'].map((item, i) => (
              <motion.button 
                key={item}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-black font-[1000] text-3xl text-left uppercase italic border-b-2 border-black/10 pb-2"
              >
                {item}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;