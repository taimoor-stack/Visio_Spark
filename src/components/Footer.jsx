export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-[#131921] text-slate-300">
      <div className="mx-auto grid max-w-[1360px] gap-8 px-4 py-10 text-xs sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h4 className="font-extrabold uppercase tracking-wider text-white">Customer Care</h4>
          <ul className="mt-3 space-y-2 text-slate-400">
            <li>Help Center & Live Chat</li>
            <li>How to Buy & Track Order</li>
            <li>Corporate & Bulk Purchasing</li>
            <li>Returns & Refunds Policy</li>
          </ul>
        </div>

        <div>
          <h4 className="font-extrabold uppercase tracking-wider text-white">Make Money With Us</h4>
          <ul className="mt-3 space-y-2 text-slate-400">
            <li>Sell on BazaarX</li>
            <li>BazaarX University</li>
            <li>Affiliate Partner Program</li>
            <li>Fulfillment by BazaarX</li>
          </ul>
        </div>

        <div>
          <h4 className="font-extrabold uppercase tracking-wider text-white">Payment Methods</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Cash on Delivery", "VISA", "Mastercard", "JazzCash", "EasyPaisa"].map((m) => (
              <span
                key={m}
                className="rounded border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-extrabold uppercase tracking-wider text-white">Verified Marketplace</h4>
          <p className="mt-3 leading-relaxed text-slate-400">
            100% Buyer Protection. Every purchase is covered by our 14-day hassle-free return guarantee.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#0f141a] py-4 text-center text-[11px] text-slate-400">
        (c) 2026 BazaarX Marketplace. Built for Visio Spark Web Development Competition.
      </div>
    </footer>
  );
}
