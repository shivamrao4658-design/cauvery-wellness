import { type FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { type SocialLink } from "../data/siteData";
import { useLiveSite } from "../context/LiveSiteContext";
import { CALM_EASE, Reveal } from "./MotionPrimitives";

function SocialIcon({ platform }: { platform: SocialLink["platform"] }) {
  if (platform === "instagram") {
    return (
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
    );
  }

  if (platform === "whatsapp") {
    return (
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
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    );
  }

  return (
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
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function Footer() {
  const { siteData } = useLiveSite();
  const { brand, footer } = siteData;
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const currentYear = new Date().getFullYear();

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!validEmail) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-emerald-950 text-stone-200">
      <Reveal y={14} className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href={brand.homeHref}
              className="group inline-flex items-center gap-3 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-200"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-50 font-serif text-sm text-emerald-950 transition-transform duration-300 group-hover:scale-105"
              >
                {brand.name.charAt(0)}
              </span>
              <span className="font-serif text-xl font-normal text-stone-50">
                {brand.name}
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-300">
              {footer.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              {footer.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.platform === "email" ? undefined : "_blank"}
                  rel={
                    social.platform === "email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200/20 text-stone-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-50 hover:bg-stone-50 hover:text-emerald-950 active:translate-y-0 active:scale-95"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-stone-300 transition-colors hover:text-stone-50"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
              {footer.newsletterHeading}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-stone-300">
              {footer.newsletterCopy}
            </p>

            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.p
                  key="subscribed"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: CALM_EASE }}
                  role="status"
                  className="mt-5 rounded-2xl border border-stone-200/20 bg-stone-50/10 px-4 py-3 text-sm text-stone-100"
                >
                  Thank you for joining. Watch your inbox for our next seasonal
                  note.
                </motion.p>
              ) : (
                <motion.form
                  key="newsletter-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubscribe}
                  noValidate
                  className="mt-5 flex flex-col gap-3 sm:flex-row"
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter your email"
                    aria-invalid={Boolean(error)}
                    className="w-full flex-1 rounded-full border border-stone-200/25 bg-stone-50/10 px-5 py-3 text-sm text-stone-50 placeholder:text-stone-300 transition-colors focus:border-stone-50 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-stone-50 px-6 py-3 text-sm font-medium text-emerald-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-200 active:translate-y-0 active:scale-[0.98]"
                  >
                    Subscribe
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            {error && <p className="mt-2 text-xs text-amber-200">{error}</p>}
          </div>
        </div>

        {/* Bottom Copyright & Policies */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-stone-200/15 pt-8 text-xs text-stone-400 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {footer.copyrightHolder}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-6">
            {footer.policyLinks.map((policy) => (
              <li key={policy.label}>
                <a
                  href={policy.href}
                  className="transition-colors hover:text-stone-200"
                >
                  {policy.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </footer>
  );
}
