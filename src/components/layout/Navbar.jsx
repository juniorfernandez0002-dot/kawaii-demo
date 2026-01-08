import React, { useState, useRef, useEffect } from 'react';
import { ShoppingCart, Volume2, VolumeX, SkipForward, SkipBack, Menu, X, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import YouTube from 'react-youtube';
import useCartStore from '../../store/useCartStore'; // Importación vital para la sincronización

const Navbar = ({ onOpenCart, isDucking, onNavigate, currentPage }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const playerRef = useRef(null);

  // LOGICA GLOBAL DEL CARRITO
  // Obtenemos el estado del carrito desde el store central
  const { cart } = useCartStore();
  
  // Calculamos el total de items sumando las cantidades de cada producto
  const totalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const playlist = ["EUPBImVoRgI", "M9XbJxKSTlk", "nwWm3om-gSw"];

  const handleNavigation = (page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (!playerRef.current) return;
    try {
      if (isDucking) {
        playerRef.current.mute();
      } else {
        playerRef.current.unMute();
        playerRef.current.setVolume(35);
        if (isPlaying) playerRef.current.playVideo();
        else playerRef.current.pauseVideo();
      }
    } catch (error) { console.warn("YouTube no listo"); }
  }, [isDucking, isPlaying]);

  const onReady = (event) => {
    playerRef.current = event.target;
    playerRef.current.setVolume(35);
  };

  return (
    <nav className="w-full bg-[#FF5F00] border-b-4 border-black sticky top-0 z-[100] shadow-[0_4px_0_0_#000]">
      {/* BARRA DE ANUNCIO SUPERIOR */}
      <div className="bg-black text-white py-1.5 overflow-hidden border-b border-white/20">
        <motion.div 
          className="flex whitespace-nowrap" 
          animate={{ x: ["0%", "-50%"] }} 
          transition={{ ease: "linear", duration: 20, repeat: Infinity }}
        >
          {[...Array(8)].map((_, i) => (
            <span key={i} className="flex items-center gap-4 mx-4 text-[10px] md:text-xs font-black uppercase italic tracking-widest">
              <Star size={10} className="fill-yellow-400 text-yellow-400" />
              🌈 MODO ERP ACTIVO 🌈 🔥 ENVÍOS GLOBALES 🔥 ✨ KAWAII SYSTEM ✨
            </span>
          ))}
        </motion.div>
      </div>

      {/* REPRODUCTOR OCULTO */}
      <div className="hidden">
        <YouTube 
          videoId={playlist[currentTrack]} 
          opts={{ playerVars: { autoplay: 1, controls: 0 }}} 
          onReady={onReady} 
          onStateChange={(e) => e.data === 0 && setCurrentTrack(p => (p + 1) % playlist.length)} 
        />
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between px-3 md:px-6 py-2 md:py-3">
        {/* LADO IZQUIERDO: LOGO Y NAV */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => handleNavigation('inicio')} 
            className="bg-white border-[3px] border-black px-4 py-1 rotate-[-2deg] shadow-[4px_4px_0_0_#000] hover:rotate-0 transition-transform"
          >
            <h1 className="text-black font-[1000] text-xl md:text-2xl italic leading-none">KAWAII.SHOP</h1>
          </button>
          
          <div className="hidden lg:flex items-center gap-2">
            <button 
              onClick={() => handleNavigation('inicio')} 
              className={`border-2 border-black px-4 py-1 font-black text-xs transition-all shadow-[2px_2px_0_0_#000] active:translate-y-0.5 ${currentPage === 'inicio' ? 'bg-black text-white' : 'bg-white text-black hover:-translate-y-1'}`}
            >
              INICIO
            </button>
            <button 
              onClick={() => handleNavigation('tienda')} 
              className={`border-2 border-black px-4 py-1 font-black text-xs transition-all shadow-[2px_2px_0_0_#000] active:translate-y-0.5 ${currentPage === 'tienda' ? 'bg-black text-white' : 'bg-white text-black hover:-translate-y-1'}`}
            >
              TIENDA
            </button>
            <button 
              onClick={() => handleNavigation('mejor')} 
              className={`border-2 border-black px-4 py-1 font-black text-xs transition-all shadow-[2px_2px_0_0_#000] active:translate-y-0.5 ${currentPage === 'popular' ? 'bg-black text-white shadow-none translate-y-0.5' : 'bg-yellow-400 text-black hover:-translate-y-1'}`}
            >
              LO MEJOR
            </button>
          </div>
        </div>

        {/* LADO DERECHO: CONTROLES MÚSICA Y CARRITO */}
        <div className="flex items-center gap-2 md:gap-6">
          {/* REPRODUCTOR */}
          <div className="flex items-center bg-black/10 rounded-lg p-1 gap-1">
            <button onClick={() => setCurrentTrack(p => (p - 1 + playlist.length) % playlist.length)} className="p-1 hover:scale-110">
                <SkipBack size={14}/>
            </button>
            <button 
                onClick={() => setIsPlaying(!isPlaying)} 
                className={`flex items-center gap-2 px-3 py-1 border-2 border-black font-black text-[10px] shadow-[2px_2px_0_0_#000] ${isPlaying ? 'bg-yellow-400' : 'bg-red-500 text-white'}`}
            >
              {isPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span className="hidden sm:inline">{isPlaying ? 'ON' : 'OFF'}</span>
            </button>
            <button onClick={() => setCurrentTrack(p => (p + 1) % playlist.length)} className="p-1 hover:scale-110">
                <SkipForward size={14}/>
            </button>
          </div>

          {/* BOTÓN CARRITO CON CONTADOR GLOBAL */}
          <button 
            onClick={onOpenCart} 
            className="relative bg-black p-2 border-2 border-white shadow-[3px_3px_0_0_#000] active:translate-y-1 active:shadow-none transition-all group"
          >
            <ShoppingCart size={18} className="text-white" />
            
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.div 
                  initial={{ scale: 0, opacity: 0, y: 10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0, opacity: 0 }}
                  key={totalItems} // Esto hace que la burbuja salte cada vez que cambia el número
                  className="absolute -top-3 -right-3 bg-yellow-400 text-black border-2 border-black text-[10px] font-black w-6 h-6 flex items-center justify-center shadow-[2px_2px_0_0_#000]"
                >
                  {totalItems}
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          {/* MENÚ MÓVIL BURGER */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 bg-white border-2 border-black shadow-[2px_2px_0_0_#000]">
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* CORTINA MENÚ MÓVIL */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }} 
            animate={{ x: 0 }} 
            exit={{ x: '100%' }} 
            className="fixed inset-0 bg-[#FF5F00] z-[90] lg:hidden flex flex-col p-8 gap-6 border-l-4 border-black mt-[110px]"
          >
            <button onClick={() => handleNavigation('inicio')} className="text-black font-[1000] text-4xl text-left uppercase italic border-b-4 border-black pb-2">INICIO</button>
            <button onClick={() => handleNavigation('tienda')} className="text-black font-[1000] text-4xl text-left uppercase italic border-b-4 border-black pb-2">TIENDA</button>
            <button onClick={() => handleNavigation('mejor')} className="text-black font-[1000] text-4xl text-left uppercase italic border-b-4 border-black pb-2">LO MEJOR</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;