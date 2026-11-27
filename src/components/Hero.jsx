import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Truck, Zap } from "lucide-react";
import { STORE_CONFIG } from "../data/products";

export default function Hero() {
  const scrollToProducts = () => {
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-slate-950 py-16 sm:py-24">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-300">
            <Zap className="h-3.5 w-3.5" /> 2026 Flagship Collection
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:leading-[1.1]">
            Gear Built for{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Peak Performance.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {STORE_CONFIG.tagline}. Precision-crafted audio, wearables, and desk hardware engineered with zero compromises.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={scrollToProducts}
              className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-600/30 transition hover:bg-indigo-500 cursor-pointer"
            >
              Explore Collection <ArrowRight className="h-4 w-4" />
            </motion.button>

            <div className="flex items-center gap-6 px-2 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-indigo-400" /> Free Express Shipping
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-indigo-400" /> 2-Year Warranty
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Floating Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-slate-900 to-slate-950 p-4 shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85"
              alt="Featured Studio Headphones"
              className="h-72 w-full rounded-2xl object-cover sm:h-96"
            />
            <div className="mt-4 flex items-center justify-between px-2 pb-1">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  Featured Drop
                </p>
                <h3 className="text-lg font-bold text-white">Aether ANC Studio</h3>
              </div>
              <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-white">
                $249.00
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
