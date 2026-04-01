import { create } from 'zustand';

type Product = {
  id: string;
  title: string;
  price: number;
  image: string;
  brand?: string;
  tags?: string[];
  description?: string;
  rating?: any;
  reviews?: [];
};

type CartItem = Product & {
  quantity: number;
};

type CartState = {
  items: Record<string, CartItem>;

  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  decreaseQty: (id: string) => void;
};

export const useCartStore = create<CartState>(set => ({
  items: {},

  addToCart: product =>
    set(state => {
      const existing = state.items[product.id];

      return {
        items: {
          ...state.items,
          [product.id]: {
            ...product,
            quantity: existing ? existing.quantity + 1 : 1,
          },
        },
      };
    }),

  decreaseQty: id =>
    set(state => {
      const item = state.items[id];
      if (!item) return state;

      if (item.quantity === 1) {
        const newItems = { ...state.items };
        delete newItems[id];
        return { items: newItems };
      }

      return {
        items: {
          ...state.items,
          [id]: { ...item, quantity: item.quantity - 1 },
        },
      };
    }),

  removeFromCart: id =>
    set(state => {
      const newItems = { ...state.items };
      delete newItems[id];
      return { items: newItems };
    }),
}));
