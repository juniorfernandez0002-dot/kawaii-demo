import React from 'react';
import { motion } from 'framer-motion';
import footerPets from '../../assets/images/footerkawaii.png';

const Footer = () => {
  return (
    <footer className="relative mt-20 bg-[#FF5F00] border-t-8 border-black pt-10 pb-6 px-4 md:px-6 overflow-hidden">
      
      {/* 1. RÁFAGA DE ESTRELLAS (Optimizado: Diagonal en PC, Lluvia en Móvil) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Estrellas grandes y pequeñas distribuidas para que siempre se vean */}
        <span className="absolute bottom-10 right-4 md:right-10 text-4xl md:text-5xl rotate-[20deg] drop-shadow-[4px_4px_0_#000] text-yellow-300">⭐</span>
        <span className="absolute top-10 left-4 md:left-20 text-5xl md:text-7xl rotate-[-20deg] drop-shadow-[6px_6px_0_#000] text-cyan-300">✨</span>
        <span className="absolute top-1/2 left-10 text-2xl md:text-4xl rotate-[30deg] drop-shadow-[3px_3px_0_#000] text-pink-400">⭐</span>
        
        {/* Estrellas exclusivas para PC (Evita ruido visual en móvil) */}
        <span className="hidden md:block absolute bottom-40 right-60 text-6xl rotate-[15deg] drop-shadow-[8px_8px_0_#000] text-cyan-300">⭐</span>
        <span className="hidden md:block absolute top-20 right-[60%] text-5xl rotate-[10deg] drop-shadow-[6px_6px_0_#000] text-pink-400">⭐</span>
        
        {/* Líneas de velocidad */}
        <div className="absolute bottom-20 right-10 w-12 md:w-20 h-0.5 bg-white opacity-40 rotate-[-30deg]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* FILA SUPERIOR: Logo y Redes (En móvil se apilan) */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b-[3px] border-black pb-8">
          
          <div className="relative group scale-110 md:scale-100">
            <div className="absolute -top-4 -left-4 bg-yellow-300 border-2 border-black px-1.5 py-0.5 -rotate-12 text-[8px] font-black uppercase shadow-[2px_2px_0_0_#000] z-10">
              Fresh!
            </div>
            <div className="inline-block bg-black text-white p-2 border-[3px] border-white -rotate-1 shadow-[4px_4px_0_0_#000]">
              <h2 className="font-black text-2xl md:text-xl italic tracking-tighter">KAWAII.SHOP</h2>
            </div>
          </div>

          {/* Mood (Solo PC para no saturar) */}
          <div className="hidden md:flex items-center gap-4 bg-black/5 px-4 py-2 border-2 border-dashed border-black/20">
            <div className="text-right">
              <p className="text-[7px] font-black uppercase opacity-50 leading-none">Current Mood</p>
              <p className="text-[10px] font-[1000] uppercase italic">Hungry for Ramen</p>
            </div>
            <span className="text-2xl">🍜</span>
          </div>

          {/* Redes Sociales (Centradas en móvil) */}
          <div className="flex gap-3 md:mr-[70px]"> 
            {['IG', 'TK', 'FB'].map((social) => (
              <motion.div 
                key={social}
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 md:w-8 md:h-8 bg-white text-black flex items-center justify-center border-2 border-black font-black text-xs md:text-[10px] shadow-[4px_4px_0_0_#000]"
              >
                {social}
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECCIÓN INFERIOR: Grid de datos y Mascotas */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mt-10 gap-10 md:gap-4">
          
          <div className="flex flex-col gap-8 w-full md:flex-1">
            {/* Grid de Datos: 2 columnas en móvil, 4 en PC */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-x-8">
              <div className="text-center md:text-left">
                <p className="text-[9px] font-black uppercase text-white bg-black inline-block px-2 mb-1">Location</p>
                <p className="text-black font-black text-[12px] md:text-[11px]">AKIHABARA, TOKYO</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-[9px] font-black uppercase text-white bg-black inline-block px-2 mb-1">Support</p>
                <p className="text-black font-black text-[12px] md:text-[11px]">HELP@KAWAII.SHOP</p>
              </div>
              <div className="text-center md:text-left hidden md:block">
                <p className="text-[9px] font-black uppercase text-white bg-black inline-block px-2 mb-1">Payments</p>
                <div className="flex justify-center md:justify-start gap-1 pt-1 opacity-70">
                  <div className="w-4 h-2.5 bg-black/20 rounded-sm" />
                  <div className="w-4 h-2.5 bg-black/20 rounded-sm" />
                </div>
              </div>
              <div className="text-center md:text-left">
                <p className="text-[9px] font-black uppercase text-white bg-black inline-block px-2 mb-1">Status</p>
                <p className="text-black font-black text-[12px] md:text-[11px] flex items-center justify-center md:justify-start gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> ONLINE
                </p>
              </div>
            </div>

            {/* BARRA FINAL: Stackeada en móvil */}
            <div className="flex flex-col md:flex-row items-center gap-6 border-t-2 border-black/10 pt-6">
              <div className="flex items-center gap-2">
                <span className="text-xl">✌️</span>
                <p className="text-black font-[1000] italic text-sm md:text-xs uppercase">
                  Peace, Love & Ramen
                </p>
              </div>
              
              <div className="flex gap-4 text-[10px] font-black uppercase">
                <a href="#">Privacy</a>
                <a href="#">Returns</a>
                <a href="#">Terms</a>
              </div>

              <p className="text-black font-black text-[10px] opacity-40 md:ml-auto">
                © 2026 KAWAII SHOP
              </p>
            </div>
          </div>

          {/* PERSONAJES: Más grandes y centrados en móvil */}
          <div className="w-[180px] md:w-[230px] -mb-6 md:-mb-[16px] relative">
            <motion.div 
              animate={{ rotate: [-10, 10] }}
              transition={{ repeat: Infinity, duration: 4, repeatType: "reverse" }}
              className="absolute -top-10 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 bg-white border-2 border-black px-3 py-1 rotate-[-10deg] shadow-[4px_4px_0_0_#000] z-20 whitespace-nowrap"
            >
              <p className="text-[10px] font-[1000] text-black uppercase">
                Free Gift Inside!
              </p>
            </motion.div>
            
            <img 
              src={footerPets} 
              alt="Kawaii Friends" 
              className="w-full h-auto object-contain relative z-10 drop-shadow-[10px_10px_0_rgba(0,0,0,0.1)]"
            />
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;