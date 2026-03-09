import { create } from 'zustand';

export interface CartItem {
  cartId: string; // Unique ID for this specific order entry
  id: string;     // The menu item ID
  name: string;
  price: number;
  quantity: number;
  extras: { name: string; price: number }[];
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (cartId: string) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (newItem) => set((state) => ({ items: [...state.items, newItem] })),
  removeItem: (cartId) => set((state) => ({ 
    items: state.items.filter((i) => i.cartId !== cartId) 
  })),
  clearCart: () => set({ items: [] }),
  getTotal: () => {
    const { items } = get();
    return items.reduce((total, item) => {
      const extrasCost = item.extras.reduce((sum, e) => sum + e.price, 0);
      return total + (item.price + extrasCost) * item.quantity;
    }, 0);
  },
}));