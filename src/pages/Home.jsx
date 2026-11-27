import { useMemo } from "react";
import { Star, SlidersHorizontal, RotateCcw } from "lucide-react";
import HeroMarketplace from "../components/HeroMarketplace";
import FlashSale from "../components/FlashSale";
import ProductCard from "../components/ProductCard";
import { PRODUCTS, DEPARTMENTS } from "../data/products";
import { useCart } from "../context/CartContext";

export default function Home() {
  const {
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
  } = useCart();

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
      const matchesMall = !onlyMall || p.isMall;
      const matchesFree = !onlyFreeDelivery || p.freeDelivery;
      const matchesRating = p.rating >= minRating;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCategory && matchesMall && matchesFree && matchesRating && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
  }, [searchQuery, selectedCategory, onlyMall, onlyFreeDelivery, minRating, sortBy]);

  const resetAllFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setOnlyMall(false);
    setOnlyFreeDelivery(false);
    setMinRating(0);
    setSortBy("best");
  };

  return (
    <main>
      <HeroMarketplace />
      <FlashSale />

      {/* Just For You - Marketplace Catalog + Left Filter Sidebar */}
      <section id="just-for-you" className="mx-auto max-w-[1360px] px-4 pt-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Filter Sidebar (Amazon/Daraz style) */}
          <aside className="hidden lg:col-span-2 lg:block">
            <div className="rounded-md border border-slate-200 bg-white p-4 shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-slate-800">
                  <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
                </span>
                <button
                  onClick={resetAllFilters}
                  className="text-[11px] font-semibold text-[#f85606] hover:underline cursor-pointer"
                >
                  Clear
                </button>
              </div>

              {/* Department Filter */}
              <div>
                <p className="text-xs font-bold text-slate-800">Category</p>
                <ul className="mt-2 space-y-1.5 text-xs">
                  <li
                    onClick={() => setSelectedCategory("All")}
                    className={`cursor-pointer ${
                      selectedCategory === "All"
                        ? "font-bold text-[#f85606]"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    All Categories
                  </li>
                  {DEPARTMENTS.map((d) => (
                    <li
                      key={d.name}
                      onClick={() => setSelectedCategory(d.name)}
                      className={`cursor-pointer ${
                        selectedCategory === d.name
                          ? "font-bold text-[#f85606]"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {d.name}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service & Promotion Checkboxes */}
              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs font-bold text-slate-800">Service & Promo</p>
                <div className="mt-2 space-y-2 text-xs text-slate-700">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={onlyMall}
                      onChange={(e) => setOnlyMall(e.target.checked)}
                      className="accent-[#f85606]"
                    />
                    <span>BazaarX Mall</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={onlyFreeDelivery}
                      onChange={(e) => setOnlyFreeDelivery(e.target.checked)}
                      className="accent-[#f85606]"
                    />
                    <span>Free Delivery</span>
                  </label>
                </div>
              </div>

              {/* Customer Rating Filter */}
              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs font-bold text-slate-800">Customer Rating</p>
                <div className="mt-2 space-y-1.5">
                  {[4.8, 4.5, 0].map((r) => (
                    <button
                      key={r}
                      onClick={() => setMinRating(r)}
                      className={`flex w-full items-center gap-1 rounded px-1.5 py-1 text-xs cursor-pointer ${
                        minRating === r ? "bg-orange-50 font-bold text-[#f85606]" : "text-slate-600"
                      }`}
                    >
                      {r > 0 ? (
                        <>
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span>{r} & Up</span>
                        </>
                      ) : (
                        <span>All Ratings</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Product Results Column */}
          <div className="lg:col-span-10">
            {/* Results Header & Sort Bar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-slate-200 bg-white px-4 py-2.5 shadow-xs">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  {selectedCategory === "All" ? "Just For You" : selectedCategory}
                </h2>
                <p className="text-[11px] text-slate-500">
                  Showing {filteredProducts.length} items
                  {searchQuery ? ` for "${searchQuery}"` : ""}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none cursor-pointer"
                >
                  <option value="best">Best Match</option>
                  <option value="rating">Top Customer Reviews</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* 5-Column High-Density Marketplace Grid */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-md border border-slate-200 bg-white py-16 text-center">
                <p className="text-sm font-bold text-slate-800">No matching products found</p>
                <button
                  onClick={resetAllFilters}
                  className="mt-3 inline-flex items-center gap-1.5 rounded bg-[#f85606] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
