import { motion } from "framer-motion";
import { useLiveSite } from "../context/LiveSiteContext";
import {
  Reveal,
  VIEWPORT_ONCE,
  staggerContainerVariants,
  staggerItemVariants,
} from "./MotionPrimitives";

export function ExperienceSection() {
  const { siteData } = useLiveSite();
  const { experience } = siteData;

  return (
    <section
      id={experience.id}
      className="scroll-mt-20 border-t border-stone-200/80 bg-stone-100/70 py-20 text-stone-900 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-900">
            {experience.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-[2.65rem]">
            {experience.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
            {experience.subheadline}
          </p>
        </Reveal>

        <div className="relative mt-14 lg:mt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-stone-300/80 lg:block"
          />

          <motion.ol
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          >
            {experience.steps.map((step) => (
              <motion.li
                key={step.stepNumber}
                variants={staggerItemVariants}
                className="relative flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-stone-300 hover:shadow-md sm:p-7"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-emerald-900/20 bg-emerald-950 font-serif text-base text-stone-50">
                    {step.stepNumber}
                  </div>

                  <h3 className="mt-6 font-serif text-xl font-medium text-stone-900">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    {step.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-stone-100 pt-4 text-xs font-medium tracking-wide text-emerald-900">
                  {step.detail}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </div>

        <Reveal delay={0.12} className="mt-12">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-stone-200 bg-emerald-950 px-6 py-7 text-stone-50 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="font-serif text-xl font-normal sm:text-2xl">
                Not sure where to begin?
              </p>
              <p className="mt-1 text-sm text-stone-300">
                Tell us a little about your routine and we will point you toward
                the right fit.
              </p>
            </div>
            <a
              href={experience.cta.href}
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-stone-50 px-6 py-3 text-sm font-medium text-emerald-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-200 active:translate-y-0 active:scale-[0.98]"
            >
              {experience.cta.label}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}