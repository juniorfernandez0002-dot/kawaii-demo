import React, { useState, useMemo } from 'react';
import ProductCard from '../ui/ProductCard'; 
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChevronRight, RefreshCcw, SlidersHorizontal } from 'lucide-react';
import { productsData } from '../../data/products';

const CATEGORIAS = ['TODO', 'SNACKS', 'BEBIDAS', 'PELUCHES'];

const ProductGrid = ({ onAddToCart }) => {
  const [busqueda, setBusqueda] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState('TODO');
  
  // PRECIOS PERÚ: Aumentamos el rango máximo a 200 Soles para productos premium
  const PRECIO_LIMITE_MAX = 200;
  const [precioMaximo, setPrecioMaximo] = useState(PRECIO_LIMITE_MAX);

  // Lógica de filtrado funcional y reactiva para el ERP
  const productosFiltrados = useMemo(() => {
    return productsData.filter(producto => {
      const coincideBusqueda = producto.name.toLowerCase().includes(busqueda.toLowerCase());
      const coincideCategoria = categoriaActiva === 'TODO' || producto.category === categoriaActiva;
      const coincidePrecio = Number(producto.price) <= precioMaximo;
      return coincideBusqueda && coincideCategoria && coincidePrecio;
    });
  }, [busqueda, categoriaActiva, precioMaximo]);

  const limpiarFiltros = () => {
    setBusqueda('');
    setCategoriaActiva('TODO');
    setPrecioMaximo(PRECIO_LIMITE_MAX);
  };

  return (
    <section className="max-w-[1600px] mx-auto px-4 py-12 relative">
      
      {/* CABECERA DE SECCIÓN - ESTILO NEUBRUTALISTA */}
      <div className="mb-12 flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="h-10 w-3 bg-[#FF5F00] border-2 border-black"></div>
          <h2 className="text-4xl md:text-6xl font-[1000] uppercase italic tracking-tighter text-white">
            CATÁLOGO <span className="text-[#FF5F00]">KAWAII.SHOP</span>
          </h2>
        </div>
        <p className="text-white/60 font-bold text-sm ml-12 uppercase tracking-[0.2em]">
            Gestión de Inventario Importado - Sincronización Soles (S/)
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* PANEL DE CONTROL LATERAL (FILTROS) */}
        <aside className="lg:w-80 w-full shrink-0">
          <div className="sticky top-24 space-y-8">
            
            {/* BUSCADOR */}
            <div className="bg-white border-4 border-black p-5 shadow-[8px_8px_0_0_#000]">
              <label className="block font-[1000] text-xs uppercase mb-3 text-black italic flex items-center gap-2">
                <Search size={16} /> Buscar en Sistema
              </label>
              <input 
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="RAMEN, PELUCHE, ETC..."
                className="w-full bg-[#f0f0f0] border-4 border-black p-3 font-black uppercase text-sm focus:bg-yellow-300 outline-none transition-colors"
              />
            </div>

            {/* CATEGORÍAS */}
            <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#FF5F00]">
              <div className="bg-black text-white p-3 font-[1000] text-sm uppercase italic flex items-center gap-2">
                <Filter size={18} /> Clasificación
              </div>
              <div className="flex flex-col p-2 gap-1 bg-white">
                {CATEGORIAS.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategoriaActiva(cat)}
                    className={`text-left px-4 py-4 font-[1000] text-xs uppercase transition-all border-2 flex items-center justify-between ${
                      categoriaActiva === cat 
                      ? 'bg-black text-white border-black translate-x-2 shadow-[4px_0_0_0_#FF5F00]' 
                      : 'bg-white text-black border-transparent hover:border-black hover:bg-yellow-100'
                    }`}
                  >
                    {cat}
                    <ChevronRight size={16} className={categoriaActiva === cat ? 'opacity-100' : 'opacity-20'} />
                  </button>
                ))}
              </div>
            </div>

            {/* FILTRO DE PRECIO ACTUALIZADO A SOLES (Rango Realista) */}
            <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0_0_#3b82f6]">
              <div className="flex justify-between items-center mb-6">
                <label className="font-[1000] text-xs uppercase text-black flex items-center gap-2">
                  <SlidersHorizontal size={16} /> Presupuesto (S/)
                </label>
                <span className="bg-[#FF5F00] text-white px-3 py-1 font-[1000] italic border-2 border-black shadow-[2px_2px_0_0_#000]">
                  S/ {precioMaximo}
                </span>
              </div>
              <input 
                type="range" 
                min="0" 
                max={PRECIO_LIMITE_MAX} 
                step="5" 
                value={precioMaximo}
                onChange={(e) => setPrecioMaximo(Number(e.target.value))}
                className="w-full h-3 bg-gray-200 border-2 border-black appearance-none cursor-pointer accent-[#FF5F00]"
              />
              <div className="flex justify-between mt-3 font-black text-[10px] uppercase text-black/40">
                <span>Mín. S/ 0</span>
                <span>Máx. S/ 200</span>
              </div>
            </div>

          </div>
        </aside>

        {/* CONTENEDOR DE PRODUCTOS */}
        <div className="flex-1">
          {/* BARRA DE ESTADO */}
          <div className="mb-10 flex flex-wrap justify-between items-center gap-6 bg-white border-4 border-black p-5 shadow-[8px_8px_0_0_#000]">
            <div className="flex items-center gap-4">
              <div className="bg-green-400 w-4 h-4 rounded-full border-2 border-black animate-pulse"></div>
              <div>
                <h3 className="text-xl font-[1000] uppercase italic text-black leading-none">
                  FILTRO: {categoriaActiva} <span className="text-[#FF5F00]">({productosFiltrados.length} ITEMS)</span>
                </h3>
              </div>
            </div>

            {(busqueda || categoriaActiva !== 'TODO' || precioMaximo < PRECIO_LIMITE_MAX) && (
              <button 
                onClick={limpiarFiltros}
                className="bg-red-500 text-white border-4 border-black px-4 py-2 font-[1000] uppercase italic text-xs flex items-center gap-2 hover:bg-black transition-colors shadow-[4px_4px_0_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-none"
              >
                <RefreshCcw size={14} /> Reestablecer Stock
              </button>
            )}
          </div>

          {/* GRID DINÁMICO */}
          <motion.div layout className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-10">
            <AnimatePresence mode='popLayout'>
              {productosFiltrados.map((producto) => (
                <motion.div
                  layout
                  key={producto.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                >
                  <ProductCard {...producto} onAdd={onAddToCart} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* MENSAJE CUANDO NO HAY RESULTADOS */}
          {productosFiltrados.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="border-8 border-dotted border-white/10 p-20 text-center rounded-3xl"
            >
              <p className="font-[1000] text-3xl text-white/20 uppercase italic tracking-widest mb-4">
                Sin existencias bajo estos criterios
              </p>
              <button onClick={limpiarFiltros} className="text-[#FF5F00] font-black underline uppercase hover:text-white transition-colors">
                Reiniciar búsqueda global
              </button>
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
};

export default ProductGrid;