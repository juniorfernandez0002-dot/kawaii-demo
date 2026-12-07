import React from 'react';
import { Check, Eye } from 'lucide-react';
import useCartStore from '../../store/useCartStore';

const TAG_STYLES = {
  'SPICY HOT': 'bg-[#DC2626] text-white',
  'K-POP VIP': 'bg-[#7C3AED] text-white',
  'TOP DRINK': 'bg-[#F59E0B] text-white',
  'LIMITED DROP': 'bg-[#6D28D9] text-white',
  OFICIAL: 'bg-[#9333EA] text-white',
  'NEW DROP': 'bg-[#059669] text-white',
  KAWAII: 'bg-[#EC4899] text-white',
  'ULTRA SOFT': 'bg-[#0EA5E9] text-white',
  IMPORTED: 'bg-[#EA580C] text-white',
  'SWEET SALE': 'bg-[#2563EB] text-white',
};

const ProductCard = ({ product, onAdd, onInspect }) => {
  const { id, name, price, oldPrice, img, tag, category, origin, stock } = product;
  const addToCart = useCartStore((state) => state.addToCart);
  const cartQty = useCartStore(
    (state) => state.cart.find((item) => item.id === id || item.name === name)?.quantity || 0
  );

  const discountPct =
    oldPrice && oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

  const badgeClass = TAG_STYLES[tag] || 'bg-[#EA7362] text-white';
  const useBluePill = category === 'K-POP' || id === 7;

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(product);
    if (onAdd) onAdd(name);
  };

  return (
    <article
      onClick={() => onInspect?.(product)}
      className="h-full group relative bg-white border-[1.5px] border-[#9BA8D8] rounded-[24px] p-3.5 sm:p-4 shadow-[0_8px_24px_rgba(30,34,53,0.08)] hover:shadow-[0_14px_30px_rgba(30,34,53,0.14)] hover:-translate-y-1 transition-all flex flex-col justify-between cursor-pointer"
    >
      {tag && (
        <span
          className={`absolute -top-2.5 left-3.5 ${badgeClass} font-extrabold text-[10px] px-3 py-1 rounded-full uppercase z-10 shadow-sm tracking-wide`}
        >
          {tag}
        </span>
      )}

      {discountPct > 0 && (
        <span className="absolute -top-2.5 right-3.5 bg-[#FDE047] text-[#1E2235] border border-[#EAB308] font-extrabold text-[10px] px-2.5 py-0.5 rounded-full z-10 shadow-sm">
          -{discountPct}%
        </span>
      )}

      <div>
        <div className="relative aspect-square mb-3.5 overflow-hidden bg-[#F8FAFC] border border-[#E2E8F0] rounded-[16px]">
          <img
            src={img}
            alt={name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain p-2.5 sm:p-3 group-hover:scale-105 transition-transform duration-300"
          />
          {stock <= 6 && (
            <span className="absolute bottom-2 left-2 bg-[#EF4444] text-white px-2.5 py-0.5 text-[9px] font-extrabold uppercase rounded-full shadow-sm">
              Últimas {stock} u.
            </span>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect?.(product);
            }}
            aria-label={`Ver detalles de ${name}`}
            className="hidden sm:flex opacity-0 group-hover:opacity-100 absolute bottom-2 right-2 bg-[#1E2235]/90 text-white px-2.5 py-1 text-[10px] font-bold uppercase items-center gap-1 rounded-full transition-opacity"
          >
            <Eye size={12} /> Ver
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
          <span>{category}</span>
          <span>{origin}</span>
        </div>

        <h3 className="font-extrabold text-xs sm:text-sm uppercase leading-snug text-[#1E2235] line-clamp-2 min-h-[2.6em]">
          {name}
        </h3>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex items-end justify-between gap-1.5 sm:gap-2">
        <div className="flex flex-col leading-none min-w-0">
          <span className="text-[11px] font-semibold text-[#94A3B8] line-through mb-1 min-h-[14px] whitespace-nowrap">
            {oldPrice > price ? `S/ ${oldPrice.toFixed(2)}` : ''}
          </span>
          <span className="text-[14px] sm:text-[21px] font-extrabold text-[#1E2235] tracking-tight whitespace-nowrap">
            S/ {price.toFixed(2)}
          </span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Agregar ${name} al carrito`}
          className={`shrink-0 whitespace-nowrap flex items-center gap-1 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full active:scale-95 transition-all font-extrabold text-[10px] sm:text-[11px] uppercase shadow-sm ${
            cartQty > 0 && useBluePill
              ? 'bg-[#82A6D8] text-white hover:bg-[#6A91C9]'
              : 'bg-[#EA7362] text-white hover:bg-[#DC5A47]'
          }`}
        >
          {cartQty > 0 ? (
            <>
              <Check size={13} strokeWidth={3.5} />
              <span>{cartQty}</span>
            </>
          ) : (
            <span>Agregar</span>
          )}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
