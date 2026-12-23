import { motion } from "framer-motion";
import { useLiveSite } from "../context/LiveSiteContext";
import {
  Reveal,
  VIEWPORT_ONCE,
  staggerContainerVariants,
  staggerItemVariants,
} from "./MotionPrimitives";

export function AboutSection() {
  const { siteData } = useLiveSite();
  const { about } = siteData;

  return (
    <section
      id={about.id}
      className="scroll-mt-20 bg-stone-50 py-20 text-stone-900 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy */}
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-900">
              {about.eyebrow}
            </p>

            <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-[2.65rem]">
              {about.headline}
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-stone-700">
              {about.lead}
            </p>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-600">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-8 border-l-2 border-emerald-900/60 pl-5 font-serif text-lg italic leading-relaxed text-stone-800">
              “{about.philosophyQuote}”
            </blockquote>
          </Reveal>

          {/* Clean Asymmetric Imagery */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="grid grid-cols-12 items-end gap-4 sm:gap-6">
              <div className="group col-span-8 aspect-[4/5] overflow-hidden rounded-2xl bg-stone-200">
                <img
                  src={about.primaryImage.src}
                  alt={about.primaryImage.alt}
                  loading="lazy" decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="group col-span-4 mb-6 aspect-[3/4] overflow-hidden rounded-2xl bg-stone-200 sm:mb-10">
                <img
                  src={about.secondaryImage.src}
                  alt={about.secondaryImage.alt}
                  loading="lazy" decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Staggered Trust Indicators */}
        <div className="mt-16 border-t border-stone-200 pt-12 sm:mt-20 sm:pt-14">
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          >
            {about.trustIndicators.map((indicator) => (
              <motion.div
                key={indicator.label}
                variants={staggerItemVariants}
                className="rounded-2xl border border-stone-200/80 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-stone-300 hover:shadow-md"
              >
                <p className="font-serif text-2xl font-medium tracking-tight text-emerald-950">
                  {indicator.value}
                </p>
                <h3 className="mt-2 text-sm font-semibold text-stone-900">
                  {indicator.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {indicator.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
