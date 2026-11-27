import { useState } from "react";
import { Link } from "react-router-dom";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  ArrowLeft,
  Banknote,
  CreditCard,
  Smartphone,
  Tag,
  ShieldCheck,
} from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const {
    cart,
    cartSubtotal,
    clearCart,
    formatPrice,
    deliveryCity,
    promoCode,
    discountRate,
    applyPromoCode,
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [voucherInput, setVoucherInput] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId] = useState(() => `BX-${Math.floor(100000 + Math.random() * 900000)}`);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: deliveryCity,
  });

  const shippingFee = cartSubtotal === 0 || cartSubtotal > 50 ? 0 : 3.5;
  const discountAmount = cartSubtotal * discountRate;
  const grandTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
    confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
  };

  if (orderPlaced) {
    return (
      <div className="mx-auto my-12 max-w-lg rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
          Thank you for your order!
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Order Number: <strong className="text-slate-900">#{orderId}</strong> | Payment:{" "}
          <strong>{paymentMethod}</strong>
        </p>
        <p className="mt-3 rounded bg-slate-50 p-3 text-xs text-slate-600">
          Your package is being prepared for dispatch to <strong>{formData.city}</strong>.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded bg-[#f85606] px-6 py-2.5 text-xs font-extrabold uppercase text-white hover:bg-[#e04b00]"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#f85606]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Marketplace
      </Link>

      <form onSubmit={handlePlaceOrder} className="mt-4 grid gap-6 lg:grid-cols-12">
        {/* Left: Delivery & Payment Details */}
        <div className="space-y-4 lg:col-span-8">
          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-2xs">
            <h2 className="border-b border-slate-100 pb-3 text-sm font-extrabold uppercase text-slate-800">
              1. Delivery Information
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700">Full Name *</label>
                <input
                  required
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Enter your first and last name"
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#f85606]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">Phone Number *</label>
                <input
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="03XX-XXXXXXX"
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#f85606]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">City *</label>
                <input
                  required
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#f85606]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">Complete Address *</label>
                <input
                  required
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="House #, Street, Sector / Area"
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#f85606]"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selection (Daraz / Amazon style) */}
          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-2xs">
            <h2 className="border-b border-slate-100 pb-3 text-sm font-extrabold uppercase text-slate-800">
              2. Select Payment Method
            </h2>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                {
                  id: "COD",
                  label: "Cash on Delivery",
                  sub: "Pay cash upon arrival",
                  icon: Banknote,
                },
                {
                  id: "CARD",
                  label: "Credit / Debit Card",
                  sub: "Visa / Mastercard",
                  icon: CreditCard,
                },
                {
                  id: "WALLET",
                  label: "JazzCash / EasyPaisa",
                  sub: "Instant mobile wallet",
                  icon: Smartphone,
                },
              ].map((method) => {
                const Icon = method.icon;
                const active = paymentMethod === method.id;
                return (
                  <button
                    type="button"
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex flex-col items-start rounded-md border p-3.5 text-left transition cursor-pointer ${
                      active
                        ? "border-[#f85606] bg-orange-50/70"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${active ? "text-[#f85606]" : "text-slate-500"}`}
                    />
                    <span className="mt-2 text-xs font-extrabold text-slate-900">
                      {method.label}
                    </span>
                    <span className="text-[11px] text-slate-500">{method.sub}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Order Summary & Voucher */}
        <div className="lg:col-span-4">
          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-2xs">
            <h2 className="text-sm font-extrabold uppercase text-slate-800">Order Summary</h2>

            {/* Voucher Input */}
            <div className="mt-3 flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value)}
                  placeholder="Voucher (Try SAVE10)"
                  className="w-full rounded border border-slate-300 py-1.5 pl-8 pr-2 text-xs outline-none focus:border-[#f85606]"
                />
              </div>
              <button
                type="button"
                onClick={() => applyPromoCode(voucherInput)}
                className="rounded bg-[#232f3e] px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
              >
                APPLY
              </button>
            </div>

            {/* Items */}
            <div className="mt-4 max-h-52 space-y-2.5 overflow-y-auto border-y border-slate-100 py-3">
              {cart.map((item) => (
                <div key={item.key} className="flex justify-between gap-2 text-xs">
                  <span className="line-clamp-1 text-slate-700">
                    {item.title} <strong>x{item.qty}</strong>
                  </span>
                  <span className="shrink-0 font-bold text-slate-900">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Items Subtotal</span>
                <span>{formatPrice(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery Fee</span>
                <span>{shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between font-bold text-emerald-600">
                  <span>Voucher ({promoCode})</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-200 pt-2.5 text-base font-extrabold text-slate-900">
                <span>Total</span>
                <span className="text-[#f85606]">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button
              disabled={cart.length === 0}
              type="submit"
              className="mt-4 w-full rounded bg-[#f85606] py-3 text-xs font-extrabold uppercase tracking-wide text-white shadow-xs transition hover:bg-[#e04b00] disabled:opacity-40 cursor-pointer"
            >
              Place Order
            </button>

            <p className="mt-3 flex items-center justify-center gap-1 text-[11px] text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              100% Secure Checkout & Buyer Protection
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
