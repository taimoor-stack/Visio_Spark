import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  MapPin,
  Heart,
  User,
  Menu,
  Zap,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { DEPARTMENTS } from "../data/products";

export default function Navbar() {
  const {
    cartCount,
    wishlist,
    setIsCartOpen,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    currency,
    setCurrency,
    deliveryCity,
    setDeliveryCity,
    onlyMall,
    setOnlyMall,
    onlyFreeDelivery,
    setOnlyFreeDelivery,
  } = useCart();

  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate("/");
    document.getElementById("just-for-you")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* 1. Top Utility Strip (Daraz / Amazon style) */}
      <div className="bg-[#0f141a] text-[11px] text-slate-300">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 py-1.5">
          <div className="flex items-center gap-4">
            <span className="text-[#ff9900] font-semibold">SAVE MORE ON APP</span>
            <span className="hidden sm:inline hover:text-white cursor-pointer">Sell on BazaarX</span>
            <span className="hidden md:inline hover:text-white cursor-pointer">Track My Order</span>
            <span className="hidden lg:inline hover:text-white cursor-pointer">24/7 Customer Care</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-slate-400">
              Use Code <strong className="text-white">SAVE10</strong> for 10% OFF
            </span>
            <button
              onClick={() => setCurrency(currency === "PKR" ? "USD" : "PKR")}
              className="rounded border border-white/20 bg-white/10 px-2 py-0.5 text-[11px] font-bold text-white hover:bg-white/20 cursor-pointer"
              title="Switch Marketplace Currency"
            >
              {currency === "PKR" ? " PKR (Rs.)" : " USD ($)"}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Marketplace Header */}
      <div className="bg-[#131921] text-white">
        <div className="mx-auto flex max-w-[1360px] items-center gap-3 px-4 py-3 md:gap-6">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="flex shrink-0 items-center gap-1.5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f85606] font-black text-xl text-white">
              B
            </div>
            <div className="leading-none">
              <span className="text-xl font-extrabold tracking-tight text-white">
                Bazaar<span className="text-[#f85606]">X</span>
              </span>
              <span className="block text-[10px] font-medium text-slate-400">.pk / global</span>
            </div>
          </Link>

          {/* Deliver To Location Picker (Amazon style) */}
          <div className="hidden lg:flex items-center gap-1.5 rounded border border-transparent px-2 py-1 hover:border-white/30">
            <MapPin className="h-4 w-4 text-[#f85606] shrink-0" />
            <div className="leading-tight">
              <span className="block text-[10px] text-slate-400">Deliver to</span>
              <select
                value={deliveryCity}
                onChange={(e) => setDeliveryCity(e.target.value)}
                className="bg-transparent text-xs font-bold text-white outline-none cursor-pointer"
              >
                <option value="Islamabad" className="bg-slate-900">Islamabad</option>
                <option value="Lahore" className="bg-slate-900">Lahore</option>
                <option value="Karachi" className="bg-slate-900">Karachi</option>
                <option value="Rawalpindi" className="bg-slate-900">Rawalpindi</option>
                <option value="New York" className="bg-slate-900">New York</option>
              </select>
            </div>
          </div>

          {/* Full Marketplace Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-1 items-stretch overflow-hidden rounded-md bg-white focus-within:ring-2 focus-within:ring-[#f85606]"
          >
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="hidden sm:block max-w-[140px] border-r border-slate-200 bg-slate-100 px-2.5 text-xs font-medium text-slate-700 outline-none cursor-pointer"
            >
              <option value="All">All</option>
              {DEPARTMENTS.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>

            <div className="relative flex flex-1 items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search in BazaarX (e.g. ANC Headphones, Smart Watch, Sneakers...)"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="pr-2 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="flex items-center justify-center bg-[#f85606] px-5 text-white transition hover:bg-[#e04b00] cursor-pointer"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
          </form>

          {/* Account / Orders / Wishlist / Cart */}
          <div className="flex items-center gap-2 md:gap-4 shrink-0">
            <div className="hidden xl:block rounded border border-transparent px-2 py-1 hover:border-white/30 cursor-pointer leading-tight">
              <span className="block text-[11px] text-slate-300">Hello, Sign in</span>
              <span className="text-xs font-bold">Account & Lists</span>
            </div>

            <Link
              to="/checkout"
              className="hidden md:block rounded border border-transparent px-2 py-1 hover:border-white/30 leading-tight"
            >
              <span className="block text-[11px] text-slate-300">Returns</span>
              <span className="text-xs font-bold">& Orders</span>
            </Link>

            <button
              onClick={() => {
                navigate("/");
                document.getElementById("just-for-you")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative flex items-center gap-1 rounded border border-transparent p-1.5 hover:border-white/30 cursor-pointer"
              title="Wishlist"
            >
              <Heart className="h-5 w-5 text-slate-200" />
              {wishlist.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 rounded border border-transparent px-2.5 py-1.5 hover:border-white/30 cursor-pointer"
            >
              <div className="relative">
                <ShoppingCart className="h-6 w-6 text-white" />
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#f85606] px-1 text-xs font-extrabold text-white">
                  {cartCount}
                </span>
              </div>
              <span className="hidden sm:inline text-xs font-bold">Cart</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Department Quick-Filter Sub-Bar */}
      <div className="bg-[#232f3e] text-white border-t border-white/10">
        <div className="mx-auto flex max-w-[1360px] items-center gap-2 overflow-x-auto px-4 py-2 text-xs whitespace-nowrap">
          <button
            onClick={() => {
              setSelectedCategory("All");
              setOnlyMall(false);
              setOnlyFreeDelivery(false);
            }}
            className={`flex items-center gap-1.5 rounded px-2.5 py-1 font-bold transition cursor-pointer ${
              selectedCategory === "All" && !onlyMall && !onlyFreeDelivery
                ? "bg-[#f85606] text-white"
                : "hover:bg-white/10"
            }`}
          >
            <Menu className="h-3.5 w-3.5" /> All Departments
          </button>

          <button
            onClick={() => {
              navigate("/");
              document.getElementById("flash-sale")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-1 rounded px-2.5 py-1 font-semibold text-amber-300 hover:bg-white/10 cursor-pointer"
          >
            <Zap className="h-3.5 w-3.5 fill-amber-300" /> Flash Sale
          </button>

          <button
            onClick={() => setOnlyMall(!onlyMall)}
            className={`flex items-center gap-1 rounded px-2.5 py-1 font-semibold transition cursor-pointer ${
              onlyMall ? "bg-rose-600 text-white" : "hover:bg-white/10 text-slate-200"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" /> BazaarX Mall
          </button>

          <button
            onClick={() => setOnlyFreeDelivery(!onlyFreeDelivery)}
            className={`flex items-center gap-1 rounded px-2.5 py-1 font-semibold transition cursor-pointer ${
              onlyFreeDelivery ? "bg-emerald-600 text-white" : "hover:bg-white/10 text-slate-200"
            }`}
          >
            <Truck className="h-3.5 w-3.5" /> Free Delivery
          </button>

          <span className="text-white/20">|</span>

          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.name}
              onClick={() => {
                setSelectedCategory(dept.name);
                navigate("/");
                document.getElementById("just-for-you")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`rounded px-2.5 py-1 font-medium transition cursor-pointer ${
                selectedCategory === dept.name
                  ? "bg-white text-slate-900 font-bold"
                  : "text-slate-200 hover:bg-white/10"
              }`}
            >
              {dept.name}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
