import { type FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLiveSite } from "../context/LiveSiteContext";
import { submitInquiryToApi } from "../lib/liveSiteSync";
import { CALM_EASE, Reveal } from "./MotionPrimitives";

interface FormState {
  name: string;
  contact: string;
  offering: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

function isValidEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const digitsOnly = trimmed.replace(/[^\d]/g, "");
  return emailPattern.test(trimmed) || digitsOnly.length >= 10;
}

function buildWhatsAppUrl(phoneNumber: string, text: string) {
  const digitsOnly = phoneNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(text)}`;
}

export function ContactSection() {
  const { siteData, isLive } = useLiveSite();
  const { contact, contactMeta, offerings } = siteData;

  const offeringOptions = [
    contact.generalInquiryOption,
    ...offerings.items.map((item) => item.title),
  ];

  const [form, setForm] = useState<FormState>({
    name: "",
    contact: "",
    offering: offeringOptions[0],
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!form.contact.trim()) {
      nextErrors.contact = "Please enter an email address or phone number.";
    } else if (!isValidEmailOrPhone(form.contact)) {
      nextErrors.contact =
        "Enter a valid email address or a 10-digit phone number.";
    }
    if (!form.offering) {
      nextErrors.offering = "Please choose an offering or topic.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message =
        "Please share a short note (at least 10 characters) so we can help.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const trimmedContact = form.contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);

    if (isLive) {
      try {
        await submitInquiryToApi({
          name: form.name.trim(),
          email: isEmail ? trimmedContact : "",
          phone: isEmail ? "" : trimmedContact,
          topic: form.offering,
          message: form.message.trim(),
        });
      } catch {
        // Keep confirmation + WhatsApp copy working even if backend is temporarily unreachable
      }
    }

    setSubmitting(false);
    setSubmittedData({ ...form });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm({
      name: "",
      contact: "",
      offering: offeringOptions[0],
      message: "",
    });
  };

  return (
    <section
      id={contact.id}
      className="scroll-mt-20 border-t border-stone-200/80 bg-stone-100/70 py-20 text-stone-900 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-900">
              {contact.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight text-stone-900 sm:text-4xl">
              {contact.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              {contact.subheadline}
            </p>

            {/* One-Click Direct Channels */}
            <div className="mt-8 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(
                  contactMeta.whatsappNumber,
                  "Hi Cauvery Wellness, I would love to connect regarding your offerings."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl bg-emerald-950 px-5 py-4 text-stone-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-900 hover:shadow-md active:translate-y-0 active:scale-[0.99]"
              >
                <div>
                  <p className="text-sm font-semibold">Message on WhatsApp</p>
                  <p className="text-xs text-stone-300">
                    Fastest response for orders & consultations
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-lg transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={contactMeta.phoneHref}
                  className="flex flex-col rounded-2xl border border-stone-200/90 bg-white px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-900/40 hover:shadow-sm active:translate-y-0"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-600">
                    Call Us
                  </span>
                  <span className="mt-1 text-sm font-semibold text-stone-900">
                    {contactMeta.phoneDisplay}
                  </span>
                </a>

                <a
                  href={`mailto:${contactMeta.email}`}
                  className="flex flex-col rounded-2xl border border-stone-200/90 bg-white px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-900/40 hover:shadow-sm active:translate-y-0"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-600">
                    Email
                  </span>
                  <span className="mt-1 truncate text-sm font-semibold text-stone-900">
                    {contactMeta.email}
                  </span>
                </a>
              </div>
            </div>

            {/* Business Hours */}
            <div className="mt-8 rounded-2xl border border-stone-200/90 bg-white p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-900">
                Business Hours
              </h3>
              <dl className="mt-4 space-y-2.5 text-sm">
                {contact.businessHours.map((slot) => (
                  <div
                    key={slot.days}
                    className="flex flex-col justify-between gap-0.5 border-b border-stone-100 pb-2.5 last:border-b-0 last:pb-0 sm:flex-row sm:gap-4"
                  >
                    <dt className="font-medium text-stone-800">{slot.days}</dt>
                    <dd className="text-stone-600">{slot.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Optional Map Container */}
            {(contact.mapEmbedUrl || contact.mapExternalUrl) && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-stone-200/90 bg-white">
                {contact.mapEmbedUrl ? (
                  <iframe
                    src={contact.mapEmbedUrl}
                    title={`${siteData.brand.name} Location Map`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-52 w-full border-0"
                  />
                ) : (
                  <div className="flex items-center justify-between gap-4 p-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-600">
                        {contact.locationLabel}
                      </p>
                      <p className="mt-1 text-sm text-stone-700">
                        {contact.address}
                      </p>
                    </div>
                    {contact.mapExternalUrl && (
                      <a
                        href={contact.mapExternalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 rounded-full border border-stone-300 px-4 py-2 text-xs font-medium text-stone-800 transition-colors hover:bg-stone-100 active:scale-95"
                      >
                        Open Map ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}
          </Reveal>

          {/* Right Column: Form / Confirmation Morph */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-sm sm:p-10">
              <AnimatePresence mode="wait">
                {submittedData ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: CALM_EASE }}
                    role="status"
                    aria-live="polite"
                    className="py-6 text-left sm:py-8"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-950 text-stone-50">
                      <svg
                        className="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-normal text-stone-900 sm:text-3xl">
                      Thank you, {submittedData.name}.
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-stone-600">
                      Your inquiry regarding{" "}
                      <span className="font-medium text-stone-900">
                        {submittedData.offering}
                      </span>{" "}
                      has been recorded. We will respond via{" "}
                      <span className="font-medium text-stone-900">
                        {submittedData.contact}
                      </span>{" "}
                      within one business day.
                    </p>

                    <div className="mt-6 rounded-2xl border border-stone-200 bg-stone-50 p-4 text-sm text-stone-700">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-600">
                        Your Note
                      </p>
                      <p className="mt-1.5 leading-relaxed">
                        {submittedData.message}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={buildWhatsAppUrl(
                          contactMeta.whatsappNumber,
                          `Hi Cauvery Wellness, my name is ${submittedData.name}. I'm inquiring about: ${submittedData.offering}.\n\n${submittedData.message}\n\nContact: ${submittedData.contact}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-full bg-emerald-950 px-6 py-3 text-sm font-medium text-stone-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-900 active:translate-y-0 active:scale-[0.98]"
                      >
                        Send Copy on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center rounded-full border border-stone-300 px-6 py-3 text-sm font-medium text-stone-800 transition-all duration-200 hover:bg-stone-100 active:scale-[0.98]"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: CALM_EASE }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-serif text-2xl font-normal text-stone-900">
                        {siteData.inquiryHeading || "Send an Inquiry"}
                      </h3>
                      <p className="mt-1 text-sm text-stone-600">
                        Share what you are looking for and we will get back with
                        thoughtful guidance.
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700"
                        >
                          Full Name *
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => updateField("name", e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "inquiry-name-error" : undefined
                          }
                          placeholder="e.g., Ananya Iyer"
                          className={`mt-2 block w-full rounded-xl border bg-stone-50/70 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-500 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.name
                              ? "border-red-500 focus:ring-red-200"
                              : "border-stone-300 focus:border-emerald-900 focus:ring-emerald-900/15"
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="inquiry-name-error"
                            className="mt-1.5 text-xs text-red-700"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-contact"
                          className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700"
                        >
                          Email or Phone *
                        </label>
                        <input
                          id="inquiry-contact"
                          type="text"
                          value={form.contact}
                          onChange={(e) =>
                            updateField("contact", e.target.value)
                          }
                          aria-invalid={Boolean(errors.contact)}
                          aria-describedby={
                            errors.contact ? "inquiry-contact-error" : undefined
                          }
                          placeholder="you@example.com or +91 98..."
                          className={`mt-2 block w-full rounded-xl border bg-stone-50/70 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-500 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.contact
                              ? "border-red-500 focus:ring-red-200"
                              : "border-stone-300 focus:border-emerald-900 focus:ring-emerald-900/15"
                          }`}
                        />
                        {errors.contact && (
                          <p
                            id="inquiry-contact-error"
                            className="mt-1.5 text-xs text-red-700"
                          >
                            {errors.contact}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-offering"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700"
                      >
                        Selected Offering *
                      </label>
                      <select
                        id="inquiry-offering"
                        value={form.offering}
                        onChange={(e) =>
                          updateField("offering", e.target.value)
                        }
                        aria-invalid={Boolean(errors.offering)}
                        className="mt-2 block w-full rounded-xl border border-stone-300 bg-stone-50/70 px-4 py-3 text-sm text-stone-900 transition-colors focus:border-emerald-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-900/15"
                      >
                        {offeringOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-700"
                      >
                        Message *
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => updateField("message", e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "inquiry-message-error" : undefined
                        }
                        placeholder="Tell us about your routine, goals, or any questions about ingredients and availability..."
                        className={`mt-2 block w-full resize-y rounded-xl border bg-stone-50/70 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-500 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.message
                            ? "border-red-500 focus:ring-red-200"
                            : "border-stone-300 focus:border-emerald-900 focus:ring-emerald-900/15"
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="inquiry-message-error"
                          className="mt-1.5 text-xs text-red-700"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center rounded-full bg-emerald-950 px-7 py-3.5 text-sm font-medium text-stone-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-900 hover:shadow-md active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2 disabled:opacity-60 sm:w-auto"
                    >
                      {submitting ? "Sending..." : "Submit Inquiry"}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
