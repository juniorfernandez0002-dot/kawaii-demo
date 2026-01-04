import React from 'react';
import useCartStore from '../../store/useCartStore';

const ProductCard = ({ name, price, tag, color, img, onAdd }) => {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAdd = (e) => {
    e.stopPropagation(); 
    addToCart({ name, price, tag, color, img });
    if (onAdd) onAdd(); // Lanzamos la notificación aquí
  };

  return (
    <div className="bg-white border-4 border-black p-2 relative shadow-[5px_5px_0_0_#FF5F00] group flex flex-col h-full">
      <div className={`absolute -top-3 -right-3 ${color} text-white font-black px-2 py-1 border-2 border-black rotate-12 z-20 text-[10px] uppercase`}>
        {tag}
      </div>

      <div className="w-full h-32 bg-white mb-2 overflow-hidden flex items-center justify-center">
        <img src={img} alt={name} className="max-h-full object-contain group-hover:scale-125 transition-transform duration-300" />
      </div>

      <div className="bg-black p-1 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-white text-[9px] font-black truncate uppercase">{name}</h3>
          <p className="text-[#FF5F00] font-black italic text-sm">${price}</p>
        </div>

        <button 
          onClick={handleAdd}
          className="w-full mt-2 bg-white text-black font-black py-1 px-2 border-2 border-black text-[9px] uppercase hover:bg-yellow-400 hover:-translate-y-0.5 transition-all shadow-[2px_2px_0_0_#FF5F00] active:shadow-none active:translate-y-0.5"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;