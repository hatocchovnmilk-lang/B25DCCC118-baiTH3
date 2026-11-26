import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import type { CartItem, Product } from '../../types';

interface CartState {
  items: CartItem[];
}

export type AddToCartPayload =
  | Product
  | { product: Product; quantity: number };

const initialState: CartState = {
  items: [],
};

function normalizeAddToCartPayload(payload: AddToCartPayload): {
  product: Product;
  quantity: number;
} {
  if ('product' in payload) {
    return {
      product: payload.product,
      quantity: Math.max(1, Math.floor(payload.quantity)),
    };
  }
  return { product: payload, quantity: 1 };
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<AddToCartPayload>) => {
      const { product, quantity } = normalizeAddToCartPayload(action.payload);
      const existingItem = state.items.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({ product, quantity });
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item) => item.product.id !== action.payload
      );
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.product.id !== id);
        return;
      }
      const existingItem = state.items.find((item) => item.product.id === id);
      if (existingItem) {
        existingItem.quantity = Math.floor(quantity);
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

export const selectCartItems = (state: RootState): CartItem[] =>
  state.cart.items;

export const selectCartTotalQuantity = (state: RootState): number =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

export const selectCartTotalPrice = (state: RootState): number =>
  state.cart.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

export default cartSlice.reducer;
