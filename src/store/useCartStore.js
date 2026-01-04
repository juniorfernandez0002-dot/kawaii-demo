import { create } from 'zustand';

const useCartStore = create((set) => ({
  cart: [],
  
  // Función para añadir productos
  addToCart: (product) => set((state) => {
    const existingItem = state.cart.find((item) => item.name === product.name);
    if (existingItem) {
      return {
        cart: state.cart.map((item) =>
          item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item
        ),
      };
    }
    return { cart: [...state.cart, { ...product, quantity: 1 }] };
  }),

  // Función para eliminar productos
  removeFromCart: (name) => set((state) => ({
    cart: state.cart.filter((item) => item.name !== name),
  })),

  // Función para vaciar carrito
  clearCart: () => set({ cart: [] }),
}));

export default useCartStore;