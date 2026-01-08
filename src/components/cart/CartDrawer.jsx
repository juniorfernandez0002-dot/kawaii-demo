import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import useCartStore from '../../store/useCartStore'; 

const CartDrawer = ({ isOpen, onClose }) => {
  // Extraemos 'cart' y 'removeFromCart' directamente del store global
  const { cart, removeFromCart } = useCartStore();
  
  // Cálculo del total basado en TODOS los productos del store global
  const total = cart.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay oscuro */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[2000]"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed right-0 top-0 h-full z-[2001] bg-white border-l-[6px] border-black flex flex-col w-full sm:w-[450px]"
          >
            {/* CABECERA */}
            <div className="bg-[#FF5F00] p-6 border-b-4 border-black flex items-center justify-between">
              <div className="flex items-center gap-3 text-white">
                <ShoppingBag size={24} strokeWidth={3} />
                <div className="flex flex-col">
                    <h2 className="font-[1000] text-2xl italic uppercase leading-none">TU BOLSA</h2>
                    <span className="text-[10px] font-black bg-black px-1 self-start mt-1">SISTEMA_GLOBAL_ERP</span>
                </div>
              </div>
              <button onClick={onClose} className="bg-black text-white p-2 border-2 border-white hover:bg-white hover:text-black transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* LISTA DINÁMICA: Aquí se muestran TODOS los productos del store */}
            <div className="flex-1 overflow-y-auto p-4 bg-[#f0f0f0] flex flex-col gap-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full opacity-30 italic font-black text-xl uppercase text-center px-10">
                  Tu bolsa está vacía
                </div>
              ) : (
                cart.map((item, index) => (
                  <motion.div 
                    layout // Animación suave cuando se elimina un item
                    key={`${item.id}-${index}`} 
                    className="bg-white border-4 border-black p-3 shadow-[4px_4px_0_0_#000] flex gap-4"
                  >
                    <div className="w-20 h-20 bg-white border-2 border-black p-1 shrink-0 flex items-center justify-center">
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="w-full h-full object-contain" 
                        onError={(e) => e.target.src = "https://via.placeholder.com/80?text=K-ERP"} 
                      />
                    </div>
                    
                    <div className="flex flex-col justify-between flex-1">
                      <div>
                        <h3 className="font-black text-[11px] md:text-[13px] uppercase leading-tight">{item.name}</h3>
                        <p className="text-[#FF5F00] font-[1000] italic text-lg leading-none mt-1">S/ {item.price.toFixed(2)}</p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                            <span className="bg-black text-white text-[10px] px-2 py-0.5 font-bold uppercase">
                                QTY: {item.quantity || 1}
                            </span>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="bg-red-100 p-1.5 border-2 border-black hover:bg-red-500 hover:text-white transition-all shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* FOOTER: TOTAL GLOBAL */}
            <div className="p-6 bg-white border-t-4 border-black">
              <div className="flex justify-between items-end mb-6">
                <div>
                    <span className="font-black text-[10px] italic uppercase opacity-60 block">Subtotal Compra:</span>
                    <span className="font-black text-[10px] text-[#FF5F00] uppercase">Impuestos Incluidos (IGV)</span>
                </div>
                <span className="text-4xl font-[1000] text-black italic leading-none tracking-tighter">
                  S/ {total.toFixed(2)}
                </span>
              </div>
              <button className="w-full bg-black text-white py-5 font-[1000] text-2xl uppercase italic border-4 border-black shadow-[6px_6px_0_0_#FF5F00] hover:bg-yellow-400 hover:text-black transition-all active:translate-x-1 active:translate-y-1 active:shadow-none">
                FINALIZAR COMPRA
              </button>
              <p className="text-[8px] font-bold text-center mt-4 opacity-40 uppercase tracking-[2px]">Terminal Junín v2.0 - Kawaii ERP System</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;