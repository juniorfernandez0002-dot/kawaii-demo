import React, { useState } from 'react';
import ProductCard from './ProductCard'; 
import { motion } from 'framer-motion';

const CATEGORIES = ['ALL', 'SNACKS', 'DRINKS', 'PLUSHIES', 'STATIONERY'];

const ProductGrid = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const products = [
    { id: 1, name: "Pocky Strawberry", price: 5.50, category: "SNACKS", image: "https://wongfood.vtexassets.com/arquivos/ids/735879-800-auto?v=638669759571800000" },
    { id: 2, name: "Ramune Soda", price: 3.20, category: "DRINKS", image: "https://placehold.co/400x400?text=Ramune" },
    { id: 3, name: "Cinnamoroll Plush", price: 25.00, category: "PLUSHIES", image: "https://placehold.co/400x400?text=Plush" },
    { id: 4, name: "Kawaii Stickers", price: 1.50, category: "STATIONERY", image: "https://placehold.co/400x400?text=Stickers" },
  ];

  const filteredProducts = activeCategory === 'ALL' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    /* CORRECCIÓN 1: overflow-hidden en el contenedor padre de la sección */
    <section className="max-w-7xl mx-auto px-6 py-12 overflow-hidden">
      
      {/* TÍTULO DE SECCIÓN */}
      <div className="flex flex-col items-center mb-12">
        <h2 className="bg-yellow-400 text-black font-black text-4xl md:text-6xl px-6 py-2 border-4 border-black shadow-[8px_8px_0_0_#000] rotate-[-1deg] uppercase italic">
          New Arrivals
        </h2>
        <p className="text-white bg-black font-bold px-4 py-1 mt-4 text-sm uppercase tracking-widest">
          Grab them before they fly! 🚀
        </p>
      </div>

      {/* FILTROS */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 font-black text-xs md:text-sm border-4 border-black transition-all transform active:translate-y-1 active:shadow-none shadow-[4px_4px_0_0_#000] ${
              activeCategory === cat 
              ? 'bg-[#FF5F00] text-white -translate-y-1' 
              : 'bg-white text-black hover:bg-yellow-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* GRID DE PRODUCTOS CORREGIDA */}
      {/* CORRECCIÓN 2: Padding lateral extra (px-2) y gap-10 para dar aire a las sombras */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-2"
      >
        {filteredProducts.map((product) => (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            key={product.id}
            /* CORRECCIÓN 3: Asegurar que el contenedor de la tarjeta no corte la sombra */
            className="p-1" 
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>

      {/* MENSAJE VACÍO */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-white font-black text-2xl uppercase italic">No items found in this category... 😿</p>
        </div>
      )}
    </section>
  );
};

export default ProductGrid;