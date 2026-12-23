import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLiveSite } from "../context/LiveSiteContext";
import type { LiveOfferingItem } from "../lib/liveSiteSync";
import { CALM_EASE, MORPH_SPRING, Reveal } from "./MotionPrimitives";

function buildWhatsAppUrl(phoneNumber: string, message: string) {
  const digitsOnly = phoneNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

export function OfferingsSection() {
  const { siteData, settings, addToCart } = useLiveSite();
  const { offerings, contactMeta } = siteData;
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedItem, setSelectedItem] = useState<LiveOfferingItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(offerings.items.map((item) => item.category))
    );
    return unique.length > 1 ? ["All", ...unique] : [];
  }, [offerings.items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All" || categories.length === 0) {
      return offerings.items;
    }
    return offerings.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, categories.length, offerings.items]);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedItem(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <section
      id={offerings.id}
      className="scroll-mt-20 border-t border-stone-200/80 bg-white py-20 text-stone-900 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Morphing Category Tabs */}
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-900">
              {offerings.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-[2.65rem]">
              {offerings.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
              {offerings.subheadline}
            </p>
          </div>

          {categories.length > 0 && (
            <div
              role="tablist"
              aria-label="Filter offerings by category"
              className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            >
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 active:scale-[0.97] ${
                      isActive
                        ? "text-stone-50"
                        : "border border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300 hover:text-emerald-950"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="offering-category-pill"
                        transition={MORPH_SPRING}
                        className="absolute inset-0 rounded-full bg-emerald-950"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          )}
        </Reveal>

        {/* Offerings Grid with Layout Morph */}
        <motion.div
          layout
          transition={MORPH_SPRING}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout="position"
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: 0.42, ease: CALM_EASE }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-50/70 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-stone-300 hover:bg-stone-50 hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="flex h-full flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-800 active:scale-[0.99]"
                >
                  {/* High-Res Image Frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      loading="lazy" decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-stone-50/90 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-emerald-950 backdrop-blur-sm">
                      {item.category}
                    </span>
                    {item.liveProduct && !item.liveProduct.available && (
                      <span className="absolute right-4 top-4 rounded-full bg-red-700 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-serif text-xl font-medium leading-snug text-stone-900 transition-colors group-hover:text-emerald-950">
                          {item.title}
                        </h3>
                        {item.price && (
                          <span className="shrink-0 text-sm font-semibold text-emerald-950">
                            {item.price}
                          </span>
                        )}
                      </div>

                      {item.durationOrSize && (
                        <p className="mt-1.5 text-xs tracking-wide text-stone-600">
                          {item.durationOrSize}
                        </p>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-stone-600">
                        {item.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-stone-200/80 pt-4 text-sm font-medium text-emerald-950">
                      <span>
                        {item.liveProduct && !item.liveProduct.available
                          ? "Currently out of stock"
                          : "View details"}
                      </span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                      >
                        →
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Smooth Animated Detail Drawer / Sheet Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
            role="dialog"
            aria-modal="true"
            aria-labelledby="offering-modal-title"
          >
            {/* Frosted Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: CALM_EASE }}
              className="fixed inset-0 bg-stone-950/45 backdrop-blur-sm"
              onClick={() => setSelectedItem(null)}
            />

            {/* Fluid Drawer Panel */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.36, ease: CALM_EASE }}
              className="relative z-10 flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-3xl bg-stone-50 shadow-2xl sm:max-h-full sm:max-w-lg sm:rounded-none sm:rounded-l-3xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-900">
                  {selectedItem.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-stone-700 transition-all hover:bg-stone-100 active:scale-95"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  >
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="18" y1="6" x2="6" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-6 py-6">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-stone-200">
                  <motion.img
                    src={selectedItem.image.src}
                    alt={selectedItem.image.alt}
                    initial={{ scale: 1.04, opacity: 0.85 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.55, ease: CALM_EASE }}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3
                      id="offering-modal-title"
                      className="font-serif text-2xl font-medium leading-tight text-stone-900 sm:text-3xl"
                    >
                      {selectedItem.title}
                    </h3>
                    {selectedItem.durationOrSize && (
                      <p className="mt-1.5 text-xs font-medium tracking-wide text-stone-600">
                        {selectedItem.durationOrSize}
                      </p>
                    )}
                  </div>
                  {selectedItem.price && (
                    <p className="shrink-0 font-serif text-xl font-medium text-emerald-950">
                      {selectedItem.price}
                    </p>
                  )}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-stone-700 sm:text-base">
                  {selectedItem.fullDescription}
                </p>

                {selectedItem.highlights.length > 0 && (
                  <div className="mt-6 rounded-2xl border border-stone-200/80 bg-white p-5">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-600">
                      What Makes It Distinct
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-stone-700">
                      {selectedItem.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-800"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-600">
                    Ideal For
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-700">
                    {selectedItem.idealFor}
                  </p>
                </div>
              </div>

              {/* Sticky Footer */}
              <div className="border-t border-stone-200 bg-white px-6 py-4">
                <div className="flex flex-col gap-3 sm:flex-row">
                  {selectedItem.liveProduct && selectedItem.liveProduct.price_paise > 0 ? (
                    <button
                      type="button"
                      disabled={!selectedItem.liveProduct.available || Boolean(settings?.pauseOrders)}
                      onClick={() => {
                        if (selectedItem.liveProduct) {
                          addToCart(selectedItem.liveProduct);
                          setSelectedItem(null);
                        }
                      }}
                      className="inline-flex flex-1 items-center justify-center rounded-full bg-emerald-950 px-5 py-3 text-sm font-medium text-stone-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-900 active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-600 disabled:hover:translate-y-0"
                    >
                      {!selectedItem.liveProduct.available
                        ? "Out of Stock"
                        : settings?.pauseOrders
                          ? "Orders Paused"
                          : "Add to Order"}
                    </button>
                  ) : null}

                  <a
                    href={buildWhatsAppUrl(
                      contactMeta.whatsappNumber,
                      selectedItem.whatsappMessage ??
                        `Hi Cauvery Wellness, I would like to inquire about ${selectedItem.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${
                      selectedItem.liveProduct && selectedItem.liveProduct.price_paise > 0
                        ? "border border-stone-300 bg-stone-50 text-stone-800 hover:bg-stone-100"
                        : "flex-1 bg-emerald-950 text-stone-50 hover:-translate-y-0.5 hover:bg-emerald-900"
                    }`}
                  >
                    {selectedItem.ctaLabel ?? "WhatsApp"}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

