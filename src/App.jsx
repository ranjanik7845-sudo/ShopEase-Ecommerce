
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

import { CartProvider, useCart } from "./context/CartContext";

import "./styles/global.css";

function AppContent() {
  const {
    cart,
    cartCount,
    addToCart,
    removeFromCart,
    updateQuantity
  } = useCart();

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar cartCount={cartCount} />

        <div className="main-content">
          <Routes>
            <Route
              path="/"
              element={<Home onAddToCart={addToCart} />}
            />

            <Route
              path="/products"
              element={<Products onAddToCart={addToCart} />}
            />

            <Route
              path="/products/:id"
              element={<ProductDetails onAddToCart={addToCart} />}
            />

            <Route
              path="/cart"
              element={
                <Cart
                  cart={cart}
                  onRemove={removeFromCart}
                  onUpdateQuantity={updateQuantity}
                />
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
