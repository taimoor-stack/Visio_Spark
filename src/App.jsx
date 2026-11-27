import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { CartProvider, useCart } from "./context/CartContext";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import ProductDetailModal from "./components/ProductDetailModal";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Checkout from "./pages/Checkout";

function ToastNotification() {
  const { toast } = useCart();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 15 }}
          className="fixed bottom-5 right-5 z-50 rounded bg-[#131921] px-4 py-2.5 text-xs font-bold text-white shadow-xl border-l-4 border-[#f85606]"
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col justify-between bg-[#f4f4f6]">
          <div>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </div>
          <Footer />
          <CartDrawer />
          <ProductDetailModal />
          <ToastNotification />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
