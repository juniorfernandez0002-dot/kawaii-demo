import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import useCartStore from '../../store/useCartStore';
import {
  PeekPandaSvg,
  PeekTeddySvg,
  PastelBowSvg,
  PastelFlowerSvg,
  PastelStarSvg,
} from '../ui/KawaiiAccents';

const FREE_SHIPPING_THRESHOLD = 120;

const STEPPER_GRADIENTS = [
  'linear-gradient(90deg, #D9E2FB 0%, #ECEEFF 50%, #FDE2DF 100%)',
  'linear-gradient(90deg, #D5F2E3 0%, #E7F9F0 55%, #D9E2FB 100%)',
  'linear-gradient(90deg, #D9E2FB 0%, #EDE9FE 50%, #FCE1EC 100%)',
];

const TRASH_STYLES = [
  'bg-gradient-to-b from-[#FF9280] to-[#EA6352] shadow-[0_3px_8px_rgba(234,99,82,0.35)]',
  'bg-gradient-to-b from-[#DDD6FE] to-[#B794F4] shadow-[0_3px_8px_rgba(167,139,250,0.35)]',
  'bg-gradient-to-b from-[#FBB6CE] to-[#EC6D8E] shadow-[0_3px_8px_rgba(236,109,142,0.35)]',
];

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCartStore();
  const [step, setStep] = useState('cart'); // 'cart' | 'checkout' | 'success'
  const [customerName, setCustomerName] = useState('');
  const [city, setCity] = useState('Lima Metropolitana');
  const [paymentMethod, setPaymentMethod] = useState('Yape / Plin');
  const [orderCode, setOrderCode] = useState('');

  const subtotal = cart.reduce(
    (acc, item) => acc + Number(item.price) * (item.quantity || 1),
    0
  );
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 12;
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleClose = () => {
    setStep('cart');
    onClose();
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    const randomCode = `KW-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderCode(randomCode);
    clearCart();
    setStep('success');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Fondo pastel difuminado sobre la tienda */}
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#9BA8D8]/40 backdrop-blur-md z-[2000]"
          />

          <Motion.aside
            aria-label="Tu bolsa de compras"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 h-full z-[2001] w-full sm:w-[440px]"
          >
            {/* Mascotas ambientales asomando por el borde exterior izquierdo en desktop */}
            <div className="hidden sm:block absolute -left-11 top-36 z-20 pointer-events-none -rotate-12 drop-shadow-[0_6px_12px_rgba(30,34,53,0.16)]">
              <span
                aria-hidden="true"
                className="absolute -top-3 left-2 text-[#FDA4AF] text-sm select-none"
              >
                ♥
              </span>
              <PeekPandaSvg />
            </div>
            <div className="hidden sm:block absolute -left-11 bottom-32 z-20 pointer-events-none rotate-6 drop-shadow-[0_6px_12px_rgba(30,34,53,0.16)]">
              <PeekTeddySvg />
            </div>

            {/* Contenedor principal del drawer con gradiente lavanda-blanco */}
            <div
              className="relative h-full w-full flex flex-col sm:rounded-l-[32px] border-l-[1.5px] border-[#B4C0EC] shadow-[-16px_0_48px_rgba(30,34,53,0.18)] overflow-hidden text-[#1E2235]"
              style={{
                background: 'linear-gradient(180deg, #E3E8FC 0%, #EEF2FE 58%, #FFFFFF 100%)',
              }}
            >
              {/* Destellos sutiles decorativos */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-20 text-[#FBBF24] text-sm opacity-90 z-10"
              >
                ✦
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-28 right-6 text-white text-xs opacity-90 z-10"
              >
                ✦
              </span>

              {/* CABECERA CON NUBE BLANCA + BOTÓN CERRAR CORAL */}
              <div className="relative px-5 pt-4 pb-3 flex items-center justify-between z-20">
                <div className="relative flex items-center gap-3">
                  {/* Silueta de nube blanca detrás del título en modo carrito */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-x-3 -top-2 -bottom-1.5 bg-white/95 rounded-full border border-white shadow-[0_6px_20px_rgba(148,163,216,0.28)] pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -top-3.5 left-6 w-12 h-6 bg-white/95 rounded-full pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -top-3 left-16 w-14 h-7 bg-white/95 rounded-full pointer-events-none"
                  />

                  <div className="relative z-10 flex items-center gap-3 pl-1 pr-3 py-1">
                    {step === 'checkout' ? (
                      <button
                        type="button"
                        onClick={() => setStep('cart')}
                        aria-label="Volver a la bolsa"
                        className="w-9 h-9 rounded-full bg-[#EEF2FE] border border-[#B4C0EC] text-[#1E2235] flex items-center justify-center hover:bg-[#EA7362] hover:text-white hover:border-[#EA7362] transition-colors cursor-pointer"
                      >
                        <ArrowLeft size={17} strokeWidth={2.5} />
                      </button>
                    ) : (
                      <div className="w-9 h-9 rounded-2xl bg-[#EEF2FE] border border-[#C7D2FE] flex items-center justify-center text-[#1E2235]">
                        <ShoppingBag size={19} strokeWidth={2.3} />
                      </div>
                    )}

                    <div>
                      <h2 className="font-extrabold text-lg sm:text-xl tracking-tight text-[#1E2235] uppercase leading-none">
                        {step === 'checkout'
                          ? 'CHECKOUT RÁPIDO'
                          : step === 'success'
                            ? '¡PEDIDO CONFIRMADO!'
                            : 'TU BOLSA'}
                      </h2>
                      <p className="text-[10px] font-bold text-[#64748B] tracking-[1.2px] uppercase mt-1">
                        KAWAII DROP PERÚ
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Cerrar bolsa"
                  className="relative z-10 w-10 h-10 rounded-2xl bg-gradient-to-b from-[#FF8C7A] to-[#F25C4D] border-2 border-white/85 text-white flex items-center justify-center shadow-[0_5px_12px_rgba(234,115,98,0.4),inset_0_2px_4px_rgba(255,255,255,0.55)] hover:brightness-105 active:scale-95 transition-all cursor-pointer"
                >
                  <X size={19} strokeWidth={3} />
                </button>
              </div>

              {/* BARRA DE PROGRESO ENVÍO GRATIS EN FORMA DE NUBE CORAL */}
              {step === 'cart' && (
                <div className="px-5 pt-1 pb-3.5 relative z-20">
                  <div className="flex justify-between items-center text-[11px] font-extrabold text-[#1E2235] uppercase tracking-tight mb-2">
                    <span>
                      {remainingForFreeShipping === 0 && subtotal > 0
                        ? '¡ENVÍO EXPRESS GRATIS DESBLOQUEADO!'
                        : `TE FALTAN S/ ${remainingForFreeShipping.toFixed(2)} PARA ENVÍO GRATIS`}
                    </span>
                    <span className="tabular-nums">{Math.round(progressPct)}%</span>
                  </div>

                  <div className="relative w-full h-6 rounded-full bg-white/80 border-[1.5px] border-[#B4C0EC] p-0.5 shadow-inner overflow-hidden">
                    <div
                      className="relative h-full rounded-full transition-all duration-300 overflow-hidden"
                      style={{
                        width: `${subtotal > 0 ? Math.max(progressPct, 12) : 0}%`,
                        background:
                          'linear-gradient(180deg, #FF9E80 0%, #EA684C 60%, #DC4E34 100%)',
                        boxShadow:
                          'inset 0 2px 5px rgba(255,255,255,0.65), 0 2px 8px rgba(234,104,76,0.35)',
                      }}
                    >
                      {/* Brillo especular suave sobre la barra coral */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-2 top-0.5 h-2 rounded-full pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 100%)',
                        }}
                      />
                      {/* Estrellitas brillantes sutiles sobre la barra */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-around px-3 text-[9px] text-[#FEF3C7]/90 pointer-events-none select-none"
                      >
                        <span>✦</span>
                        <span>✦</span>
                        <span>✦</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* CONTENIDO CENTRAL */}
              <div className="flex-1 overflow-y-auto px-5 py-2 flex flex-col gap-3.5 relative z-20">
                {step === 'success' ? (
                  <div className="m-auto bg-white rounded-[22px] border-[1.5px] border-[#B4C0EC] p-6 shadow-[0_12px_30px_rgba(30,34,53,0.1)] text-center space-y-4">
                    <CheckCircle2 size={54} className="mx-auto text-emerald-500" />
                    <div>
                      <span className="inline-block bg-[#FEF3C7] border border-[#FCD34D] text-[#1E2235] rounded-full px-3.5 py-1 font-extrabold text-xs uppercase mb-2">
                        Orden {orderCode}
                      </span>
                      <h3 className="font-extrabold text-2xl text-[#1E2235] uppercase leading-tight">
                        ¡Gracias{customerName ? `, ${customerName}` : ''}!
                      </h3>
                      <p className="text-xs font-medium text-[#64748B] mt-2 leading-relaxed">
                        Tu pedido para <strong>{city}</strong> con pago vía{' '}
                        <strong>{paymentMethod}</strong> quedó reservado. ¡Preparamos tus
                        stickers de regalo!
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="w-full rounded-full bg-gradient-to-b from-[#FF8B73] to-[#EA6352] text-white py-3.5 font-extrabold text-sm uppercase tracking-wide shadow-[0_5px_0_#D14B3B,0_8px_18px_rgba(234,99,82,0.3)] hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer"
                    >
                      Seguir explorando
                    </button>
                  </div>
                ) : step === 'checkout' ? (
                  <form
                    id="kawaii-checkout-form"
                    onSubmit={handleConfirmOrder}
                    className="space-y-4 pb-2"
                  >
                    <div className="bg-white rounded-[20px] border-[1.5px] border-[#B4C0EC] p-4 shadow-[0_6px_20px_rgba(148,163,216,0.16)] space-y-3.5">
                      <div>
                        <label className="block font-bold text-xs uppercase text-[#475569] mb-1.5">
                          Nombre completo
                        </label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Ej. Valeria Mendoza"
                          className="w-full bg-[#F8FAFF] border-[1.5px] border-[#CBD5F5] rounded-xl p-2.5 text-sm font-semibold text-[#1E2235] outline-none focus:border-[#82A6D8]"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-xs uppercase text-[#475569] mb-1.5">
                          Ciudad / Distrito de envío
                        </label>
                        <select
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full bg-[#F8FAFF] border-[1.5px] border-[#CBD5F5] rounded-xl p-2.5 text-sm font-semibold text-[#1E2235] outline-none focus:border-[#82A6D8]"
                        >
                          <option>Lima Metropolitana</option>
                          <option>Callao</option>
                          <option>Huancayo / Junín</option>
                          <option>Arequipa</option>
                          <option>Trujillo / Chiclayo</option>
                          <option>Cusco</option>
                        </select>
                      </div>
                      <div>
                        <span className="block font-bold text-xs uppercase text-[#475569] mb-1.5">
                          Método de pago
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {['Yape / Plin', 'Tarjeta', 'Contraentrega'].map((method) => (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setPaymentMethod(method)}
                              className={`py-2 px-2 rounded-full border-[1.5px] font-extrabold text-[10px] uppercase transition-all cursor-pointer ${
                                paymentMethod === method
                                  ? 'bg-[#EA7362] border-[#EA7362] text-white shadow-sm'
                                  : 'bg-[#F8FAFF] border-[#CBD5F5] text-[#475569] hover:border-[#9BA8D8]'
                              }`}
                            >
                              {method}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-[20px] border-[1.5px] border-[#B4C0EC] p-4 shadow-[0_6px_20px_rgba(148,163,216,0.16)] text-xs font-bold space-y-2 text-[#475569]">
                      <div className="flex justify-between">
                        <span>
                          Subtotal ({cart.reduce((a, b) => a + (b.quantity || 1), 0)} items)
                        </span>
                        <span className="text-[#1E2235]">S/ {subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Envío</span>
                        <span className={shippingCost === 0 ? 'text-emerald-600 font-extrabold' : 'text-[#1E2235]'}>
                          {shippingCost === 0 ? 'GRATIS' : `S/ ${shippingCost.toFixed(2)}`}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2.5 border-t border-[#E2E8F0] text-base font-extrabold text-[#1E2235]">
                        <span>TOTAL A PAGAR</span>
                        <span className="text-[#EA7362]">S/ {total.toFixed(2)}</span>
                      </div>
                    </div>
                  </form>
                ) : cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center px-6 py-10 space-y-3">
                    <div className="w-16 h-16 rounded-full bg-white border-[1.5px] border-[#B4C0EC] shadow-sm flex items-center justify-center">
                      <Sparkles size={30} className="text-[#EA7362]" />
                    </div>
                    <p className="font-extrabold text-lg uppercase text-[#1E2235]">
                      Tu bolsa está vacía
                    </p>
                    <p className="text-xs font-medium text-[#64748B] max-w-[260px]">
                      Agrega snacks coreanos, bebidas boba o merch K-Pop para armar tu drop.
                    </p>
                  </div>
                ) : (
                  cart.map((item, idx) => {
                    const qty = item.quantity || 1;
                    const variant = idx % 3;
                    const discountPct =
                      item.oldPrice && Number(item.oldPrice) > Number(item.price)
                        ? Math.round(
                            ((Number(item.oldPrice) - Number(item.price)) /
                              Number(item.oldPrice)) *
                              100
                          )
                        : 0;

                    return (
                      <Motion.div
                        layout
                        key={item.id ?? item.name}
                        className="relative bg-white rounded-[18px] border-[1.5px] border-[#B4C0EC] p-3.5 shadow-[0_6px_18px_rgba(148,163,216,0.18)] flex gap-3.5 items-center"
                      >
                        {/* Acentos kawaii sutiles por tarjeta */}
                        {variant === 0 && discountPct > 0 && (
                          <span className="absolute -top-2.5 right-3 bg-[#E0F2FE] border border-[#93C5FD] text-[#1E2235] rounded-full px-2.5 py-0.5 text-[10px] font-extrabold shadow-sm pointer-events-none">
                            -{discountPct}%
                          </span>
                        )}
                        {variant === 1 && (
                          <div className="absolute -top-3 -left-2 pointer-events-none">
                            <PastelBowSvg />
                          </div>
                        )}
                        {variant === 2 && (
                          <div className="absolute -top-3 -left-2 pointer-events-none">
                            <PastelStarSvg />
                          </div>
                        )}

                        {/* Miniatura del producto */}
                        <div className="w-[72px] h-[72px] rounded-2xl bg-[#F8FAFF] border border-[#E2E8F8] p-1.5 shrink-0 flex items-center justify-center">
                          <img
                            src={item.img}
                            alt={item.name}
                            className="w-full h-full object-contain"
                          />
                        </div>

                        {/* Título, precio coral, stepper pastel y papelera */}
                        <div className="flex flex-col justify-between flex-1 min-w-0">
                          <div>
                            <h3 className="font-extrabold text-[12px] sm:text-[13px] text-[#1E2235] uppercase leading-snug line-clamp-2 pr-4">
                              {item.name}
                            </h3>
                            <p className="text-[#EA7362] font-extrabold text-[15px] sm:text-base leading-none mt-1 tabular-nums">
                              S/ {(Number(item.price) * qty).toFixed(2)}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-2.5">
                            <div
                              className="inline-flex items-center rounded-full border border-[#B4C0EC]/80 shadow-inner px-1 py-0.5"
                              style={{ background: STEPPER_GRADIENTS[variant] }}
                            >
                              <button
                                type="button"
                                aria-label={`Disminuir cantidad de ${item.name}`}
                                onClick={() => updateQuantity(item.id ?? item.name, -1)}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-[#1E2235] hover:bg-white/70 transition-colors cursor-pointer"
                              >
                                <Minus size={12} strokeWidth={2.8} />
                              </button>
                              <span className="px-2.5 text-xs font-extrabold text-[#1E2235] tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Aumentar cantidad de ${item.name}`}
                                onClick={() => updateQuantity(item.id ?? item.name, 1)}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-[#1E2235] hover:bg-white/70 transition-colors cursor-pointer"
                              >
                                <Plus size={12} strokeWidth={2.8} />
                              </button>
                            </div>

                            <div className="relative">
                              {variant === 1 ? (
                                <div className="absolute -top-2.5 -left-2.5 pointer-events-none z-10">
                                  <PastelFlowerSvg />
                                </div>
                              ) : (
                                <span
                                  aria-hidden="true"
                                  className="absolute -top-1.5 -left-1.5 text-[#FDA4AF] text-[10px] pointer-events-none select-none"
                                >
                                  ♥
                                </span>
                              )}
                              <button
                                type="button"
                                aria-label={`Eliminar ${item.name} de la bolsa`}
                                onClick={() => removeFromCart(item.id ?? item.name)}
                                className={`w-8 h-8 rounded-xl border border-white/80 text-white flex items-center justify-center hover:brightness-105 active:scale-95 transition-all cursor-pointer ${TRASH_STYLES[variant]}`}
                              >
                                <Trash2 size={14} strokeWidth={2.5} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </Motion.div>
                    );
                  })
                )}
              </div>

              {/* FOOTER BLANCO CON TOTAL CORAL Y CTA PÍLDORA */}
              {step !== 'success' && (
                <div className="relative z-20 px-5 pt-4 pb-5 bg-white/95 border-t-[1.5px] border-[#D8E0F8]">
                  {step === 'cart' && cart.length > 0 && (
                    <div className="flex justify-between items-end mb-3.5">
                      <button
                        type="button"
                        onClick={clearCart}
                        className="text-[11px] font-bold uppercase underline text-[#64748B] hover:text-[#EA7362] transition-colors cursor-pointer"
                      >
                        VACIAR BOLSA
                      </button>
                      <div className="text-right">
                        <span className="text-[10px] font-bold uppercase text-[#64748B] block tracking-wide">
                          SUBTOTAL {shippingCost === 0 ? '· ENVÍO GRATIS' : '+ ENVÍO S/ 12.00'}
                        </span>
                        <span className="text-2xl sm:text-[28px] font-extrabold text-[#EA7362] leading-none tracking-tight tabular-nums">
                          S/ {total.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )}

                  {step === 'cart' ? (
                    <button
                      type="button"
                      disabled={cart.length === 0}
                      onClick={() => setStep('checkout')}
                      className="w-full rounded-full bg-gradient-to-b from-[#FF8B73] to-[#EA6352] border-2 border-[#FFD2C4]/70 text-white py-3.5 font-extrabold text-base sm:text-lg uppercase tracking-wide shadow-[0_6px_0_#D14B3B,0_10px_22px_rgba(234,99,82,0.32),inset_0_2px_6px_rgba(255,255,255,0.45)] hover:brightness-105 active:translate-y-1 active:shadow-[0_2px_0_#D14B3B] transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:active:translate-y-0"
                    >
                      FINALIZAR COMPRA
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="kawaii-checkout-form"
                      className="w-full rounded-full bg-gradient-to-b from-[#FF8B73] to-[#EA6352] border-2 border-[#FFD2C4]/70 text-white py-3.5 font-extrabold text-base sm:text-lg uppercase tracking-wide shadow-[0_6px_0_#D14B3B,0_10px_22px_rgba(234,99,82,0.32),inset_0_2px_6px_rgba(255,255,255,0.45)] hover:brightness-105 active:translate-y-1 active:shadow-[0_2px_0_#D14B3B] transition-all cursor-pointer"
                    >
                      CONFIRMAR PEDIDO · S/ {total.toFixed(2)}
                    </button>
                  )}

                  <p className="text-[10px] font-bold text-center mt-3.5 text-[#64748B] uppercase tracking-[1.4px]">
                    PAGOS SEGUROS · ENVÍOS NACIONALES
                  </p>
                </div>
              )}
            </div>
          </Motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
