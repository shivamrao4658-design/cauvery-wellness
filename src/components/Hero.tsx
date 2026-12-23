import { motion, type Variants } from "framer-motion";
import { useLiveSite } from "../context/LiveSiteContext";
import { CALM_EASE } from "./MotionPrimitives";

const heroContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.08,
    },
  },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: CALM_EASE,
    },
  },
};

export function Hero() {
  const { siteData } = useLiveSite();
  const { hero } = siteData;

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-emerald-950 text-stone-50"
    >
      {/* Atmospheric Background Image + Ambient Scrim */}
      <div className="absolute inset-0">
        <motion.img
          src={hero.backgroundImage.src}
          alt={hero.backgroundImage.alt}
          loading="eager"
          decoding="async"
          
          initial={{ scale: 1.06, opacity: 0.35 }}
          animate={{ scale: 1, opacity: 0.55 }}
          transition={{ duration: 1.5, ease: CALM_EASE }}
          className="h-full w-full object-cover object-center will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/70 to-emerald-950/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-emerald-950/20"
        />
      </div>

      {/* Staggered Hero Content */}
      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.p
            variants={heroItem}
            className="inline-flex items-center rounded-full border border-stone-200/25 bg-stone-50/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-stone-100 backdrop-blur-sm"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={heroItem}
            className="mt-6 font-serif text-4xl font-normal leading-[1.12] tracking-tight text-stone-50 sm:text-5xl lg:text-6xl"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-6 max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg"
          >
            {hero.subheadline}
          </motion.p>

          {/* Primary + Secondary CTAs */}
          <motion.div
            variants={heroItem}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-stone-50 px-7 py-3.5 text-sm font-medium text-emerald-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-200 active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-100 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950"
            >
              {hero.primaryCta.label}
            </a>

            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-stone-200/40 bg-transparent px-7 py-3.5 text-sm font-medium text-stone-50 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-50 hover:bg-stone-50/10 active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-100 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950"
            >
              {hero.secondaryCta.label}
            </a>
          </motion.div>

          {/* Subtle Bottom Highlights */}
          {hero.highlights.length > 0 && (
            <motion.ul
              variants={heroItem}
              className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-stone-200/20 pt-6 text-xs tracking-wide text-stone-200/90 sm:text-sm"
            >
              {hero.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-amber-200"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </motion.div>
      </div>
    </section>
  );
}


