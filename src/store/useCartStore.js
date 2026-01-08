import { create } from 'zustand';

const useCartStore = create((set) => ({
  cart: [],
  
  addToCart: (product) => set((state) => {
    // Buscamos por nombre para unificar productos de cualquier página
    const existingItem = state.cart.find((item) => item.name === product.name);
    
    if (existingItem) {
      return {
        cart: state.cart.map((item) =>
          item.name === product.name 
            ? { ...item, quantity: (item.quantity || 1) + 1 } 
            : item
        ),
      };
    }
    // Si es nuevo, lo agregamos al array global
    return { cart: [...state.cart, { ...product, quantity: 1 }] };
  }),

  // Corregido: recibe 'name' para filtrar correctamente
  removeFromCart: (name) => set((state) => ({
    cart: state.cart.filter((item) => item.name !== name),
  })),

  clearCart: () => set({ cart: [] }),
}));

export default useCartStore;