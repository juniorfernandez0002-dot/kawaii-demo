import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import useCartStore from '../../store/useCartStore';

const ProductCard = ({ id, name, price, img, tag, color, onAdd }) => {
  // Conectamos con el store global de Zustand
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAdd = () => {
    // Enviamos los datos al store global
    addToCart({ id, name, price, img });
    
    // Dispara la notificación visual y el audio (Arigato) que tienes en la página principal
    if (onAdd) onAdd(); 
  };

  return (
    <div className="group relative bg-white border-4 border-black p-4 shadow-[8px_8px_0_0_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
      {/* Etiqueta flotante (Tag) */}
      {tag && (
        <span className={`absolute -top-3 -left-3 ${color} text-white font-black text-[10px] px-3 py-1 border-2 border-black uppercase rotate-[-5deg] z-10 shadow-[2px_2px_0_0_#000]`}>
          {tag}
        </span>
      )}
      
      {/* Contenedor de Imagen */}
      <div className="relative aspect-square mb-4 overflow-hidden bg-[#f0f0f0] border-2 border-black">
        <img 
          src={img} 
          alt={name} 
          className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-500" 
          onError={(e) => e.target.src = "https://via.placeholder.com/200?text=KAWAII+ITEM"}
        />
      </div>

      {/* Información del Producto */}
      <h3 className="font-black text-[12px] md:text-sm uppercase leading-tight mb-1 truncate text-black">
        {name}
      </h3>
      
      <div className="flex items-center justify-between mt-4">
        {/* Precio corregido a SOLES */}
        <span className="text-xl md:text-2xl font-[1000] italic text-black">
          S/ {price.toFixed(2)}
        </span>
        
        {/* Botón de Adquirir */}
        <button 
          onClick={handleAdd}
          className="bg-[#FF5F00] text-white p-2 border-2 border-black shadow-[3px_3px_0_0_#000] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all group-hover:bg-yellow-400 group-hover:text-black"
          title="Agregar al carrito"
        >
          <Plus size={20} strokeWidth={4} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;