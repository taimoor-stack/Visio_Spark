import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Truck,
  RotateCcw,
  Tag,
  Copy,
  Check,
} from "lucide-react";
import { DEPARTMENTS, HERO_BANNERS } from "../data/products";
import { useCart } from "../context/CartContext";

export default function HeroMarketplace() {
  const { setSelectedCategory, setSearchQuery } = useCart();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredDept, setHoveredDept] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const banner = HERO_BANNERS[currentSlide];

  const handleCopyCode = () => {
    navigator.clipboard?.writeText("SAVE10");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="mx-auto max-w-[1360px] px-4 pt-4">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Left: Daraz-Style Category Mega-Menu Sidebar */}
        <div
          className="relative hidden lg:col-span-3 lg:block rounded-md border border-slate-200 bg-white py-2 shadow-xs"
          onMouseLeave={() => setHoveredDept(null)}
        >
          <p className="px-4 pb-1.5 pt-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Categories
          </p>
          <ul>
            {DEPARTMENTS.map((dept) => (
              <li
                key={dept.name}
                onMouseEnter={() => setHoveredDept(dept)}
                onClick={() => {
                  setSelectedCategory(dept.name);
                  document.getElementById("just-for-you")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center justify-between px-4 py-2 text-xs font-medium text-slate-700 hover:bg-orange-50 hover:text-[#f85606] cursor-pointer transition-colors"
              >
                <span>{dept.name}</span>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              </li>
            ))}
          </ul>

          {/* Subcategory Flyout Panel on Hover */}
          {hoveredDept && (
            <div className="absolute left-full top-0 z-30 h-full w-64 rounded-r-md border border-l-0 border-slate-200 bg-white p-4 shadow-xl">
              <p className="border-b border-slate-100 pb-2 text-xs font-bold text-[#f85606]">
                {hoveredDept.name}
              </p>
              <ul className="mt-2.5 space-y-2">
                {hoveredDept.subcategories.map((sub) => (
                  <li
                    key={sub}
                    onClick={() => {
                      setSelectedCategory(hoveredDept.name);
                      setSearchQuery(sub.split(" ")[0]);
                      setHoveredDept(null);
                      document.getElementById("just-for-you")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-xs text-slate-600 hover:text-[#f85606] hover:underline cursor-pointer"
                  >
                    {sub}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Center: Main Promotional Banner Carousel */}
        <div className="relative overflow-hidden rounded-md shadow-xs lg:col-span-6 min-h-[270px] sm:min-h-[310px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={banner.id}
              initial={{ opacity: 0.4, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0.4, x: -20 }}
              transition={{ duration: 0.3 }}
              className={`flex h-full flex-col justify-between bg-gradient-to-r ${banner.bgGradient} px-11 py-6 sm:px-12 sm:py-8 text-white sm:flex-row sm:items-center`}
            >
              <div className="z-10 max-w-sm">
                <span className="inline-block rounded bg-white/20 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider uppercase backdrop-blur-xs">
                  {banner.tag}
                </span>
                <h1 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                  {banner.title}
                </h1>
                <p className="mt-2 text-xs leading-relaxed text-white/90 sm:text-sm">
                  {banner.subtitle}
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory(banner.category);
                    document.getElementById("just-for-you")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-5 rounded bg-white px-5 py-2.5 text-xs font-extrabold text-slate-900 shadow-md transition hover:bg-slate-100 cursor-pointer"
                >
                  {banner.cta} &rarr;
                </button>
              </div>

              <div className="mt-4 sm:mt-0 shrink-0">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="h-40 w-44 rounded-lg object-cover shadow-lg sm:h-52 sm:w-56 border-2 border-white/20"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <button
            onClick={() =>
              setCurrentSlide((prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length)
            }
            className="absolute left-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/35 text-white hover:bg-black/60 cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_BANNERS.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/35 text-white hover:bg-black/60 cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {HERO_BANNERS.map((b, idx) => (
              <button
                key={b.id}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  currentSlide === idx ? "w-6 bg-white" : "w-2 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right: Daraz / Amazon Quick Voucher & Trust Card */}
        <div className="flex flex-col justify-between gap-3 lg:col-span-3">
          {/* Voucher Box */}
          <div className="rounded-md border border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50 p-4 shadow-xs">
            <div className="flex items-center gap-2 text-[#f85606]">
              <Tag className="h-4 w-4" />
              <span className="text-xs font-extrabold uppercase tracking-wide">
                New User Voucher
              </span>
            </div>
            <p className="mt-1.5 text-sm font-bold text-slate-900">
              Flat 10% OFF Your First Order
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600">
              Apply at checkout on any Mall or Flash Deal item.
            </p>
            <button
              onClick={handleCopyCode}
              className="mt-3 flex w-full items-center justify-between rounded border border-dashed border-[#f85606] bg-white px-3 py-1.5 text-xs font-extrabold text-[#f85606] hover:bg-orange-50 cursor-pointer"
            >
              <span>CODE: SAVE10</span>
              <span className="flex items-center gap-1 text-[11px]">
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </span>
            </button>
          </div>

          {/* Marketplace Trust Guarantees */}
          <div className="flex-1 rounded-md border border-slate-200 bg-white p-4 shadow-xs space-y-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-slate-800">100% Authentic Mall Brands</p>
                <p className="text-[11px] text-slate-500">Verified sellers & official warranty</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Truck className="h-4 w-4 text-[#f85606] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-slate-800">Cash on Delivery Available</p>
                <p className="text-[11px] text-slate-500">Fast 24-48h express dispatch</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <RotateCcw className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-slate-800">14-Day Free & Easy Returns</p>
                <p className="text-[11px] text-slate-500">Instant refund protection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
