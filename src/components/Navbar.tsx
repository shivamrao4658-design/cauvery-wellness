import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLiveSite } from "../context/LiveSiteContext";
import { CALM_EASE } from "./MotionPrimitives";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { siteData, cartCount, setCartOpen, isLive } = useLiveSite();
  const { brand, navigation } = siteData;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          isScrolled
            ? "border-stone-200/80 bg-stone-50/85 shadow-sm backdrop-blur-md"
            : "border-transparent bg-stone-50/95"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href={brand.homeHref}
            className="group flex items-center gap-3 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
          >
            {brand.logoMark ? (
              <img
                src={brand.logoMark.src}
                alt={brand.logoMark.alt}
                className="h-9 w-9 rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-950 font-serif text-sm text-stone-50 transition-transform duration-300 group-hover:scale-105"
              >
                {brand.name.charAt(0)}
              </span>
            )}
            <div className="flex flex-col">
              <span className="font-serif text-lg font-medium tracking-tight text-stone-900">
                {brand.name}
              </span>
              <span className="hidden text-[11px] tracking-wide text-stone-600 sm:block">
                {brand.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-sm font-medium text-stone-600 transition-colors duration-200 hover:text-emerald-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 rounded-sm"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-emerald-900 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Order Bag + Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {(isLive || cartCount > 0) && (
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label={`Open order bag (${cartCount} items)`}
                className="relative inline-flex h-10 items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 text-sm font-medium text-stone-800 transition-all duration-200 hover:border-emerald-900 hover:text-emerald-950 active:scale-95"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span className="hidden sm:inline">Order</span>
                {cartCount > 0 && (
                  <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-emerald-950 px-1.5 text-[11px] font-semibold text-stone-50">
                    {cartCount}
                  </span>
                )}
              </button>
            )}
            <a
              href={navigation.cta.href}
              className="hidden rounded-full bg-emerald-950 px-5 py-2.5 text-sm font-medium text-stone-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-900 active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2 md:inline-flex"
            >
              {navigation.cta.label}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 text-stone-800 transition-all duration-200 hover:bg-stone-100 active:scale-95 md:hidden"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div
            className="fixed inset-0 z-50 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: CALM_EASE }}
              className="fixed inset-0 bg-stone-950/40 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              id="mobile-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: CALM_EASE }}
              className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between bg-stone-50 px-6 py-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-stone-200 pb-5">
                  <span className="font-serif text-lg font-medium text-stone-900">
                    {brand.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-stone-700 transition-colors hover:bg-stone-100 active:scale-95"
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

                <nav aria-label="Mobile" className="mt-8 flex flex-col gap-1.5">
                  {navigation.links.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.05 + index * 0.04,
                        ease: CALM_EASE,
                      }}
                      className="rounded-lg px-3 py-3 text-base font-medium text-stone-800 transition-colors hover:bg-stone-100 hover:text-emerald-950"
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="border-t border-stone-200 pt-6">
                <a
                  href={navigation.cta.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-full bg-emerald-950 px-5 py-3 text-sm font-medium text-stone-50 transition-all hover:bg-emerald-900 active:scale-[0.98]"
                >
                  {navigation.cta.label}
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
