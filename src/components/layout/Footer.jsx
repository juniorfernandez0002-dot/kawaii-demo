import React from 'react';
import { motion } from 'framer-motion';
import footerPets from '../../assets/images/footerkawaii.png';

const Footer = () => {
  return (
    <footer className="relative mt-20 bg-[#FF5F00] border-t-8 border-black pt-10 pb-4 px-6 overflow-visible">
      
      {/* 1. SEPARADOR DECORATIVO DE PUNTOS (Rellena el borde superior interno) */}
      <div className="absolute top-2 left-0 w-full flex justify-around opacity-20 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="w-1 h-1 bg-black rounded-full" />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* FILA SUPERIOR: Logo, Mood y Redes */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b-[3px] border-black pb-6">
          
          {/* Logo con Sticker "Fresh" */}
          <div className="relative group">
            <div className="absolute -top-4 -left-4 bg-yellow-300 border-2 border-black px-1.5 py-0.5 -rotate-12 text-[7px] font-black uppercase shadow-[2px_2px_0_0_#000] z-10 group-hover:scale-110 transition-transform">
              Fresh!
            </div>
            <div className="inline-block bg-black text-white p-2 border-[3px] border-white -rotate-1 shadow-[4px_4px_0_0_#000]">
              <h2 className="font-black text-xl italic tracking-tighter">KAWAII.SHOP</h2>
            </div>
          </div>

          {/* CENTRO: "Current Mood" (Relleno de personalidad) */}
          <div className="hidden md:flex items-center gap-4 bg-black/5 px-4 py-2 border-2 border-dashed border-black/20">
            <div className="text-right">
              <p className="text-[7px] font-black uppercase opacity-50 leading-none">Current Mood</p>
              <p className="text-[10px] font-[1000] uppercase italic">Hungry for Ramen</p>
            </div>
            <span className="text-2xl">🍜</span>
          </div>

          {/* Redes Sociales con efecto Hover mejorado */}
          <div className="flex gap-2" style={{ marginRight: '70px' }}> 
            {['IG', 'TK', 'FB'].map((social) => (
              <motion.div 
                key={social}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 bg-white text-black flex items-center justify-center border-2 border-black font-black text-[10px] cursor-pointer shadow-[3px_3px_0_0_#000] hover:bg-black hover:text-white transition-colors"
              >
                {social}
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECCIÓN INFERIOR: La zona de la imagen y los datos */}
        <div className="flex flex-row justify-between items-end mt-6 gap-4">
          
          <div className="flex flex-col gap-5 flex-1">
            {/* GRID DE DATOS CON ICONOS MINI */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3">
              <div className="space-y-1">
                <p className="text-[8px] font-black uppercase tracking-widest text-white bg-black inline-block px-1">Location</p>
                <p className="text-black font-black text-[11px] leading-none">AKIHABARA, TOKYO</p>
              </div>
              <div className="space-y-1">
                <p className="text-[8px] font-black uppercase tracking-widest text-white bg-black inline-block px-1">Support</p>
                <p className="text-black font-black text-[11px] leading-none">HELP@KAWAII.SHOP</p>
              </div>
              <div className="space-y-1">
                <p className="text-[8px] font-black uppercase tracking-widest text-white bg-black inline-block px-1">Payments</p>
                {/* Micro-iconos de pago para rellenar */}
                <div className="flex gap-1 pt-1 opacity-70">
                  <div className="w-4 h-2.5 bg-black/20 rounded-sm" />
                  <div className="w-4 h-2.5 bg-black/20 rounded-sm" />
                  <div className="w-4 h-2.5 bg-black/20 rounded-sm" />
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[8px] font-black uppercase tracking-widest text-white bg-black inline-block px-1">Status</p>
                <p className="text-black font-black text-[11px] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> ONLINE
                </p>
              </div>
            </div>

            {/* BARRA FINAL MEJORADA */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t-2 border-black/10 pt-4">
              <div className="flex items-center gap-2">
                <span className="text-lg">✌️</span>
                <p className="text-black font-[1000] italic text-xs uppercase tracking-tight">
                  Peace, Love & Ramen
                </p>
              </div>
              
              <div className="flex gap-3 text-[9px] font-black uppercase bg-white/30 px-3 py-1 border border-black/10 rounded-full">
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <span className="opacity-20">/</span>
                <a href="#" className="hover:text-white transition-colors">Returns</a>
                <span className="opacity-20">/</span>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
              </div>

              <p className="text-black font-black text-[9px] uppercase opacity-40 ml-auto">
                © 2026 KAWAII SHOP — V.2.0
              </p>
            </div>
          </div>

          {/* PERSONAJES CON STICKER SOLAPADO */}
          <div 
            className="w-[150px] md:w-[230px] mb-[-16px] shrink-0 relative" 
            style={{ marginRight: '5px' }}
          >
            {/* Sticker de "Free Gift" que rellena el espacio vacío sobre los personajes */}
            <motion.div 
              animate={{ rotate: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -top-8 -left-4 bg-white border-2 border-black px-2 py-1 rotate-[-15deg] shadow-[4px_4px_0_0_#000] z-20"
            >
              <p className="text-[9px] font-[1000] text-black leading-none uppercase text-center">
                Free Gift<br/><span className="text-[7px]">Inside!</span>
              </p>
            </motion.div>
            
            <motion.img 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.4 }}
              src={footerPets} 
              alt="Kawaii Friends" 
              className="w-full h-auto object-contain relative z-10 drop-shadow-[4px_4px_0_rgba(0,0,0,0.1)]"
            />
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;