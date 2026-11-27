import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bx_cart")) || [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bx_wishlist")) || [];
    } catch {
      return [];
    }
  });

  const [currency, setCurrency] = useState("PKR"); // "PKR" (Daraz style) or "USD" (Amazon style)
  const [deliveryCity, setDeliveryCity] = useState("Islamabad");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Marketplace filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [onlyMall, setOnlyMall] = useState(false);
  const [onlyFreeDelivery, setOnlyFreeDelivery] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("best");
  const [promoCode, setPromoCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem("bx_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("bx_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  // Format currency cleanly for both Daraz (Rs.) and Amazon ($) modes
  const formatPrice = (usdAmount) => {
    if (currency === "PKR") {
      const pkr = Math.round(usdAmount * 278);
      return `Rs. ${pkr.toLocaleString()}`;
    }
    return `$${usdAmount.toFixed(2)}`;
  };

  const addToCart = (product, variant = product.variants?.[0] || "Standard", qty = 1) => {
    setCart((prev) => {
      const key = `${product.id}-${variant}`;
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, key, selectedVariant: variant, qty }];
    });
    showToast(`Added to Cart: ${product.title.slice(0, 32)}...`);
  };

  const updateQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode("");
    setDiscountRate(0);
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? "Removed from Wishlist" : "Saved to Wishlist");
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const applyPromoCode = (code) => {
    const clean = code.trim().toUpperCase();
    if (clean === "SAVE10" || clean === "BAZAAR10") {
      setPromoCode(clean);
      setDiscountRate(0.1);
      showToast("Voucher applied: 10% OFF!");
      return true;
    }
    if (clean === "MEGA20") {
      setPromoCode(clean);
      setDiscountRate(0.2);
      showToast("Voucher applied: 20% OFF!");
      return true;
    }
    showToast("Invalid voucher code (Try SAVE10)");
    return false;
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        currency,
        setCurrency,
        deliveryCity,
        setDeliveryCity,
        isCartOpen,
        setIsCartOpen,
        selectedProduct,
        setSelectedProduct,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        onlyMall,
        setOnlyMall,
        onlyFreeDelivery,
        setOnlyFreeDelivery,
        minRating,
        setMinRating,
        sortBy,
        setSortBy,
        promoCode,
        discountRate,
        applyPromoCode,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        cartCount,
        cartSubtotal,
        formatPrice,
        toast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
