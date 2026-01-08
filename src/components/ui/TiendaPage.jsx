import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, ShieldCheck, Trophy, Timer } from 'lucide-react';
import useCartStore from '../../store/useCartStore'; 

// DATOS ACTUALIZADOS CON PRECIOS DE IMPORTACIÓN PERÚ (S/)
const productsData = [
  { 
    id: 1, 
    name: "Samyang Buldak Pack", 
    price: 48.00, 
    oldPrice: 65.00, 
    tag: "SPICY HOT", 
    img: "https://m.media-amazon.com/images/I/51BC3ZGmh9L._PIbundle-6,TopRight,0,0_SX679SY669SH20_.jpg", 
    rating: 5, 
    reviews: 124, 
    desc: "Pack familiar de ramen coreano ultra picante. Importación directa." 
  },
  { 
    id: 2, 
    name: "Pocky Strawberry Family", 
    price: 32.50, 
    oldPrice: 45.00, 
    tag: "KAWAII CLASSIC", 
    img: "https://m.media-amazon.com/images/I/51MgBipCEcL._SY300_SX300_QL70_FMwebp_.jpg", 
    rating: 4, 
    reviews: 89, 
    desc: "Palitos de galleta cubiertos con crema de fresa real." 
  },
  { 
    id: 3, 
    name: "Banana Milk Box (12u)", 
    price: 89.90, 
    oldPrice: 115.00, 
    tag: "BEST SELLER", 
    img: "https://m.media-amazon.com/images/I/81aNNG9S7cL._SX679_PIbundle-12,TopRight,0,0_AA679SH20_.jpg", 
    rating: 5, 
    reviews: 210, 
    desc: "Bebida láctea coreana icónica. Pack de 12 unidades." 
  },
  { 
    id: 4, 
    name: "Tomyam Kung Chips XL", 
    price: 24.50, 
    oldPrice: 32.00, 
    tag: "NEW ARRIVAL", 
    img: "https://m.media-amazon.com/images/I/91It+UXdqdL._SX679_PIbundle-3,TopRight,0,0_SX679SY443SH20_.jpg", 
    rating: 4, 
    reviews: 45, 
    desc: "Papas fritas sabor Tom Yum tailandés. Edición Premium." 
  },
  { 
    id: 5, 
    name: "Hello Kitty Plush Original", 
    price: 145.00, 
    oldPrice: 185.00, 
    tag: "LIMITED EDITION", 
    img: "https://m.media-amazon.com/images/I/71elMj6ANPL._AC_UL320_.jpg", 
    rating: 5, 
    reviews: 312, 
    desc: "Peluche oficial de Sanrio con detalles bordados de lujo." 
  },
  { 
    id: 6, 
    name: "Milkita Candies Bag XL", 
    price: 18.50, 
    oldPrice: 25.00, 
    tag: "FLASH SALE", 
    img: "https://m.media-amazon.com/images/I/716hr0uh7TL._AC_UL320_.jpg", 
    rating: 4, 
    reviews: 67, 
    desc: "Caramelos masticables de leche real con calcio." 
  }
];

const TiendaPage = ({ onOpenCart, onNavigate, triggerNotification }) => {
  const { addToCart } = useCartStore(); 

  const handleAddAction = (product) => {
    addToCart(product); 
    triggerNotification(`${product.name.toUpperCase()} AÑADIDO AL ERP`); 
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#FF5F00] font-sans">
      
      {/* BOTÓN FLOTANTE CARRITO */}
      <button 
        onClick={onOpenCart}
        className="fixed bottom-10 right-10 z-[50] bg-[#FF5F00] text-black p-5 border-4 border-black shadow-[6px_6px_0_0_#fff] hover:translate-y-[-4px] active:translate-y-[2px] transition-all"
      >
        <ShoppingBag size={30} strokeWidth={3} />
      </button>

      {/* HERO SECTION CON TOP SEMANAL */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 border-b-[15px] border-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none text-white">
          <h2 className="text-[30vw] font-[1000] italic leading-none select-none tracking-tighter uppercase">WEEKLY</h2>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
          <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="relative flex justify-center lg:justify-start">
            <div className="absolute -top-10 -left-10 bg-yellow-400 text-black p-6 font-black rotate-[-10deg] border-4 border-black z-20 shadow-[10px_10px_0_0_#FF5F00] animate-pulse">
              <Trophy size={32} className="mb-2" /> TOP SEMANAL
            </div>
            <div className="bg-white p-10 border-[10px] border-black shadow-[30px_30px_0_0_#FF5F00]">
              <img src={productsData[0].img} alt={productsData[0].name} className="w-full max-w-[400px] h-auto object-contain" />
            </div>
          </motion.div>

          <motion.div initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4 font-mono text-zinc-400 text-sm">
              <Timer className="text-[#FF5F00]" /> <span>OFERTA EXPIRA EN: 08H 22M 15S</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-[1000] italic uppercase leading-[0.8] mb-4 tracking-tighter">
              OFERTA<br/>
              <span className="text-[#FF5F00]">EXCLUSIVA</span>
            </h1>
            <div className="flex items-center gap-6 mb-8">
              <span className="text-6xl font-black text-white">S/ {productsData[0].price.toFixed(2)}</span>
              <span className="text-3xl font-bold text-zinc-600 line-through">S/ {productsData[0].oldPrice.toFixed(2)}</span>
            </div>
            <button 
              onClick={() => handleAddAction(productsData[0])} 
              className="w-full md:w-auto bg-white text-black px-12 py-6 font-[1000] text-3xl uppercase italic border-4 border-black shadow-[10px_10px_0_0_#FF5F00] hover:bg-[#FF5F00] hover:text-white transition-all active:translate-y-2 active:shadow-none"
            >
              ADQUIRIR LOTE
            </button>
          </motion.div>
        </div>
      </section>

      {/* CATÁLOGO DE PRODUCTOS */}
      <main className="max-w-[1600px] mx-auto py-32 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-32">
          {productsData.slice(1).map((product) => (
            <motion.div key={product.id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="group">
              <div className="relative aspect-square bg-zinc-100 border-[6px] border-black overflow-hidden shadow-[12px_12px_0_0_#1a1a1a] transition-all group-hover:shadow-[12px_12px_0_0_#FF5F00]">
                <div className="absolute top-4 right-4 z-10 bg-black text-white px-3 py-1 font-mono text-[10px] flex items-center gap-1">
                  <Star size={10} fill="#FF5F00" className="text-[#FF5F00]" /> {product.rating}.0
                </div>
                <div className="absolute top-4 left-4 z-10 bg-[#FF5F00] text-black px-4 py-1 font-black text-xs italic border-2 border-black">
                  {product.tag}
                </div>
                <img src={product.img} alt={product.name} className="w-full h-full object-contain p-12 transition-transform duration-700 group-hover:scale-110" />
              </div>

              <div className="mt-8">
                <h3 className="text-3xl font-[1000] italic uppercase mb-1 truncate">{product.name}</h3>
                <p className="text-zinc-500 font-bold text-xs mb-4 uppercase tracking-widest">{product.desc.substring(0, 40)}...</p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-zinc-600 line-through font-bold text-sm">S/ {product.oldPrice.toFixed(2)}</span>
                    <span className="text-4xl font-black text-white">S/ {product.price.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={() => handleAddAction(product)} 
                    className="bg-white text-black p-4 border-4 border-black shadow-[4px_4px_0_0_#FF5F00] hover:bg-[#FF5F00] hover:text-white transition-colors"
                  >
                    <ShoppingBag size={24} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* FOOTER ERP */}
      <footer className="bg-white text-black py-32 px-6 border-t-[20px] border-black">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <ShieldCheck size={60} />
              <h4 className="text-6xl font-[1000] italic leading-none uppercase">KAWAII ERP<br/>SECURE</h4>
            </div>
            <p className="font-bold text-zinc-500 text-xl uppercase max-w-md">Región Junín, Perú. Precios incluyen IGV. Importación Lote v2.0</p>
          </div>
          <div className="flex flex-col items-end justify-center">
            <button onClick={() => onNavigate('inicio')} className="group text-right">
              <div className="text-zinc-400 font-bold uppercase tracking-widest mb-2">CERRAR TERMINAL</div>
              <div className="text-8xl md:text-[10rem] font-[1000] italic leading-[0.7] group-hover:text-[#FF5F00] transition-colors">SALIR</div>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TiendaPage;