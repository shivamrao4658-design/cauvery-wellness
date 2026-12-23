import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLiveSite } from "../context/LiveSiteContext";
import { buildWhatsAppUrl } from "../lib/liveSiteSync";
import { CALM_EASE } from "./MotionPrimitives";

function formatMoney(symbol: string, paise: number): string {
  const amount = paise / 100;
  return `${symbol}${amount.toLocaleString("en-IN", {
    maximumFractionDigits: paise % 100 === 0 ? 0 : 2,
  })}`;
}

export function CartOrderDrawer() {
  const { cart, cartOpen, setCartOpen, updateCartQty, clearCart, settings, siteData } = useLiveSite();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "UPI">("COD");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    orderRef: string;
    totalFormatted: string;
    paymentMethod: "COD" | "UPI";
    whatsappUrl: string;
    summaryText: string;
  } | null>(null);

  const symbol = settings?.currencySymbol || "₹";
  const subtotalPaise = cart.reduce((sum, entry) => sum + entry.product.price_paise * entry.quantity, 0);
  const qualifiesFree =
    Boolean(settings?.freeDeliveryThresholdPaise) && subtotalPaise >= (settings?.freeDeliveryThresholdPaise || 0);
  const deliveryPaise = cart.length === 0 ? 0 : qualifiesFree ? 0 : settings?.deliveryFeePaise || 0;
  const totalPaise = subtotalPaise + deliveryPaise;
  const deliveryLabel = qualifiesFree
    ? "Free"
    : deliveryPaise > 0
      ? formatMoney(symbol, deliveryPaise)
      : "Confirmed on WhatsApp";

  const closeDrawer = () => {
    setConfirmation(null);
    setCopied(false);
    setError("");
    setCartOpen(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const orderRef = `CW-${Date.now().toString(36).toUpperCase().slice(-5)}`;
    const addressLine = [address.trim(), city.trim(), stateName.trim(), pincode.trim()]
      .filter(Boolean)
      .join(", ");

    const itemLines = cart.map(
      ({ product, quantity }) =>
        `- ${product.name} × ${quantity} = ${formatMoney(symbol, product.price_paise * quantity)}`,
    );

    const summaryLines = [
      `New Order — ${siteData.brand.name} (${orderRef})`,
      "",
      ...itemLines,
      "",
      `Subtotal: ${formatMoney(symbol, subtotalPaise)}`,
      `Delivery: ${deliveryLabel}`,
      `Total: ${formatMoney(symbol, totalPaise)}`,
      `Preferred Payment: ${paymentMethod}`,
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      ...(email.trim() ? [`Email: ${email.trim()}`] : []),
      `Address: ${addressLine}`,
      ...(notes.trim() ? [`Notes: ${notes.trim()}`] : []),
    ];

    const summaryText = summaryLines.join("\n");
    const whatsappUrl = buildWhatsAppUrl(siteData.contactMeta.whatsappNumber, summaryText);

    if (!whatsappUrl) {
      setError("WhatsApp order number is not configured yet. Please save it in Cauvery Wellness Admin and publish.");
      return;
    }

    setConfirmation({
      orderRef,
      totalFormatted: formatMoney(symbol, totalPaise),
      paymentMethod,
      whatsappUrl,
      summaryText,
    });
    setCopied(false);
    clearCart();

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopySummary = () => {
    if (!confirmation?.summaryText) return;
    navigator.clipboard
      ?.writeText(confirmation.summaryText)
      .then(() => setCopied(true))
      .catch(() => {});
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your Order"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: CALM_EASE }}
            className="fixed inset-0 bg-stone-950/45 backdrop-blur-sm"
            onClick={closeDrawer}
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: CALM_EASE }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-stone-50 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-stone-200 bg-white px-6 py-4">
              <div className="flex items-center gap-2.5">
                <svg className="h-5 w-5 text-emerald-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <h2 className="font-serif text-lg font-medium text-stone-900">Your Order</h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close order drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-stone-700 hover:bg-stone-100"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {confirmation ? (
                <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-950 text-stone-50">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-emerald-950">Order Ready for WhatsApp</h3>
                  <p className="font-mono text-sm font-semibold text-emerald-900">
                    Ref: {confirmation.orderRef}
                  </p>
                  <p className="text-sm text-emerald-900">
                    Total: {confirmation.totalFormatted} ({confirmation.paymentMethod})
                  </p>
                  <p className="text-xs leading-relaxed text-emerald-900/90">
                    If WhatsApp did not open automatically, tap below to send your order message and confirm delivery.
                  </p>
                  <a
                    href={confirmation.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full bg-emerald-950 py-2.5 text-sm font-medium text-stone-50 hover:bg-emerald-900"
                  >
                    Open WhatsApp Order
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="w-full rounded-full border border-emerald-900/30 bg-white py-2.5 text-sm font-medium text-emerald-950 hover:bg-emerald-100/60"
                  >
                    {copied ? "Copied Order Summary" : "Copy Order Summary"}
                  </button>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="w-full rounded-full py-2 text-xs font-medium text-emerald-900 hover:underline"
                  >
                    Done
                  </button>
                </div>
              ) : settings?.pauseOrders ? (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
                  {settings.pauseOrdersMessage || "Orders are temporarily paused. Please reach out via our inquiry form."}
                </div>
              ) : cart.length === 0 ? (
                <p className="py-12 text-center text-sm text-stone-500">Your order bag is empty.</p>
              ) : (
                <form id="cw-checkout-form" onSubmit={handleSubmit} className="space-y-4">
                  <ul className="divide-y divide-stone-100 rounded-2xl border border-stone-200 bg-white px-4">
                    {cart.map(({ product, quantity }) => (
                      <li key={product.id} className="flex items-center justify-between gap-2 py-3.5 text-sm">
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-stone-900">{product.name}</p>
                          <p className="text-xs text-stone-500">
                            {formatMoney(symbol, product.price_paise)} each
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.id, quantity - 1)}
                            aria-label="Decrease quantity"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 text-stone-700 hover:bg-stone-100"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-xs font-semibold">{quantity}</span>
                          <button
                            type="button"
                            disabled={quantity >= product.stock_qty}
                            onClick={() => updateCartQty(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 text-stone-700 hover:bg-stone-100 disabled:opacity-40"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.id, 0)}
                            aria-label="Remove item"
                            className="ml-1 text-xs font-medium text-red-600 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-1.5 rounded-2xl border border-stone-200 bg-white p-4 text-xs">
                    <div className="flex justify-between text-stone-600">
                      <span>Subtotal</span>
                      <span>{formatMoney(symbol, subtotalPaise)}</span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>Delivery</span>
                      <span>{deliveryLabel}</span>
                    </div>
                    <div className="flex justify-between border-t border-stone-200 pt-2 text-sm font-semibold text-stone-900">
                      <span>Total</span>
                      <span>{formatMoney(symbol, totalPaise)}</span>
                    </div>
                  </div>

                  {error && (
                    <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                      {error}
                    </p>
                  )}

                  <div className="space-y-2.5 text-sm">
                    <input required placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none" />
                    <input required placeholder="Phone / WhatsApp *" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none" />
                    <input type="email" placeholder="Email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none" />
                    <textarea required rows={2} placeholder="Shipping Address *" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none" />
                    <div className="grid grid-cols-3 gap-2">
                      <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} className="rounded-xl border border-stone-300 bg-white px-2.5 py-2 text-xs focus:border-emerald-900 focus:outline-none" />
                      <input placeholder="State" value={stateName} onChange={(e) => setStateName(e.target.value)} className="rounded-xl border border-stone-300 bg-white px-2.5 py-2 text-xs focus:border-emerald-900 focus:outline-none" />
                      <input placeholder="Pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} className="rounded-xl border border-stone-300 bg-white px-2.5 py-2 text-xs focus:border-emerald-900 focus:outline-none" />
                    </div>
                    <textarea rows={2} placeholder="Delivery note (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs focus:border-emerald-900 focus:outline-none" />
                    <div className="flex gap-2.5 pt-1 text-xs font-medium">
                      {(settings?.codEnabled ?? true) && (
                        <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-xl border border-stone-300 bg-white p-2.5">
                          <input type="radio" checked={paymentMethod === "COD"} onChange={() => setPaymentMethod("COD")} />
                          Cash on Delivery
                        </label>
                      )}
                      {(settings?.upiEnabled ?? true) && (
                        <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-xl border border-stone-300 bg-white p-2.5">
                          <input type="radio" checked={paymentMethod === "UPI"} onChange={() => setPaymentMethod("UPI")} />
                          UPI Payment
                        </label>
                      )}
                    </div>
                  </div>
                </form>
              )}
            </div>

            {!confirmation && !settings?.pauseOrders && cart.length > 0 && (
              <div className="border-t border-stone-200 bg-white p-5">
                <button
                  type="submit"
                  form="cw-checkout-form"
                  className="w-full rounded-full bg-emerald-950 py-3 text-sm font-medium text-stone-50 transition hover:bg-emerald-900"
                >
                  Order on WhatsApp ({formatMoney(symbol, totalPaise)})
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
