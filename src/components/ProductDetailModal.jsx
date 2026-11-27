import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Star,
  ShoppingCart,
  Zap,
  ShieldCheck,
  Truck,
  RotateCcw,
  MapPin,
  Check,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetailModal() {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    formatPrice,
    deliveryCity,
  } = useCart();
  const [selectedVariant, setSelectedVariant] = useState("");
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedProduct) {
      setSelectedVariant(selectedProduct.variants?.[0] || "Standard");
      setQty(1);
    }
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  const discount = selectedProduct.originalPrice
    ? Math.round(
        ((selectedProduct.originalPrice - selectedProduct.price) /
          selectedProduct.originalPrice) *
          100
      )
    : 0;

  const handleBuyNow = () => {
    addToCart(selectedProduct, selectedVariant, qty);
    setSelectedProduct(null);
    navigate("/checkout");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-lg bg-white shadow-2xl"
        >
          {/* Top Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>{selectedProduct.category}</span>
              <span>&gt;</span>
              <span className="font-semibold text-slate-800">{selectedProduct.brand}</span>
            </div>
            <button
              onClick={() => setSelectedProduct(null)}
              className="rounded-full p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-6 p-5 lg:grid-cols-12">
            {/* Left Image Column (4 cols) */}
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-md border border-slate-200 bg-slate-50">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>

            {/* Center Product Info Column (5 cols) */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2">
                {selectedProduct.isMall && (
                  <span className="rounded bg-rose-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                    BazaarX Mall
                  </span>
                )}
                <span className="text-xs font-semibold text-blue-600">
                  Brand: {selectedProduct.brand}
                </span>
              </div>

              <h1 className="mt-2 text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                {selectedProduct.title}
              </h1>

              {/* Ratings */}
              <div className="mt-2 flex items-center gap-2 border-b border-slate-100 pb-3 text-xs">
                <span className="flex items-center gap-1 font-bold text-amber-500">
                  <Star className="h-4 w-4 fill-amber-400" /> {selectedProduct.rating}
                </span>
                <span className="text-blue-600 font-medium">
                  {selectedProduct.reviewsCount} Ratings
                </span>
                <span className="text-slate-300">|</span>
                <span className="text-slate-600">{selectedProduct.soldCount} Sold</span>
              </div>

              {/* Price Block */}
              <div className="mt-3 rounded bg-slate-50 p-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-extrabold text-[#f85606]">
                    {formatPrice(selectedProduct.price)}
                  </span>
                  {selectedProduct.originalPrice && (
                    <>
                      <span className="text-sm text-slate-400 line-through">
                        {formatPrice(selectedProduct.originalPrice)}
                      </span>
                      <span className="rounded bg-orange-100 px-1.5 py-0.5 text-xs font-extrabold text-[#f85606]">
                        -{discount}% OFF
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Variant Selector */}
              {selectedProduct.variants?.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-bold text-slate-700">
                    Option: <span className="text-slate-900">{selectedVariant}</span>
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedProduct.variants.map((v) => (
                      <button
                        key={v}
                        onClick={() => setSelectedVariant(v)}
                        className={`flex items-center gap-1 rounded border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          selectedVariant === v
                            ? "border-[#f85606] bg-orange-50 text-[#f85606]"
                            : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                        }`}
                      >
                        {selectedVariant === v && <Check className="h-3.5 w-3.5" />}
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mt-4 flex items-center gap-4">
                <span className="text-xs font-bold text-slate-700">Quantity:</span>
                <div className="flex items-center rounded border border-slate-300">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="px-3 py-1 text-sm font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 text-xs font-extrabold text-slate-900">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="px-3 py-1 text-sm font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-emerald-600 font-semibold">
                  In Stock ({selectedProduct.stockLeft} available)
                </span>
              </div>

              {/* Key Specifications Table */}
              {selectedProduct.specs && (
                <div className="mt-5 border-t border-slate-200 pt-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Specifications
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                    {Object.entries(selectedProduct.specs).map(([k, v]) => (
                      <div key={k} className="rounded bg-slate-50 px-2.5 py-1.5">
                        <span className="text-slate-500">{k}: </span>
                        <span className="font-semibold text-slate-800">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="mt-4 text-xs leading-relaxed text-slate-600">
                {selectedProduct.description}
              </p>
            </div>

            {/* Right Daraz/Amazon Buy Box Column (3 cols) */}
            <div className="lg:col-span-3">
              <div className="rounded-md border border-slate-200 bg-slate-50 p-4 space-y-3.5">
                <div className="flex items-start gap-2 text-xs">
                  <MapPin className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-slate-500">Delivery Location</p>
                    <p className="font-bold text-slate-800">{deliveryCity}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 border-t border-slate-200 pt-3 text-xs">
                  <Truck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800">
                      {selectedProduct.freeDelivery ? "FREE Standard Delivery" : "Standard Delivery"}
                    </p>
                    <p className="text-[11px] text-slate-500">Guaranteed by 2-3 Days</p>
                    <p className="mt-1 font-semibold text-slate-700">+ Cash on Delivery Available</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 border-t border-slate-200 pt-3 text-xs">
                  <RotateCcw className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800">14 Days Easy Return</p>
                    <p className="text-[11px] text-slate-500">Change of mind applicable</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 border-t border-slate-200 pt-3 text-xs">
                  <ShieldCheck className="h-4 w-4 text-[#f85606] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800">100% Authentic Warranty</p>
                    <p className="text-[11px] text-slate-500">Sold by {selectedProduct.brand} Official</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={handleBuyNow}
                    className="flex w-full items-center justify-center gap-1.5 rounded bg-[#f85606] py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#e04b00] cursor-pointer"
                  >
                    <Zap className="h-4 w-4" /> Buy Now
                  </button>
                  <button
                    onClick={() => {
                      addToCart(selectedProduct, selectedVariant, qty);
                      setSelectedProduct(null);
                    }}
                    className="flex w-full items-center justify-center gap-1.5 rounded bg-[#ffd814] py-2.5 text-xs font-extrabold text-slate-900 shadow-xs transition hover:bg-[#f7ca00] cursor-pointer"
                  >
                    <ShoppingCart className="h-4 w-4" /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
