import { motion } from "framer-motion";
import { useLiveSite } from "../context/LiveSiteContext";
import {
  Reveal,
  VIEWPORT_ONCE,
  staggerContainerVariants,
  staggerItemVariants,
} from "./MotionPrimitives";

export function InstagramStrip() {
  const { siteData } = useLiveSite();
  const { instagram, contactMeta } = siteData;

  return (
    <section
      id={instagram.id}
      className="border-t border-stone-200/80 bg-white py-20 text-stone-900 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-900">
              {instagram.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-tight tracking-tight text-stone-900 sm:text-4xl">
              {instagram.headline}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-stone-600">
              {instagram.subheadline}
            </p>
          </div>

          <a
            href={contactMeta.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-emerald-950 bg-emerald-950 px-6 py-3 text-sm font-medium text-stone-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-900 active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span>{instagram.ctaLabel}</span>
          </a>
        </Reveal>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 lg:grid-cols-5"
        >
          {instagram.posts.map((post) => (
            <motion.a
              key={post.id}
              variants={staggerItemVariants}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square w-60 shrink-0 snap-start overflow-hidden rounded-2xl bg-stone-200 transition-shadow duration-300 hover:shadow-md sm:w-auto"
            >
              <img
                src={post.image.src}
                alt={post.image.alt}
                loading="lazy" decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-emerald-950/75 via-emerald-950/15 to-transparent p-4 opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 group-focus-visible:opacity-100">
                <p className="translate-y-1.5 text-xs font-medium leading-snug text-stone-50 transition-transform duration-300 ease-out group-hover:translate-y-0">
                  {post.caption}
                </p>
                <span className="mt-1 translate-y-1.5 text-[11px] tracking-wide text-stone-200 transition-transform duration-300 ease-out group-hover:translate-y-0">
                  {contactMeta.instagramHandle} ↗
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

