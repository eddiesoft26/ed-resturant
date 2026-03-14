import { create } from 'zustand';

export interface CartItem {
  cartId: string; // Unique combination of ID + selected extras
  id: string;     
  name: string;
  price: number;
  selectedExtras: { name: string; price: number }[];
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addToCart: (item: any, selectedExtras: { name: string; price: number }[]) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, delta: number) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addToCart: (item, selectedExtras) => set((state) => {
    // 1. Create a unique CartID by sorting and joining extra names
    // This ensures that "Jollof + Beef" is a different entry than "Jollof + Chicken"
    const extrasKey = selectedExtras.map(e => e.name).sort().join("|");
    const cartId = `${item.id}-${extrasKey}`;

    const existingItem = state.items.find((i) => i.cartId === cartId);

    if (existingItem) {
      return {
        items: state.items.map((i) =>
          i.cartId === cartId ? { ...i, quantity: i.quantity + 1 } : i
        ),
      };
    }

    return {
      items: [...state.items, { 
        cartId, 
        id: item.id, 
        name: item.name, 
        price: item.price, 
        selectedExtras, 
        quantity: 1 
      }],
    };
  }),

  removeFromCart: (cartId) => set((state) => ({
    items: state.items.filter((i) => i.cartId !== cartId),
  })),

  updateQuantity: (cartId, delta) => set((state) => ({
    items: state.items.map((i) => 
      i.cartId === cartId 
        ? { ...i, quantity: Math.max(1, i.quantity + delta) } 
        : i
    )
  })),

  clearCart: () => set({ items: [] }),

  getTotal: () => {
    const { items } = get();
    return items.reduce((total, item) => {
      // 2. ONLY calculate the cost of SELECTED extras
      const extrasCost = item.selectedExtras.reduce((sum, e) => sum + e.price, 0);
      return total + (item.price + extrasCost) * item.quantity;
    }, 0);
  },
}));