import React, { useState, useRef, useEffect } from 'react';
import { ShoppingCart, Volume2, VolumeX, SkipForward, SkipBack } from 'lucide-react';
import { motion } from 'framer-motion';
import YouTube from 'react-youtube';

const Navbar = ({ onOpenCart, isDucking }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  
  const playlist = ["EUPBImVoRgI", "M9XbJxKSTlk", "nwWm3om-gSw"];
  const [currentTrack, setCurrentTrack] = useState(0);
  
  const playerRef = useRef(null);

  // --- LÓGICA DE CONTROL DE VOLUMEN (DUCKING) ---
  useEffect(() => {
    if (playerRef.current) {
      if (isDucking) {
        // Silencio total para que el "Arigato" sea el protagonista
        playerRef.current.mute();
      } else {
        // Si el usuario tenía la música encendida, la restauramos
        if (isPlaying) {
          playerRef.current.unMute();
          playerRef.current.setVolume(40);
        } else {
          playerRef.current.mute();
        }
      }
    }
  }, [isDucking, isPlaying]);

  const onReady = (event) => {
    playerRef.current = event.target;
    event.target.mute();
    event.target.playVideo();

    const enableAudio = () => {
      if (playerRef.current && !hasInteracted) {
        playerRef.current.unMute();
        playerRef.current.setVolume(40);
        playerRef.current.playVideo();
        setIsPlaying(true);
        setHasInteracted(true);
      }
      window.removeEventListener('click', enableAudio);
    };
    window.addEventListener('click', enableAudio);
  };

  const nextTrack = (e) => {
    if(e) e.stopPropagation();
    setCurrentTrack((prev) => (prev + 1) % playlist.length);
    setIsPlaying(true);
  };

  const prevTrack = (e) => {
    if(e) e.stopPropagation();
    setCurrentTrack((prev) => (prev - 1 + playlist.length) % playlist.length);
    setIsPlaying(true);
  };

  const toggleMusic = (e) => {
    e.stopPropagation();
    if (isPlaying) {
      playerRef.current?.pauseVideo();
    } else {
      playerRef.current?.playVideo();
      playerRef.current?.unMute();
      playerRef.current?.setVolume(40);
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <nav className="w-full bg-[#FF5F00] border-b-4 border-black p-0 sticky top-0 z-50 shadow-[0_5px_0_0_rgba(0,0,0,1)]">
      
      {/* REPRODUCTOR OCULTO */}
      <div className="fixed top-0 left-0 w-0 h-0 overflow-hidden pointer-events-none opacity-0 select-none z-[-1]">
        <YouTube
          videoId={playlist[currentTrack]}
          opts={{
            playerVars: {
              autoplay: 1,
              controls: 0,
              disablekb: 1,
              modestbranding: 1,
            },
          }}
          onReady={onReady}
          onStateChange={(e) => {
            if (e.data === 1 && !isDucking) setIsPlaying(true);
            if (e.data === 0) nextTrack(); 
          }}
        />
      </div>

      {/* Ticker animado superior */}
      <div className="bg-black text-white text-[10px] py-1 overflow-hidden whitespace-nowrap border-b border-white/20">
        <motion.div 
          animate={{ x: [1000, -1000] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 font-black uppercase"
        >
          <span>🌈 NYAN CAT MODE ACTIVE 🌈</span>
          <span>🔥 MEGA SALE 50% OFF - 타임세일!! 🔥</span>
          <span>✨ BIENVENIDO A LA TIENDA MÁS RUIDOSA ✨</span>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-white border-4 border-black px-2 py-1 rotate-[-2deg] shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
            <h1 className="text-black font-black text-xl italic leading-none">KAWAII.SHOP</h1>
          </div>
        </div>

        {/* Menú Central */}
        <div className="hidden md:flex gap-1">
          {['HOME', 'SHOP', 'BEST', 'SALE'].map((item) => (
            <button key={item} className="bg-white border-2 border-black px-3 py-1 font-black text-black hover:bg-black hover:text-[#FF5F00] transition-all transform hover:-translate-y-1 shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-[10px]">
              {item}
            </button>
          ))}
        </div>

        {/* Controles */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <button onClick={prevTrack} className="bg-black text-white border-2 border-black p-1 hover:bg-white hover:text-black transition-colors">
              <SkipBack size={12} />
            </button>

            <button 
              onClick={toggleMusic}
              className={`flex items-center gap-2 px-3 py-1 border-2 border-black font-black text-[10px] shadow-[3px_3px_0_0_#000] transition-all transform active:translate-x-1 active:translate-y-1 active:shadow-none ${
                isPlaying ? 'bg-yellow-400 animate-pulse' : 'bg-red-500 text-white'
              }`}
            >
              {isPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span className="hidden sm:inline">{isPlaying ? 'NYAN ON!' : 'MUTED'}</span>
            </button>

            <button onClick={nextTrack} className="bg-black text-white border-2 border-black p-1 hover:bg-white hover:text-black transition-colors">
              <SkipForward size={12} />
            </button>
          </div>

          <div onClick={onOpenCart} className="relative bg-black p-2 border-2 border-white shadow-[3px_3px_0_0_#000] cursor-pointer">
            <ShoppingCart size={18} className="text-white" />
            <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-[9px] font-black px-1.5 border-2 border-black animate-bounce">
              9+
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;