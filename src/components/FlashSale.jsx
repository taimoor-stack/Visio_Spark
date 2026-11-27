import { useState, useEffect } from "react";
import { Zap } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";

export default function FlashSale() {
  const { formatPrice, setSelectedProduct } = useCart();
  const [secondsLeft, setSecondsLeft] = useState(3 * 3600 + 42 * 60 + 19); // 03:42:19

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 3 * 3600));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const flashItems = PRODUCTS.filter((p) => p.isFlashSale).slice(0, 6);

  return (
    <section id="flash-sale" className="mx-auto max-w-[1360px] px-4 pt-6">
      <div className="rounded-md border border-slate-200 bg-white shadow-xs">
        {/* Flash Sale Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-4 py-3">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <h2 className="flex items-center gap-1.5 text-lg font-extrabold text-[#f85606]">
              <Zap className="h-5 w-5 fill-[#f85606]" /> Flash Sale
            </h2>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <span>Ending in</span>
              <span className="rounded bg-[#f85606] px-2 py-1 font-mono text-xs font-extrabold text-white">
                {hours}
              </span>
              <span className="font-bold text-[#f85606]">:</span>
              <span className="rounded bg-[#f85606] px-2 py-1 font-mono text-xs font-extrabold text-white">
                {mins}
              </span>
              <span className="font-bold text-[#f85606]">:</span>
              <span className="rounded bg-[#f85606] px-2 py-1 font-mono text-xs font-extrabold text-white">
                {secs}
              </span>
            </div>
          </div>

          <button
            onClick={() => document.getElementById("just-for-you")?.scrollIntoView({ behavior: "smooth" })}
            className="rounded border border-[#f85606] px-3.5 py-1.5 text-xs font-bold text-[#f85606] transition hover:bg-[#f85606] hover:text-white cursor-pointer"
          >
            SHOP ALL PRODUCTS
          </button>
        </div>

        {/* 6-Column Flash Deals Grid */}
        <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 lg:grid-cols-6">
          {flashItems.map((item) => {
            const discount = Math.round(
              ((item.originalPrice - item.price) / item.originalPrice) * 100
            );
            const soldPercent = Math.round(
              ((item.totalStock - item.stockLeft) / item.totalStock) * 100
            );

            return (
              <div
                key={item.id}
                onClick={() => setSelectedProduct(item)}
                className="group flex flex-col justify-between rounded border border-transparent p-2 transition hover:border-slate-200 hover:shadow-md cursor-pointer"
              >
                <div>
                  <div className="relative aspect-square overflow-hidden rounded bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      onError={(e) => {
                        e.currentTarget.src = "https://placehold.co/400x400/f1f5f9/475569?text=Product";
                      }}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute left-0 top-2 rounded-r bg-[#f85606] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                      -{discount}%
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs font-medium text-slate-800 group-hover:text-[#f85606]">
                    {item.title}
                  </p>
                </div>

                <div className="mt-2">
                  <p className="text-base font-extrabold text-[#f85606]">
                    {formatPrice(item.price)}
                  </p>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <span className="line-through">{formatPrice(item.originalPrice)}</span>
                  </div>

                  {/* Daraz Stock Progress Bar */}
                  <div className="mt-2">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-orange-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#f85606] to-amber-500"
                        style={{ width: `${soldPercent}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[10px] font-semibold text-slate-500">
                      Only {item.stockLeft} left in stock
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
