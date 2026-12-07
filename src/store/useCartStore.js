import { create } from 'zustand';

const STORAGE_KEY = 'kawaii_shop_cart_v1';

const loadInitialCart = () => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveCart = (cart) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Silencioso en modo privado/cuota llena
  }
};

const matchesProduct = (item, identifier) =>
  item.id === identifier || item.name === identifier;

const useCartStore = create((set) => ({
  cart: loadInitialCart(),

  addToCart: (product) =>
    set((state) => {
      const existing = state.cart.find(
        (item) => item.id === product.id || item.name === product.name
      );
      const nextCart = existing
        ? state.cart.map((item) =>
            item.id === product.id || item.name === product.name
              ? { ...item, quantity: (item.quantity || 1) + 1 }
              : item
          )
        : [...state.cart, { ...product, quantity: 1 }];
      saveCart(nextCart);
      return { cart: nextCart };
    }),

  updateQuantity: (identifier, delta) =>
    set((state) => {
      const nextCart = state.cart
        .map((item) =>
          matchesProduct(item, identifier)
            ? { ...item, quantity: (item.quantity || 1) + delta }
            : item
        )
        .filter((item) => (item.quantity || 1) > 0);
      saveCart(nextCart);
      return { cart: nextCart };
    }),

  removeFromCart: (identifier) =>
    set((state) => {
      const nextCart = state.cart.filter(
        (item) => !matchesProduct(item, identifier)
      );
      saveCart(nextCart);
      return { cart: nextCart };
    }),

  clearCart: () => {
    saveCart([]);
    set({ cart: [] });
  },
}));

export default useCartStore;
