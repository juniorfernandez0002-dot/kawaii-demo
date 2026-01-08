import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import useCartStore from '../../store/useCartStore';

const ProductCard = ({ id, name, price, img, tag, color, onAdd }) => {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAdd = () => {
    addToCart({ id, name, price, img });
    if (onAdd) onAdd(); // Dispara la notificación
  };

  return (
    <div className="group relative bg-white border-4 border-black p-4 shadow-[8px_8px_0_0_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
      {tag && (
        <span className={`absolute -top-3 -left-3 ${color} text-white font-black text-[10px] px-3 py-1 border-2 border-black uppercase rotate-[-5deg] z-10`}>
          {tag}
        </span>
      )}
      
      <div className="relative aspect-square mb-4 overflow-hidden bg-[#f0f0f0] border-2 border-black">
        <img src={img} alt={name} className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-500" />
      </div>

      <h3 className="font-black text-sm uppercase leading-tight mb-1 truncate text-black">{name}</h3>
      <div className="flex items-center justify-between mt-4">
        <span className="text-2xl font-[1000] italic text-black">${price.toFixed(2)}</span>
        <button 
          onClick={handleAdd}
          className="bg-[#FF5F00] text-white p-2 border-2 border-black shadow-[3px_3px_0_0_#000] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
        >
          <Plus size={20} strokeWidth={4} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;