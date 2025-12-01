import { MantineProvider, createTheme, Box } from "@mantine/core";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./store/store";
import { Header } from "./components/Header/Header";
import { ProductGrid } from "./components/ProductGrid/ProductGrid";
import { fetchProducts } from "./store/productsSlice";
import { addToCart, updateQuantity } from "./store/cartSlice";
import { useEffect, useRef } from "react";
import type { Product } from "./types";
import type { RootState, AppDispatch } from "./store/store";

const theme = createTheme({
  primaryColor: "green",
});

function AppContent() {
  const dispatch = useDispatch<AppDispatch>();
  const {
    items: products,
    loading,
    error,
  } = useSelector((state: RootState) => state.products);
  const cart = useSelector((state: RootState) => state.cart);

  const hasFetched = useRef(false);

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchProducts());
    }
  }, [dispatch]);

  const handleAddToCart = (product: Product, quantity: number) => {
    dispatch(addToCart({ product, quantity }));
  };

  const handleUpdateQuantity = (productId: number, newQuantity: number) => {
    dispatch(updateQuantity({ productId, newQuantity }));
  };

  const handleCartClick = () => {
    console.log("Cart clicked");
  };

  return (
    <MantineProvider theme={theme}>
      <Box style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
        <Header
          cart={cart}
          onCartClick={handleCartClick}
          updateQuantity={handleUpdateQuantity}
        />
        <ProductGrid
          products={products}
          loading={loading}
          error={error}
          onAddToCart={handleAddToCart}
        />
      </Box>
    </MantineProvider>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
