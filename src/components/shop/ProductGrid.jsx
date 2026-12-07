import React, { useState, useMemo } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  RefreshCcw,
  SlidersHorizontal,
  ArrowUpDown,
  X,
  Plus,
  Star,
  ShieldCheck,
  Truck,
  Crown,
} from 'lucide-react';
import ProductCard from '../ui/ProductCard';
import {
  CategoryLineIcon,
  PeekBunnySvg,
  PeekPandaSvg,
  PeekTeddySvg,
} from '../ui/KawaiiAccents';
import { productsData, STORE_CATEGORIES } from '../../data/products';
import useCartStore from '../../store/useCartStore';
import cottonCandyBanner from '../../assets/images/cotton-candy-banner.webp';
import chibiGirlCotton from '../../assets/images/chibi-girl-cotton.webp';
import plushTrioCotton from '../../assets/images/plush-trio-cotton.webp';

const PRECIO_LIMITE_MAX = 200;

const CATEGORY_PILL_STYLES = {
  TODO: {
    active: 'bg-[#82A6D8] text-white border-[#5D82B8] shadow-sm',
    idle: 'bg-[#DCE8FA] text-[#1E2235] border-[#B6CBEF] hover:bg-[#CBE0FA]',
  },
  SNACKS: {
    active: 'bg-[#5BBF9E] text-white border-[#3F9E7E] shadow-sm',
    idle: 'bg-[#C7EFE2] text-[#1E2235] border-[#9FD9C5] hover:bg-[#B4E8D7]',
  },
  BEBIDAS: {
    active: 'bg-[#F09D63] text-white border-[#D68145] shadow-sm',
    idle: 'bg-[#FDE2C8] text-[#1E2235] border-[#F3C89F] hover:bg-[#FAD4B0]',
  },
  PELUCHES: {
    active: 'bg-[#A684E0] text-white border-[#8662C7] shadow-sm',
    idle: 'bg-[#E2D1F9] text-[#1E2235] border-[#C7AEEB] hover:bg-[#D5BFF7]',
  },
  'K-POP': {
    active: 'bg-[#E879AC] text-white border-[#CE578E] shadow-sm',
    idle: 'bg-[#FAD1E6] text-[#1E2235] border-[#EEB0CF] hover:bg-[#F7BEDC]',
  },
};

const MOBILE_PUFFS = [
  { w: 'w-14', h: 'h-8', bg: 'bg-[#FCD6EA]' },
  { w: 'w-16', h: 'h-10', bg: 'bg-white' },
  { w: 'w-14', h: 'h-8', bg: 'bg-[#FFF5FA]' },
  { w: 'w-16', h: 'h-10', bg: 'bg-[#CDEEFF]' },
];

const ProductGrid = ({
  onAddToCart,
  activeCategory,
  onSelectCategory,
  vipOnly = false,
  onToggleVip,
  onClearVip,
  isHighlighted = false,
}) => {
  const [busqueda, setBusqueda] = useState('');
  const [precioMaximo, setPrecioMaximo] = useState(PRECIO_LIMITE_MAX);
  const [orden, setOrden] = useState('featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const addToCart = useCartStore((state) => state.addToCart);

  const productosFiltrados = useMemo(() => {
    const filtered = productsData.filter((producto) => {
      const q = busqueda.trim().toLowerCase();
      const coincideBusqueda =
        !q ||
        producto.name.toLowerCase().includes(q) ||
        producto.category.toLowerCase().includes(q) ||
        producto.origin.toLowerCase().includes(q);
      const coincideCategoria =
        activeCategory === 'TODO' || producto.category === activeCategory;
      const coincidePrecio = Number(producto.price) <= precioMaximo;
      const coincideVip = !vipOnly || producto.isVipDrop;
      return coincideBusqueda && coincideCategoria && coincidePrecio && coincideVip;
    });

    if (orden === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (orden === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [busqueda, activeCategory, precioMaximo, vipOnly, orden]);

  const hayFiltrosActivos =
    Boolean(busqueda) ||
    activeCategory !== 'TODO' ||
    precioMaximo < PRECIO_LIMITE_MAX ||
    vipOnly ||
    orden !== 'featured';

  const limpiarFiltros = () => {
    setBusqueda('');
    onSelectCategory('TODO');
    setPrecioMaximo(PRECIO_LIMITE_MAX);
    setOrden('featured');
    onClearVip?.();
  };

  return (
    <section className="max-w-7xl mx-auto py-2 relative">
      {/* TOP HEADER BANNER NUBE DE ALGODÓN DE AZÚCAR */}
      <div className="pt-3 sm:pt-5 mb-6 sm:mb-8">
        {/* ESCRITORIO / TABLET */}
        <div className="hidden md:block relative w-full mx-auto select-none">
          <img
            src={cottonCandyBanner}
            alt="Banner nube de algodón de azúcar Kawaii Shop"
            className="w-full h-auto block pointer-events-none"
          />

          <div className="absolute inset-0 flex items-center justify-between gap-3 pl-[18.5%] pr-[13.5%] pt-[12%] pb-[8%]">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="font-jp-heavy inline-block bg-[#FEF08A] text-[#5C4033] px-3 py-0.5 text-[10px] lg:text-[11px] rounded-full border border-[#F59E0B]/60 shadow-[0_3px_8px_rgba(245,158,11,0.25)]">
                  東京・ソウル公式ストア
                </span>
                <span className="bg-[#93C5FD] text-[#1E2235] font-extrabold text-[10px] lg:text-[11px] px-3 py-0.5 rounded-full uppercase shadow-[0_3px_8px_rgba(56,189,248,0.35)]">
                  STOCK EN PERÚ
                </span>
              </div>

              <h2
                className="font-kawaii-bubbly relative inline-block leading-none tracking-tight whitespace-nowrap select-none my-0.5"
                style={{ fontSize: 'clamp(1.5rem, 2.55vw, 2.45rem)' }}
              >
                <span
                  aria-hidden="true"
                  className="block"
                  style={{
                    color: '#FFFFFF',
                    WebkitTextStroke: '7px #FFFFFF',
                    textShadow:
                      '0 3px 0 #F43F5E, 0 5px 0 #E11D48, 0 9px 14px rgba(225, 29, 72, 0.35)',
                  }}
                >
                  CATÁLOGO KAWAII.SHOP
                </span>
                <span
                  className="absolute inset-0 block"
                  style={{
                    backgroundImage:
                      'linear-gradient(180deg, #FFE4E1 0%, #FF8A8A 24%, #FF5D73 66%, #FF758F 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  CATÁLOGO KAWAII.SHOP
                </span>
              </h2>

              <p className="text-[#1E2235] font-bold text-[9.5px] lg:text-[11px] uppercase tracking-[0.04em] mt-1 whitespace-nowrap">
                Snacks Asiáticos, K-Pop &amp; Coleccionables Importados (PEN S/)
              </p>
            </div>

            <div className="flex flex-col xl:flex-row items-end xl:items-center gap-2 shrink-0">
              <div className="bg-white/95 border border-pink-200 px-3.5 py-2 rounded-full shadow-[0_5px_12px_rgba(244,114,182,0.28)] flex items-center gap-1.5">
                <Truck size={14} className="text-[#EA7362] shrink-0" />
                <span className="font-extrabold text-[10px] lg:text-[11px] uppercase text-[#1E2235] whitespace-nowrap">
                  Envío Express 24h
                </span>
              </div>
              <div className="bg-white/95 border border-sky-200 px-3.5 py-2 rounded-full shadow-[0_5px_12px_rgba(56,189,248,0.28)] flex items-center gap-1.5">
                <Star size={14} className="fill-yellow-400 text-amber-500 shrink-0" />
                <span className="font-extrabold text-[10px] lg:text-[11px] uppercase text-[#1E2235] whitespace-nowrap">
                  +Stickers Gratis
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* MÓVIL (< md) */}
        <div className="md:hidden relative pt-8 px-1">
          <img
            src={chibiGirlCotton}
            alt=""
            aria-hidden="true"
            className="w-16 h-auto absolute top-0 left-0 z-20 pointer-events-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.22)]"
          />
          <img
            src={plushTrioCotton}
            alt=""
            aria-hidden="true"
            className="w-14 h-auto absolute top-0 right-0 z-20 pointer-events-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.22)]"
          />

          <div className="relative">
            <div
              aria-hidden="true"
              className="flex justify-center items-end -mb-4 px-10 pointer-events-none relative z-10"
            >
              {MOBILE_PUFFS.map((puff, idx) => (
                <div
                  key={idx}
                  className={`${puff.w} ${puff.h} ${puff.bg} -mx-2 rounded-t-full border-t-2 border-white shadow-sm`}
                />
              ))}
            </div>

            <div
              className="relative z-15 rounded-[34px] border-[3px] border-white px-5 py-5 text-center shadow-[0_10px_24px_rgba(30,34,53,0.12)]"
              style={{
                background: 'linear-gradient(90deg, #FCD6EA 0%, #FFF7FB 50%, #CDEEFF 100%)',
              }}
            >
              <div className="flex flex-wrap items-center justify-center gap-1.5 mb-2">
                <span className="font-jp-heavy inline-block bg-[#FEF08A] text-[#5C4033] px-2.5 py-0.5 text-[9px] rounded-full border border-[#F59E0B]/60">
                  東京・ソウル公式ストア
                </span>
                <span className="bg-[#93C5FD] text-[#1E2235] font-extrabold text-[9px] px-2.5 py-0.5 rounded-full uppercase">
                  STOCK EN PERÚ
                </span>
              </div>

              <h2 className="font-kawaii-bubbly relative inline-block text-2xl sm:text-3xl leading-none tracking-tight select-none my-0.5">
                <span
                  aria-hidden="true"
                  className="block"
                  style={{
                    color: '#FFFFFF',
                    WebkitTextStroke: '6px #FFFFFF',
                    textShadow:
                      '0 2px 0 #F43F5E, 0 4px 0 #E11D48, 0 7px 10px rgba(225, 29, 72, 0.32)',
                  }}
                >
                  CATÁLOGO KAWAII.SHOP
                </span>
                <span
                  className="absolute inset-0 block"
                  style={{
                    backgroundImage:
                      'linear-gradient(180deg, #FFE4E1 0%, #FF8A8A 24%, #FF5D73 66%, #FF758F 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  CATÁLOGO KAWAII.SHOP
                </span>
              </h2>

              <p className="text-[#1E2235] font-bold text-[9.5px] uppercase tracking-[0.04em] mt-1 mb-3">
                Snacks Asiáticos, K-Pop &amp; Coleccionables (PEN S/)
              </p>

              <div className="flex flex-wrap justify-center gap-2">
                <div className="bg-white/95 border border-pink-200 px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                  <Truck size={13} className="text-[#EA7362] shrink-0" />
                  <span className="font-extrabold text-[10px] uppercase text-[#1E2235]">
                    Envío Express 24h
                  </span>
                </div>
                <div className="bg-white/95 border border-sky-200 px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                  <Star size={13} className="fill-yellow-400 text-amber-500 shrink-0" />
                  <span className="font-extrabold text-[10px] uppercase text-[#1E2235]">
                    +Stickers Gratis
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CONTROLES RÁPIDOS DE FILTRO MÓVIL */}
        <div className="lg:hidden flex flex-col gap-3 mt-5">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none"
              />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar ramen, pocky, k-pop..."
                className="w-full bg-white text-[#1E2235] border-[1.5px] border-[#9BA8D8] rounded-full pl-10 pr-4 py-2.5 font-semibold text-xs focus:border-[#82A6D8] outline-none shadow-[0_4px_12px_rgba(30,34,53,0.06)]"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowMobileFilters((v) => !v)}
              className={`px-4 py-2.5 border-[1.5px] border-[#9BA8D8] rounded-full font-extrabold text-xs uppercase flex items-center gap-1.5 shadow-[0_4px_12px_rgba(30,34,53,0.06)] transition-colors ${
                showMobileFilters
                  ? 'bg-[#82A6D8] text-white border-[#5D82B8]'
                  : 'bg-white text-[#1E2235]'
              }`}
            >
              <SlidersHorizontal size={14} /> Filtros
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {STORE_CATEGORIES.map((cat) => {
              const palette = CATEGORY_PILL_STYLES[cat];
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`px-3 py-1.5 border rounded-full font-extrabold text-[11px] uppercase transition-all ${
                    isActive ? palette.active : palette.idle
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onToggleVip?.()}
              className={`px-3 py-1.5 rounded-full font-extrabold text-[11px] uppercase flex items-center gap-1 transition-all ${
                vipOnly
                  ? 'bg-[#F59E0B] text-white shadow-sm'
                  : 'bg-[#EA7362] text-white'
              }`}
            >
              <Crown size={12} /> VIP
            </button>
          </div>

          {showMobileFilters && (
            <div className="kawaii-card-surface p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs uppercase text-[#1E2235]">
                  Presupuesto máx.
                </span>
                <span className="bg-[#82A6D8] text-white px-3 py-0.5 rounded-full font-extrabold text-xs">
                  S/ {precioMaximo}
                </span>
              </div>
              <input
                type="range"
                min="15"
                max={PRECIO_LIMITE_MAX}
                step="5"
                value={precioMaximo}
                onChange={(e) => setPrecioMaximo(Number(e.target.value))}
                className="w-full h-2.5 bg-[#E2E8F0] rounded-full appearance-none accent-[#EA7362]"
              />
              <div className="flex items-center justify-between gap-2">
                <label className="font-extrabold text-xs uppercase text-[#1E2235]">
                  Ordenar:
                </label>
                <select
                  value={orden}
                  onChange={(e) => setOrden(e.target.value)}
                  className="bg-[#F8FAFC] text-[#1E2235] border border-[#CBD5E1] rounded-full px-3 py-1 font-bold text-xs uppercase"
                >
                  <option value="featured">Destacados</option>
                  <option value="price-asc">Menor precio</option>
                  <option value="price-desc">Mayor precio</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* GRID PRINCIPAL: SIDEBAR IZQUIERDO + CATÁLOGO DERECHO */}
      <div className="flex flex-col lg:flex-row gap-7">
        {/* SIDEBAR IZQUIERDO LIMPIO Y MODERNO */}
        <aside className="hidden lg:block lg:w-72 w-full shrink-0">
          <div className="sticky top-24 space-y-5">
            {/* BUSCAR PRODUCTO */}
            <div className="kawaii-card-surface p-4">
              <label
                htmlFor="catalog-search"
                className="font-extrabold text-xs uppercase mb-2.5 text-[#1E2235] flex items-center gap-2 tracking-wide"
              >
                <Search size={14} className="text-[#64748B]" /> Buscar producto
              </label>
              <div className="relative">
                <input
                  id="catalog-search"
                  type="text"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  placeholder="Ramen, Pocky, K-Pop..."
                  className="w-full bg-[#F8FAFC] text-[#1E2235] border border-[#CBD5E1] rounded-full px-4 py-2.5 font-semibold text-xs focus:bg-white focus:border-[#82A6D8] outline-none transition-colors"
                />
              </div>
            </div>

            {/* CATEGORÍAS CREMA MARFIL + PÍLDORAS PASTEL CON ÍCONOS + CONEJITO */}
            <div className="relative">
              <div className="bg-[#FAF3E8] border-[1.5px] border-[#9BA8D8] rounded-[22px] p-4 shadow-[0_8px_24px_rgba(30,34,53,0.08)] relative z-10">
                <h3 className="font-extrabold text-xs uppercase tracking-wide text-[#1E2235] mb-3 px-1">
                  CATEGORÍAS
                </h3>
                <div className="flex flex-col gap-2">
                  {STORE_CATEGORIES.map((cat) => {
                    const isActive = activeCategory === cat;
                    const palette = CATEGORY_PILL_STYLES[cat];
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => onSelectCategory(cat)}
                        className={`w-full px-3.5 py-2 rounded-full border font-extrabold text-xs uppercase flex items-center justify-between transition-all ${
                          isActive
                            ? `${palette.active} ring-2 ring-[#9BA8D8]/60 scale-[1.01]`
                            : palette.idle
                        }`}
                      >
                        <span>{cat}</span>
                        <CategoryLineIcon category={cat} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* CONEJITO ROSA ASOMANDO EN LA ESQUINA INFERIOR IZQUIERDA */}
              <div className="absolute -bottom-5 -left-6 z-20 pointer-events-none">
                <PeekBunnySvg />
              </div>
            </div>

            {/* BOTÓN DROPS VIP */}
            <button
              type="button"
              onClick={() => onToggleVip?.()}
              className={`w-full rounded-full py-3.5 px-5 font-extrabold text-xs uppercase flex items-center justify-center gap-2 transition-all shadow-[0_8px_20px_rgba(234,115,98,0.28)] ${
                vipOnly
                  ? 'bg-[#F59E0B] text-white ring-2 ring-white'
                  : 'bg-[#EA7362] text-white hover:bg-[#DC5A47]'
              }`}
            >
              <span>{vipOnly ? 'VIENDO SOLO DROPS VIP' : 'FILTRAR DROPS VIP'}</span>
              <Star size={14} className="fill-yellow-300 text-yellow-300" />
            </button>

            {/* PRESUPUESTO */}
            <div className="kawaii-card-surface p-5">
              <div className="flex justify-between items-center mb-4">
                <label
                  htmlFor="price-range"
                  className="font-extrabold text-xs uppercase text-[#1E2235] tracking-wide"
                >
                  PRESUPUESTO
                </label>
                <span className="bg-[#82A6D8] text-white px-3 py-0.5 rounded-full font-extrabold text-xs shadow-sm">
                  S/ {precioMaximo}
                </span>
              </div>
              <input
                id="price-range"
                type="range"
                min="15"
                max={PRECIO_LIMITE_MAX}
                step="5"
                value={precioMaximo}
                onChange={(e) => setPrecioMaximo(Number(e.target.value))}
                className="w-full h-2.5 bg-[#E2E8F0] rounded-full appearance-none cursor-pointer accent-[#EA7362]"
              />
              <div className="flex justify-between mt-2.5 font-bold text-[11px] uppercase text-[#64748B]">
                <span>S/ 15</span>
                <span>S/ 200</span>
              </div>
            </div>
          </div>
        </aside>

        {/* ÁREA PRINCIPAL DE CATÁLOGO */}
        <div className="flex-1 min-w-0 relative">
          {/* BARRA SUPERIOR DE ESTADO CON SUTIL TOQUE NUBE Y DESTELLOS */}
          <Motion.div
            animate={
              isHighlighted
                ? { scale: [1, 1.015, 1] }
                : {}
            }
            transition={{ duration: 0.55 }}
            className="relative mb-6"
          >
            {/* Ondas pastel sutiles arriba de la barra */}
            <div
              aria-hidden="true"
              className="hidden sm:flex items-end gap-2 px-10 -mb-2.5 pointer-events-none relative z-0"
            >
              <span className="w-12 h-5 rounded-t-full bg-white/90 border-t border-x border-[#9BA8D8]/60" />
              <span className="w-16 h-6 rounded-t-full bg-pink-100/80 border-t border-x border-[#9BA8D8]/60" />
              <span className="text-sky-300 text-xs mb-1">✦</span>
              <span className="w-14 h-5 rounded-t-full bg-sky-100/80 border-t border-x border-[#9BA8D8]/60" />
              <span className="text-pink-300 text-xs mb-1 ml-auto">✦</span>
              <span className="w-14 h-5 rounded-t-full bg-white/90 border-t border-x border-[#9BA8D8]/60" />
            </div>

            <div className="relative z-10 kawaii-card-surface px-4 sm:px-5 py-3 flex flex-wrap justify-between items-center gap-3">
              <div className="flex items-center gap-2.5">
                <span className="bg-[#6EE7B7] w-3 h-3 rounded-full border border-[#10B981] shrink-0" />
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm sm:text-base font-extrabold uppercase text-[#1E2235] leading-none">
                    {activeCategory}{' '}
                    <span className="text-[#EA7362]">({productosFiltrados.length} ITEMS)</span>
                  </h3>
                  {vipOnly && (
                    <span className="bg-[#FEF08A] text-[#5C4033] text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-[#F59E0B]/50 uppercase">
                      Solo Drops VIP
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <div className="hidden sm:flex items-center gap-1.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-full px-3.5 py-1.5">
                  <ArrowUpDown size={13} className="text-[#64748B]" />
                  <select
                    aria-label="Ordenar productos"
                    value={orden}
                    onChange={(e) => setOrden(e.target.value)}
                    className="bg-transparent font-extrabold text-[11px] uppercase text-[#1E2235] outline-none cursor-pointer"
                  >
                    <option value="featured">Destacados</option>
                    <option value="price-asc">Precio: menor a mayor</option>
                    <option value="price-desc">Precio: mayor a menor</option>
                  </select>
                </div>

                {hayFiltrosActivos && (
                  <button
                    type="button"
                    onClick={limpiarFiltros}
                    className="bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] px-3 py-1.5 rounded-full font-extrabold uppercase text-[11px] flex items-center gap-1 hover:bg-[#DC2626] hover:text-white transition-colors"
                  >
                    <RefreshCcw size={12} /> Limpiar
                  </button>
                )}
              </div>
            </div>
          </Motion.div>

          {/* GRILLA DE 3 COLUMNAS CON PANDITA Y OSITO AMBIENTALES EN BORDES EXTERIORES */}
          <div className="relative">
            {/* Pandita asomando arriba a la derecha de la 3.ª tarjeta */}
            <div className="hidden xl:block absolute top-1 -right-9 z-0 pointer-events-none">
              <PeekPandaSvg />
            </div>

            {/* Osito café asomando abajo a la derecha del grid */}
            <div className="hidden xl:block absolute bottom-10 -right-9 z-0 pointer-events-none">
              <PeekTeddySvg />
            </div>

            <Motion.div
              layout
              className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5 items-stretch"
            >
              <AnimatePresence mode="popLayout">
                {productosFiltrados.map((producto) => (
                  <Motion.div
                    layout
                    key={producto.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="h-full"
                  >
                    <ProductCard
                      product={producto}
                      onAdd={onAddToCart}
                      onInspect={setSelectedProduct}
                    />
                  </Motion.div>
                ))}
              </AnimatePresence>
            </Motion.div>
          </div>

          {productosFiltrados.length === 0 && (
            <div className="kawaii-card-surface p-12 text-center mt-4">
              <p className="font-extrabold text-lg sm:text-xl text-[#1E2235] uppercase mb-3">
                No encontramos productos con esos filtros
              </p>
              <button
                type="button"
                onClick={limpiarFiltros}
                className="bg-[#EA7362] text-white px-6 py-2.5 rounded-full font-extrabold uppercase text-xs hover:bg-[#DC5A47] transition-colors shadow-sm"
              >
                Ver todo el catálogo
              </button>
            </div>
          )}
        </div>
      </div>

      {/* MODAL DE VISTA RÁPIDA DE PRODUCTO */}
      <AnimatePresence>
        {selectedProduct && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-[2100] bg-[#1E2235]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <Motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProduct.name}
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#1E2235] border-[1.5px] border-[#9BA8D8] rounded-[24px] shadow-[0_24px_60px_rgba(30,34,53,0.28)] max-w-2xl w-full grid grid-cols-1 sm:grid-cols-2 overflow-hidden relative"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Cerrar vista rápida"
                className="absolute top-3 right-3 z-20 bg-[#1E2235] text-white p-2 rounded-full hover:bg-[#EA7362] transition-colors"
              >
                <X size={16} />
              </button>

              <div className="bg-[#F8FAFC] border-b sm:border-b-0 sm:border-r border-[#E2E8F0] p-6 flex items-center justify-center">
                <img
                  src={selectedProduct.img}
                  alt={selectedProduct.name}
                  className="w-full max-h-64 object-contain"
                />
              </div>

              <div className="p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-[#EA7362] text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                      {selectedProduct.category}
                    </span>
                    <span className="text-[11px] font-bold uppercase text-[#64748B]">
                      {selectedProduct.origin}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold uppercase leading-tight mb-2 text-[#1E2235]">
                    {selectedProduct.name}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs font-bold mb-3 text-[#1E2235]">
                    <Star size={14} className="fill-yellow-400 text-amber-500" />
                    <span>{selectedProduct.rating.toFixed(1)}</span>
                    <span className="text-[#94A3B8]">({selectedProduct.reviews} reseñas)</span>
                  </div>

                  <p className="text-xs font-medium text-[#475569] leading-relaxed mb-4">
                    {selectedProduct.desc}
                  </p>

                  <div className="space-y-1.5 text-[11px] font-bold uppercase text-[#475569]">
                    <div className="flex items-center gap-2">
                      <ShieldCheck size={14} className="text-emerald-600" />
                      <span>Producto sellado 100% original</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck size={14} className="text-[#EA7362]" />
                      <span>Envío express a Lima y provincias</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                  <div>
                    {selectedProduct.oldPrice > selectedProduct.price && (
                      <span className="text-xs font-semibold line-through text-[#94A3B8] block">
                        S/ {selectedProduct.oldPrice.toFixed(2)}
                      </span>
                    )}
                    <span className="text-3xl font-extrabold text-[#1E2235]">
                      S/ {selectedProduct.price.toFixed(2)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(selectedProduct);
                      onAddToCart?.(selectedProduct.name);
                      setSelectedProduct(null);
                    }}
                    className="bg-[#EA7362] text-white px-5 py-3 rounded-full font-extrabold uppercase text-xs flex items-center gap-1.5 shadow-sm hover:bg-[#DC5A47] transition-colors"
                  >
                    <Plus size={15} strokeWidth={3} /> Añadir ahora
                  </button>
                </div>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProductGrid;
