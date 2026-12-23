import { type TouchEvent, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLiveSite } from "../context/LiveSiteContext";
import { CALM_EASE, MORPH_SPRING, Reveal } from "./MotionPrimitives";

export function TestimonialsSection() {
  const { siteData } = useLiveSite();
  const { testimonials } = siteData;
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const touchStartX = useRef<number | null>(null);
  const total = testimonials.items.length;

  if (total === 0) return null;

  const safeIndex = activeIndex >= total ? 0 : activeIndex;
  const activeItem = testimonials.items[safeIndex];

  const goPrev = () => {
    setSlide(([prev]) => [prev === 0 ? total - 1 : prev - 1, -1]);
  };

  const goNext = () => {
    setSlide(([prev]) => [prev === total - 1 ? 0 : prev + 1, 1]);
  };

  const goTo = (index: number) => {
    setSlide(([prev]) => [index, index >= prev ? 1 : -1]);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = touchStartX.current - event.changedTouches[0].clientX;
    if (deltaX > 45) goNext();
    if (deltaX < -45) goPrev();
    touchStartX.current = null;
  };

  return (
    <section
      id={testimonials.id}
      className="scroll-mt-20 border-t border-stone-200/80 bg-stone-50 py-20 text-stone-900 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-900">
              {testimonials.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-[2.65rem]">
              {testimonials.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
              {testimonials.subheadline}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 transition-all duration-200 hover:border-emerald-900 hover:bg-emerald-950 hover:text-stone-50 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 transition-all duration-200 hover:border-emerald-900 hover:bg-emerald-950 hover:text-stone-50 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </Reveal>

        {/* Swipeable Animated Card */}
        <Reveal delay={0.08} className="mt-12">
          <div
            className="overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-sm"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={activeItem.id}
                initial={{ opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.42, ease: CALM_EASE }}
                className="w-full px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16"
              >
                <div className="mx-auto max-w-3xl">
                  <div
                    className="flex items-center gap-1 text-emerald-900"
                    aria-label={`${activeItem.rating} out of 5 stars`}
                  >
                    {Array.from({ length: activeItem.rating }).map((_, idx) => (
                      <svg
                        key={idx}
                        className="h-4 w-4 fill-current"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.176 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                      </svg>
                    ))}
                  </div>

                  <blockquote className="mt-6 font-serif text-2xl font-normal leading-relaxed text-stone-900 sm:text-3xl sm:leading-snug">
                    “{activeItem.quote}”
                  </blockquote>

                  <figcaption className="mt-8 flex flex-col gap-3 border-t border-stone-200/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-base font-semibold text-stone-900">
                        {activeItem.author}
                      </p>
                      <p className="text-sm text-stone-600">
                        {activeItem.location}
                      </p>
                    </div>
                    <span className="inline-flex w-fit items-center rounded-full border border-stone-200 bg-stone-50 px-3.5 py-1 text-xs font-medium text-emerald-950">
                      {activeItem.offering}
                    </span>
                  </figcaption>
                </div>
              </motion.figure>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Morphing Pagination Dots */}
        <div className="mt-6 flex items-center justify-between">
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Choose review"
          >
            {testimonials.items.map((item, index) => {
              const isActive = index === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View review by ${item.author}`}
                  onClick={() => goTo(index)}
                  className="relative flex h-6 items-center px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 rounded-full"
                >
                  <span
                    className={`block h-2 rounded-full transition-colors ${
                      isActive ? "w-8 bg-transparent" : "w-2 bg-stone-300 hover:bg-stone-400"
                    }`}
                  />
                  {isActive && (
                    <motion.span
                      layoutId="testimonial-active-dot"
                      transition={MORPH_SPRING}
                      className="absolute inset-x-1 h-2 rounded-full bg-emerald-950"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium tracking-wider text-stone-600">
            {String(safeIndex + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </p>
        </div>
      </div>
    </section>
  );
}
