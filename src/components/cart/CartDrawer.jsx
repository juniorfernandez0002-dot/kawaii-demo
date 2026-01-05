import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import useCartStore from '../../store/useCartStore'; // Importamos el store

const CartDrawer = ({ isOpen, onClose }) => {
  // Obtenemos los productos reales y la función para eliminar
  const { cart, removeFromCart, updateQuantity } = useCartStore();
  
  const total = cart.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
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
            className="fixed right-0 top-0 h-full z-[2001] bg-white border-l-[6px] border-black flex flex-col w-full sm:w-[400px]"
          >
            {/* CABECERA */}
            <div className="bg-[#FF5F00] p-6 border-b-4 border-black flex items-center justify-between">
              <div className="flex items-center gap-3 text-white">
                <ShoppingBag size={24} strokeWidth={3} />
                <h2 className="font-[1000] text-2xl italic uppercase">YOUR BAG</h2>
              </div>
              <button onClick={onClose} className="bg-black text-white p-2 border-2 border-white"><X size={20} /></button>
            </div>

            {/* LISTA DINÁMICA DE PRODUCTOS */}
            <div className="flex-1 overflow-y-auto p-4 bg-[#f0f0f0] flex flex-col gap-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full opacity-30 italic font-black text-xl uppercase">
                  Your bag is empty
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={item.id || index} className="bg-white border-4 border-black p-3 shadow-[4px_4px_0_0_#000] flex gap-4">
                    {/* IMAGEN REAL PASADA DESDE PRODUCTCARD */}
                    <div className="w-20 h-20 bg-white border-2 border-black p-1 shrink-0">
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="w-full h-full object-contain" 
                        onError={(e) => e.target.src = "/api/placeholder/80/80"} // Imagen de respaldo
                      />
                    </div>
                    
                    <div className="flex flex-col justify-between flex-1">
                      <div>
                        <h3 className="font-black text-[10px] uppercase leading-tight">{item.name}</h3>
                        <p className="text-[#FF5F00] font-[1000] italic text-lg">${item.price}</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="bg-black text-white text-[10px] px-2 font-bold uppercase">QTY: {item.quantity || 1}</span>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-black/30 hover:text-red-600 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* FOOTER CON TOTAL REAL */}
            <div className="p-6 bg-white border-t-4 border-black">
              <div className="flex justify-between items-end mb-6">
                <span className="font-black text-sm italic uppercase opacity-60">Total:</span>
                <span className="text-4xl font-[1000] text-black italic leading-none tracking-tighter">
                  ${total.toFixed(2)}
                </span>
              </div>
              <button className="w-full bg-black text-white py-5 font-[1000] text-2xl uppercase italic border-4 border-black shadow-[6px_6px_0_0_#FF5F00] hover:bg-yellow-400 hover:text-black transition-all">
                CHECKOUT
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;