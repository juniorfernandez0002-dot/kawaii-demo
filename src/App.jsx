import React, { useState, useCallback } from 'react';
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
  
  // NUEVO: Estado para bajar el volumen de la música (Ducking)
  const [isDucking, setIsDucking] = useState(false);

  const triggerNotification = useCallback(() => {
    setShowNotif(false); 
    setTimeout(() => {
      setShowNotif(true);
    }, 10);
  }, []);

  return (
    <div className="relative min-h-screen w-full max-w-full bg-black overflow-x-hidden selection:bg-[#FF5F00] selection:text-white flex flex-col">
      
      {/* CAPA 0: ELEMENTOS FIJOS */}
      <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
        <CustomCursor />
        <Sidebar /> 
        
        {/* Notificación ahora controla el estado de Ducking */}
        <Notification 
          message="ITEM ADDED TO BAG!" 
          isVisible={showNotif} 
          onClose={() => setShowNotif(false)} 
          onPlaySound={(state) => setIsDucking(state)} 
        />
      </div>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      
      {/* Navbar recibe isDucking para saber cuándo bajar el volumen */}
      <Navbar 
        onOpenCart={() => setIsCartOpen(true)} 
        isDucking={isDucking} 
      />
      
      <div className="flex-grow w-full overflow-x-hidden relative">
        <HeroBanner />
        
        <main className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8">
          <MarqueeBanner />

          {/* Trending Items */}
          <div className="flex items-center gap-6 mb-12 mt-20">
            <h2 className="text-white font-black text-4xl md:text-6xl italic uppercase tracking-tighter shrink-0">
              Trending <span className="text-[#FF5F00]">Items</span>
            </h2>
            <div className="flex-1 h-2 bg-white border-b-4 border-[#FF5F00] hidden md:block"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-32 px-2">
            {productsData.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.05 }}
                className="relative"
              >
                <ProductCard 
                  {...p} 
                  onAdd={triggerNotification} 
                />
              </motion.div>
            ))}
          </div>

          {/* Shipping Banner */}
          <div className="w-full pb-20 overflow-hidden"> 
            <div className="mx-auto max-w-4xl bg-white border-4 border-black p-6 shadow-[10px_10px_0_0_#3b82f6] transform -rotate-1">
              <p className="text-black font-[1000] text-center text-xl md:text-3xl italic uppercase leading-tight">
                🚀 FREE WORLDWIDE SHIPPING ON ORDERS OVER $100 🚀
              </p>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}

export default App;