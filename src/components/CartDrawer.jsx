import { motion, AnimatePresence } from "motion/react";
import { X, Plus, Minus, Trash2, ShoppingCart, ArrowRight, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQty,
    removeFromCart,
    cartSubtotal,
    formatPrice,
  } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate("/checkout");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/55"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-[#131921] px-5 py-4 text-white">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-[#f85606]" />
                <h2 className="text-base font-bold">Shopping Cart ({cart.length})</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Delivery Banner */}
            <div className="border-b border-emerald-200 bg-emerald-50 px-5 py-2.5 text-xs font-semibold text-emerald-800 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Your order qualifies for Buyer Protection & Cash on Delivery</span>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 bg-[#f4f4f6]">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center rounded-md bg-white p-8 text-center">
                  <ShoppingCart className="h-12 w-12 text-slate-300" />
                  <p className="mt-3 text-sm font-bold text-slate-800">
                    There are no items in this cart
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 rounded border border-[#f85606] px-5 py-2 text-xs font-bold text-[#f85606] hover:bg-orange-50 cursor-pointer"
                  >
                    CONTINUE SHOPPING
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-3 rounded-md border border-slate-200 bg-white p-3 shadow-2xs"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-20 w-20 rounded border border-slate-100 object-cover shrink-0"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="line-clamp-2 text-xs font-semibold text-slate-800">
                              {item.title}
                            </h4>
                            <button
                              onClick={() => removeFromCart(item.key)}
                              className="text-slate-400 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {item.brand} | {item.selectedVariant}
                          </p>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-sm font-extrabold text-[#f85606]">
                            {formatPrice(item.price * item.qty)}
                          </span>

                          <div className="flex items-center rounded border border-slate-300 bg-slate-50">
                            <button
                              onClick={() => updateQty(item.key, -1)}
                              className="px-2 py-1 text-slate-600 hover:bg-slate-200 cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-6 text-center text-xs font-bold text-slate-900">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.key, 1)}
                              className="px-2 py-1 text-slate-600 hover:bg-slate-200 cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Checkout CTA */}
            {cart.length > 0 && (
              <div className="border-t border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">Subtotal</span>
                  <span className="text-lg font-extrabold text-[#f85606]">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded bg-[#f85606] py-3 text-xs font-extrabold uppercase tracking-wide text-white shadow-sm transition hover:bg-[#e04b00] cursor-pointer"
                >
                  Proceed to Checkout ({cart.reduce((s, i) => s + i.qty, 0)})
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
