export { store } from "./store";

export { fetchProducts, clearProductsError } from "./productsSlice";
export {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
} from "./cartSlice";
