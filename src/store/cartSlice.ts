import { createSlice } from "@reduxjs/toolkit";
import type { CartItem, Cart } from "../types";

type CartState = Cart;

const initialState: CartState = {
  items: [],
  total: 0,
  itemCount: 0,
};

const calculateCartTotals = (
  items: CartItem[]
): { total: number; itemCount: number } => {
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return { total, itemCount };
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity } = action.payload;
      const existingItemIndex = state.items.findIndex(
        (item) => item.product.id === product.id
      );

      if (existingItemIndex >= 0) {
        state.items[existingItemIndex].quantity += quantity;
      } else {
        state.items.push({ product, quantity });
      }

      const { total, itemCount } = calculateCartTotals(state.items);
      state.total = total;
      state.itemCount = itemCount;
    },

    updateQuantity: (state, action) => {
      const { productId, newQuantity } = action.payload;

      if (newQuantity <= 0) {
        state.items = state.items.filter(
          (item) => item.product.id !== productId
        );
      } else {
        const item = state.items.find((item) => item.product.id === productId);
        if (item) {
          item.quantity = newQuantity;
        }
      }

      const { total, itemCount } = calculateCartTotals(state.items);
      state.total = total;
      state.itemCount = itemCount;
    },

    removeFromCart: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter((item) => item.product.id !== productId);

      const { total, itemCount } = calculateCartTotals(state.items);
      state.total = total;
      state.itemCount = itemCount;
    },

    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      state.itemCount = 0;
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
