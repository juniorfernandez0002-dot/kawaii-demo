import React, { useState, useCallback, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import HeroBanner from './components/ui/HeroBanner';
import ProductCard from './components/ui/ProductCard';
import Sidebar from './components/layout/Sidebar';
import CustomCursor from './components/ui/CustomCursor';
import CartDrawer from './components/cart/CartDrawer';
import Notification from './components/ui/Notification';
import Footer from './components/layout/Footer';
import MarqueeBanner from './components/ui/MarqueeBanner';
import { productsData } from './data/products';
import { motion } from 'framer-motion';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [isDucking, setIsDucking] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  /* ✅ DETECCIÓN PC vs MÓVIL (correcta y estable) */
  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    setHasFinePointer(media.matches);

    const handler = (e) => setHasFinePointer(e.matches);
    media.addEventListener('change', handler);

    return () => media.removeEventListener('change', handler);
  }, []);

  /* 🔔 Notificación controlada (sin rerenders raros) */
  const triggerNotification = useCallback(() => {
    setShowNotif(false);
    setTimeout(() => setShowNotif(true), 10);
  }, []);

  return (
    <div className="relative min-h-screen w-full max-w-full bg-black overflow-x-hidden flex flex-col selection:bg-[#FF5F00] selection:text-white">

      {/* 🔥 CAPA FX AISLADA (NO ROMPE ANCHO NI SCROLL) */}
      <div
        id="fx-layer"
        className="fixed inset-0 pointer-events-none z-[9999]"
      >
        {hasFinePointer && <CustomCursor />}
        <Sidebar />

        <Notification
          message="ITEM ADDED TO BAG!"
          isVisible={showNotif}
          onClose={() => setShowNotif(false)}
          onPlaySound={(state) => setIsDucking(state)}
        />
      </div>

      {/* 🛒 CART DRAWER */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      {/* 🔝 NAVBAR */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        isDucking={isDucking}
      />

      {/* 🧱 CONTENIDO PRINCIPAL */}
      <div className="flex-grow w-full overflow-x-hidden relative">
        <HeroBanner />

        <main className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8">
          <MarqueeBanner />

          {/* 🔥 TRENDING */}
          <div className="flex items-center gap-6 mb-12 mt-20">
            <h2 className="text-white font-black text-4xl md:text-6xl italic uppercase tracking-tighter shrink-0">
              Trending <span className="text-[#FF5F00]">Items</span>
            </h2>
            <div className="flex-1 h-2 bg-white border-b-4 border-[#FF5F00] hidden md:block" />
          </div>

          {/* 🧸 GRID DE PRODUCTOS */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-32 px-2">
            {productsData.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.35 }}
              >
                <ProductCard {...p} onAdd={triggerNotification} />
              </motion.div>
            ))}
          </div>

          {/* 🚀 PROMO */}
          <div className="w-full pb-20 overflow-hidden">
            <div className="mx-auto max-w-4xl bg-white border-4 border-black p-6 shadow-[10px_10px_0_0_#3b82f6] -rotate-1">
              <p className="text-black font-[1000] text-center text-xl md:text-3xl italic uppercase">
                🚀 FREE WORLDWIDE SHIPPING ON ORDERS OVER $100 🚀
              </p>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}

/* ✅ EXPORT DEFAULT — SOLUCIONA TU ERROR */
export default App;
