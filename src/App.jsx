import React, { useState, useCallback, useEffect, useRef } from 'react';
import Navbar from './components/layout/Navbar';
import HeroBanner from './components/ui/HeroBanner';
import ProductGrid from "./components/shop/ProductGrid";
import Sidebar from './components/layout/Sidebar';
import CustomCursor from './components/ui/CustomCursor';
import CartDrawer from './components/cart/CartDrawer';
import Notification from './components/ui/Notification';
import Footer from './components/layout/Footer';
import MarqueeBanner from './components/ui/MarqueeBanner';
import TiendaPage from './components/ui/TiendaPage'; 
import { motion } from 'framer-motion';

function App() {
  const [view, setView] = useState('main'); 
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [isDucking, setIsDucking] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  const inicioRef = useRef(null);
  const tiendaRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    setHasFinePointer(media.matches);
  }, []);

  const triggerNotification = useCallback(() => {
    setShowNotif(false);
    setTimeout(() => setShowNotif(true), 10);
  }, []);

  const navegarA = (destino) => {
    if (destino === 'mejor') {
      setView('popular');
    } else {
      setView('main');
      if (destino === 'tienda' || destino === 'inicio') {
        setTimeout(() => {
          const ref = destino === 'inicio' ? inicioRef : tiendaRef;
          ref.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050505] flex flex-col selection:bg-[#FF5F00] selection:text-white overflow-x-hidden">
      {hasFinePointer && <CustomCursor />}

      {/* ELEMENTOS GLOBALES ERP - El Navbar vive aquí fuera de los condicionales */}
      <div className="fixed inset-0 pointer-events-none z-[150]">
        <Sidebar isCartOpen={isCartOpen} />
        <Notification
          message="SISTEMA: PRODUCTO AÑADIDO"
          isVisible={showNotif}
          onClose={() => setShowNotif(false)}
          onPlaySound={(state) => setIsDucking(state)}
        />
      </div>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* ÚNICA INSTANCIA DEL NAVBAR */}
      <Navbar 
        onOpenCart={() => setIsCartOpen(true)} 
        isDucking={isDucking} 
        onNavigate={navegarA}
        currentPage={view}
      />

      <div className="flex-grow w-full relative">
        {view === 'main' ? (
          <div key="main-page" className="animate-in fade-in duration-500">
            <div ref={inicioRef}><HeroBanner /></div>
            <main className="max-w-7xl mx-auto mt-10 pb-20 px-4">
              <MarqueeBanner />
              <div ref={tiendaRef} className="scroll-mt-32 py-20">
                <div className="inline-block bg-[#FF5F00] border-4 border-black px-8 py-3 shadow-[8px_8px_0_0_#fff] mb-12">
                  <h2 className="text-4xl font-[1000] uppercase italic text-white leading-none">CATÁLOGO GLOBAL</h2>
                </div>
                <ProductGrid onAddToCart={triggerNotification} />
              </div>
            </main>
          </div>
        ) : (
          <TiendaPage 
            onOpenCart={() => setIsCartOpen(true)} 
            onNavigate={navegarA} 
            triggerNotification={triggerNotification} 
          />
        )}
      </div>

      <Footer />
    </div>
  );
}

export default App;