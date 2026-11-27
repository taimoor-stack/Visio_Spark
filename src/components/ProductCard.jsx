import { Star, Heart, ShoppingCart, Truck } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist, setSelectedProduct, formatPrice } = useCart();
  const isLiked = wishlist.includes(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-md border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      {/* Product Image */}
      <div
        onClick={() => setSelectedProduct(product)}
        className="relative aspect-square overflow-hidden bg-slate-100 cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/400x400/f1f5f9/475569?text=BazaarX";
          }}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Mall / Discount Badges */}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.isMall && (
            <span className="rounded bg-rose-600 px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white shadow-xs">
              Mall
            </span>
          )}
          {discount > 0 && (
            <span className="rounded bg-[#f85606] px-1.5 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label="Save to wishlist"
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-xs transition hover:scale-110 cursor-pointer"
        >
          <Heart
            className={`h-3.5 w-3.5 ${isLiked ? "fill-rose-500 text-rose-500" : "text-slate-600"}`}
          />
        </button>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between p-3">
        <div>
          <h3
            onClick={() => setSelectedProduct(product)}
            className="line-clamp-2 text-xs font-medium leading-snug text-slate-800 hover:text-[#f85606] cursor-pointer"
          >
            {product.title}
          </h3>

          {/* Price Row */}
          <div className="mt-2">
            <p className="text-base font-extrabold text-[#f85606]">
              {formatPrice(product.price)}
            </p>
            {product.originalPrice && (
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="text-slate-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="font-semibold text-slate-700">-{discount}%</span>
              </div>
            )}
          </div>

          {/* Star Rating & Sold Count */}
          <div className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-500">
            <div className="flex items-center text-amber-400">
              <Star className="h-3 w-3 fill-amber-400" />
              <span className="ml-0.5 font-bold text-slate-700">{product.rating}</span>
            </div>
            <span>({product.reviewsCount})</span>
            <span>|</span>
            <span>{product.soldCount} sold</span>
          </div>

          {/* Free Delivery Tag */}
          {product.freeDelivery && (
            <div className="mt-1.5 inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
              <Truck className="h-3 w-3" /> Free Delivery
            </div>
          )}
        </div>

        {/* Direct Add to Cart Button */}
        <button
          onClick={() => addToCart(product)}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded bg-[#ffd814] py-1.5 text-xs font-bold text-slate-900 transition hover:bg-[#f7ca00] active:scale-98 cursor-pointer"
        >
          <ShoppingCart className="h-3.5 w-3.5" /> Add to Cart
        </button>
      </div>
    </div>
  );
}
