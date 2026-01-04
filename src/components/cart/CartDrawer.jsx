import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import useCartStore from '../../store/useCartStore';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, removeFromCart } = useCartStore();
  const total = cart.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[500] overflow-hidden">
          {/* Fondo oscuro */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Panel Lateral */}
          <motion.div
            initial={{ x: '105%' }} // Un poco más del 100 para ocultar la sombra
            animate={{ x: 0 }}
            exit={{ x: '105%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            /* Eliminamos la sombra que desbordaba y usamos una interna o más controlada */
            className="absolute right-0 top-0 h-full w-full max-w-md bg-white border-l-8 border-black flex flex-col shadow-[-10px_0_20px_rgba(0,0,0,0.5)]"
          >
            {/* Cabecera */}
            <div className="p-6 bg-[#FF5F00] border-b-4 border-black flex justify-between items-center">
              <h2 className="text-white font-black text-2xl italic uppercase flex items-center gap-2">
                <ShoppingBag /> YOUR BAG
              </h2>
              <button 
                onClick={onClose}
                className="bg-black text-white p-1 border-2 border-white hover:bg-white hover:text-black transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Contenido */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center mt-20">
                  <p className="font-black text-xl uppercase italic text-gray-400">Your bag is empty!</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.name} className="flex gap-4 border-4 border-black p-2 shadow-[4px_4px_0_0_#000] bg-yellow-50">
                    <img src={item.img} alt={item.name} className="w-20 h-20 object-cover border-2 border-black" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-black text-[10px] uppercase leading-tight">{item.name}</h3>
                        <p className="font-black text-[#FF5F00] italic text-sm">${item.price}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="bg-black text-white text-[9px] px-2 py-0.5 font-black uppercase">
                          Qty: {item.quantity}
                        </span>
                        <button 
                          onClick={() => removeFromCart(item.name)}
                          className="text-red-500 hover:scale-110 transition-transform"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer con Total */}
            {cart.length > 0 && (
              <div className="p-6 border-t-4 border-black bg-white">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-black text-xl uppercase italic">Total:</span>
                  <span className="font-black text-3xl text-[#FF5F00]">${total.toFixed(2)}</span>
                </div>
                <button className="w-full bg-black text-white font-black py-4 text-xl border-4 border-black shadow-[4px_4px_0_0_#FF5F00] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase italic">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;