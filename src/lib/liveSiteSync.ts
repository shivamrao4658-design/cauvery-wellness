import type { SiteData, OfferingItem, SocialLink } from "../data/siteData";

export interface LiveProductImage {
  url: string;
  alt: string;
}

export interface LiveProduct {
  id: number;
  sku: string | null;
  slug: string;
  category_id: number | null;
  category_name: string | null;
  category_slug: string | null;
  name: string;
  short_summary: string;
  description: string;
  benefits: string[];
  price_paise: number;
  price: number;
  compare_at_paise: number | null;
  compare_at_price: number | null;
  images: LiveProductImage[];
  badge: string;
  is_featured: boolean;
  is_published: boolean;
  stock_qty: number;
  low_stock_threshold: number;
  in_stock: boolean;
  available: boolean;
}

export interface LiveOfferingItem extends OfferingItem {
  liveProduct?: LiveProduct;
  inStock?: boolean;
  stockQty?: number;
  available?: boolean;
}

export interface LiveCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  sort_order: number;
  is_visible: boolean;
}

export interface LiveSettings {
  announcementEnabled: boolean;
  announcementText: string;
  announcementLink: string;
  announcementBg: string;
  announcementTextColor: string;
  pauseOrders: boolean;
  pauseOrdersMessage: string;
  currencySymbol: string;
  currencyCode: string;
  deliveryFeePaise: number;
  freeDeliveryThresholdPaise: number;
  codEnabled: boolean;
  upiEnabled: boolean;
  upiId: string;
  upiInstructions: string;
  paymentNote: string;
}

export interface LiveTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
}

export interface LiveSeo {
  title: string;
  description: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
}

export interface LiveSitePayload {
  generatedAt: string;
  brand: { name: string; tagline: string; logoUrl: string; faviconUrl: string; instagramUrl: string };
  settings: LiveSettings;
  theme: LiveTheme;
  seo: LiveSeo;
  navbar: { links: Array<{ id: string; label: string; href: string; isVisible: boolean }>; ctaLabel: string; ctaHref: string };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    imageUrl: string;
    overlayOpacity: number;
    highlights?: string[];
  };
  about: {
    title: string;
    lead?: string;
    paragraphs: string[];
    philosophyQuote?: string;
    imageUrl: string;
    secondaryImageUrl?: string;
  };
  trust_indicators: {
    items: Array<{ id: string; value: string; label: string; description?: string; icon?: string }>;
  };
  process: {
    title: string;
    subtitle: string;
    steps: Array<{ id: string; number: string; title: string; description: string; icon?: string; imageUrl?: string; isVisible: boolean }>;
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: Array<{ id: string; name: string; role: string; offering?: string; rating: number; quote: string; avatarUrl?: string; isVisible: boolean }>;
  };
  instagram: {
    heading: string;
    subtitle?: string;
    handle: string;
    profileUrl: string;
    buttonText: string;
    posts: Array<{ id: string; imageUrl: string; caption: string; postUrl: string }>;
  };
  contact: {
    title: string;
    subtitle: string;
    phone: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    email: string;
    address: string;
    mapEmbedUrl: string;
    mapExternalUrl?: string;
    mapCoordinates: string;
    hours: Array<{ day: string; open: string; close: string; closed: boolean }>;
    socials: Array<{ platform: string; url: string }>;
    inquiryHeading: string;
    inquiryTopics: string[];
    inquirySuccessMessage: string;
  };
  footer: {
    description: string;
    columns: Array<{ title: string; links: Array<{ label: string; href: string }> }>;
    legalText: string;
    copyrightText: string;
  };
  categories: LiveCategory[];
  products: LiveProduct[];
}

export interface LiveMergedSiteData extends Omit<SiteData, "offerings"> {
  offerings: Omit<SiteData["offerings"], "items"> & {
    items: LiveOfferingItem[];
  };
  heroOverlayOpacity?: number;
  inquiryHeading?: string;
  inquirySuccessMessage?: string;
}

export const API_BASE = (
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_BASE_URL || ""
).replace(/\/+$/, "");

export function applyThemeTokens(theme?: Partial<LiveTheme>): void {
  if (!theme) return;
  const root = document.documentElement;
  if (theme.primary) root.style.setProperty("--cw-primary", theme.primary);
  if (theme.secondary) root.style.setProperty("--cw-secondary", theme.secondary);
  if (theme.accent) root.style.setProperty("--cw-accent", theme.accent);
  if (theme.background) {
    root.style.setProperty("--cw-bg", theme.background);
    document.body.style.backgroundColor = theme.background;
  }
  if (theme.surface) root.style.setProperty("--cw-surface", theme.surface);
  if (theme.text) {
    root.style.setProperty("--cw-text", theme.text);
    document.body.style.color = theme.text;
  }
}

function setMetaTag(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

export function applySeoAndFavicon(seo?: Partial<LiveSeo>, faviconUrl?: string): void {
  if (seo?.title) document.title = seo.title;
  if (seo?.description) setMetaTag('meta[name="description"]', { name: "description", content: seo.description });
  if (seo?.ogTitle) setMetaTag('meta[property="og:title"]', { property: "og:title", content: seo.ogTitle });
  if (seo?.ogDescription) setMetaTag('meta[property="og:description"]', { property: "og:description", content: seo.ogDescription });
  if (seo?.ogImage) setMetaTag('meta[property="og:image"]', { property: "og:image", content: seo.ogImage });

  if (faviconUrl) {
    let link = document.head.querySelector('link[rel="icon"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = faviconUrl;
  }
}

export async function fetchLiveSite(timeoutMs = 5000): Promise<LiveSitePayload | null> {
  if (!API_BASE) return null;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}/api/site`, {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return null;
    const payload = (await res.json()) as LiveSitePayload;
    applyThemeTokens(payload.theme);
    applySeoAndFavicon(payload.seo, payload.brand?.faviconUrl);
    return payload;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

function mapSocialPlatform(raw: string): SocialLink["platform"] {
  const lower = raw.toLowerCase();
  if (lower.includes("insta")) return "instagram";
  if (lower.includes("whats")) return "whatsapp";
  return "email";
}

export function mergeLiveOntoLocalSiteData(local: SiteData, live: LiveSitePayload | null): LiveMergedSiteData {
  if (!live) return local;
  const currency = live.settings?.currencySymbol || "₹";

  const quickCol = live.footer?.columns?.[0];
  const policyCol = live.footer?.columns?.[1];

  const mappedOfferings: LiveOfferingItem[] =
    live.products.length > 0
      ? live.products.map((p) => {
          const fallbackItem = local.offerings.items.find((x) => x.id === p.slug);
          return {
            id: p.slug,
            category: p.category_name || "General",
            title: p.name,
            shortDescription: p.short_summary,
            fullDescription: p.description,
            price: p.price_paise > 0 ? `${currency}${(p.price_paise / 100).toLocaleString("en-IN")}` : undefined,
            durationOrSize: p.badge || fallbackItem?.durationOrSize,
            image: {
              src: p.images?.[0]?.url || fallbackItem?.image.src || "images/product-placeholder.svg",
              alt: p.images?.[0]?.alt || p.name,
            },
            highlights: p.benefits.length ? p.benefits : (fallbackItem?.highlights ?? []),
            idealFor: fallbackItem?.idealFor || "Daily calm and balanced botanical care.",
            whatsappMessage:
              fallbackItem?.whatsappMessage || `Hi Cauvery Wellness, I'd like to inquire about ${p.name}.`,
            ctaLabel: fallbackItem?.ctaLabel,
            liveProduct: p,
            inStock: p.in_stock,
            stockQty: p.stock_qty,
            available: p.available,
          };
        })
      : local.offerings.items;

  const mappedSocials: SocialLink[] =
    live.contact?.socials?.length
      ? live.contact.socials.map((s) => ({
          platform: mapSocialPlatform(s.platform),
          label: s.platform,
          href: s.url,
        }))
      : local.footer.socialLinks;

  return {
    ...local,
    brand: {
      ...local.brand,
      name: live.brand?.name || local.brand.name,
      tagline: live.brand?.tagline ?? local.brand.tagline,
      ...(live.brand?.logoUrl
        ? { logoMark: { src: live.brand.logoUrl, alt: live.brand.name || local.brand.name } }
        : {}),
    },
    contactMeta: {
      ...local.contactMeta,
      whatsappNumber: live.contact?.whatsappNumber || local.contactMeta.whatsappNumber,
      phoneDisplay: live.contact?.phone || local.contactMeta.phoneDisplay,
      phoneHref: live.contact?.phone
        ? `tel:${live.contact.phone.replace(/[^\d+]/g, "")}`
        : local.contactMeta.phoneHref,
      email: live.contact?.email || local.contactMeta.email,
      instagramHandle: live.instagram?.handle || local.contactMeta.instagramHandle,
      instagramUrl: live.brand?.instagramUrl || live.instagram?.profileUrl || local.contactMeta.instagramUrl,
    },
    navigation: {
      links:
        live.navbar?.links?.length
          ? live.navbar.links.filter((l) => l.isVisible).map(({ label, href }) => ({ label, href }))
          : local.navigation.links,
      cta: {
        label: live.navbar?.ctaLabel || local.navigation.cta.label,
        href: live.navbar?.ctaHref || local.navigation.cta.href,
      },
    },
    hero: {
      ...local.hero,
      eyebrow: live.hero?.badge ?? local.hero.eyebrow,
      headline: live.hero?.headline || local.hero.headline,
      subheadline: live.hero?.subheadline ?? local.hero.subheadline,
      primaryCta: {
        label: live.hero?.primaryCtaLabel || local.hero.primaryCta.label,
        href: live.hero?.primaryCtaHref || local.hero.primaryCta.href,
      },
      secondaryCta: {
        label: live.hero?.secondaryCtaLabel || local.hero.secondaryCta.label,
        href: live.hero?.secondaryCtaHref || local.hero.secondaryCta.href,
      },
      backgroundImage: live.hero?.imageUrl
        ? { src: live.hero.imageUrl, alt: live.hero.headline || local.hero.backgroundImage.alt }
        : local.hero.backgroundImage,
      highlights: live.hero?.highlights?.length ? live.hero.highlights : local.hero.highlights,
    },
    heroOverlayOpacity: live.hero?.overlayOpacity,
    about: {
      ...local.about,
      headline: live.about?.title || local.about.headline,
      lead: live.about?.lead || local.about.lead,
      paragraphs: live.about?.paragraphs?.length ? live.about.paragraphs : local.about.paragraphs,
      philosophyQuote: live.about?.philosophyQuote || local.about.philosophyQuote,
      primaryImage: live.about?.imageUrl
        ? { src: live.about.imageUrl, alt: live.about.title || local.about.primaryImage.alt }
        : local.about.primaryImage,
      secondaryImage: live.about?.secondaryImageUrl
        ? { src: live.about.secondaryImageUrl, alt: local.about.secondaryImage.alt }
        : local.about.secondaryImage,
      trustIndicators:
        live.trust_indicators?.items?.length
          ? live.trust_indicators.items.map((it) => {
              const fb = local.about.trustIndicators.find((x) => x.label === it.label);
              return {
                value: it.value,
                label: it.label,
                description: it.description || fb?.description || "",
              };
            })
          : local.about.trustIndicators,
    },
    offerings: {
      ...local.offerings,
      items: mappedOfferings,
    },
    experience: {
      ...local.experience,
      headline: live.process?.title || local.experience.headline,
      subheadline: live.process?.subtitle || local.experience.subheadline,
      steps:
        live.process?.steps?.length
          ? live.process.steps
              .filter((s) => s.isVisible)
              .map((s) => ({
                stepNumber: s.number,
                title: s.title,
                description: s.description,
                detail: s.icon || "",
              }))
          : local.experience.steps,
    },
    testimonials: {
      ...local.testimonials,
      headline: live.testimonials?.title || local.testimonials.headline,
      subheadline: live.testimonials?.subtitle || local.testimonials.subheadline,
      items:
        live.testimonials?.items?.length
          ? live.testimonials.items
              .filter((t) => t.isVisible)
              .map((t) => ({
                id: t.id,
                quote: t.quote,
                author: t.name,
                location: t.role,
                offering: t.offering || "Verified Client",
                rating: t.rating,
              }))
          : local.testimonials.items,
    },
    instagram: {
      ...local.instagram,
      headline: live.instagram?.heading || local.instagram.headline,
      subheadline: live.instagram?.subtitle || local.instagram.subheadline,
      ctaLabel: live.instagram?.buttonText || local.instagram.ctaLabel,
      posts:
        live.instagram?.posts?.length
          ? live.instagram.posts.map((post) => ({
              id: post.id,
              image: { src: post.imageUrl, alt: post.caption || "Cauvery Wellness post" },
              caption: post.caption,
              href: post.postUrl,
            }))
          : local.instagram.posts,
    },
    contact: {
      ...local.contact,
      headline: live.contact?.title || local.contact.headline,
      subheadline: live.contact?.subtitle || local.contact.subheadline,
      address: live.contact?.address || local.contact.address,
      mapEmbedUrl: live.contact?.mapEmbedUrl ?? local.contact.mapEmbedUrl,
      mapExternalUrl: live.contact?.mapExternalUrl || local.contact.mapExternalUrl,
      generalInquiryOption: live.contact?.inquiryTopics?.[0] || local.contact.generalInquiryOption,
      businessHours:
        live.contact?.hours?.length
          ? live.contact.hours.map((h) => ({
              days: h.day,
              hours: h.closed ? "Closed" : [h.open, h.close].filter(Boolean).join(" – "),
            }))
          : local.contact.businessHours,
    },
    inquiryHeading: live.contact?.inquiryHeading,
    inquirySuccessMessage: live.contact?.inquirySuccessMessage,
    footer: {
      ...local.footer,
      description: live.footer?.description || local.footer.description,
      quickLinks: quickCol?.links?.length ? quickCol.links : local.footer.quickLinks,
      policyLinks: policyCol?.links?.length ? policyCol.links : local.footer.policyLinks,
      socialLinks: mappedSocials,
      copyrightHolder: live.footer?.copyrightText
        ? live.footer.copyrightText.replace(/^©\s*/, "").replace(/\.\s*All rights reserved\.?$/i, "")
        : local.footer.copyrightHolder,
    },
  };
}

export interface SubmitOrderInput {
  customer_name: string;
  customer_email?: string;
  customer_phone: string;
  shipping_address: string;
  city?: string;
  state?: string;
  pincode?: string;
  payment_method: "COD" | "UPI";
  customer_notes?: string;
  items: Array<{ product_id?: number; slug?: string; quantity: number }>;
  website?: string;
}

export async function submitOrderToApi(payload: SubmitOrderInput) {
  if (!API_BASE) {
    throw new Error("Live ordering backend is not configured (VITE_API_BASE_URL missing).");
  }
  const res = await fetch(`${API_BASE}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || `Order failed (${res.status})`);
  return body as {
    ok: boolean;
    order_code: string;
    subtotal_paise: number;
    delivery_fee_paise: number;
    total_paise: number;
    total: number;
    payment_method: "COD" | "UPI";
    upi_id?: string;
    upi_instructions?: string;
  };
}

export async function submitInquiryToApi(payload: {
  name: string;
  email?: string;
  phone?: string;
  topic?: string;
  message: string;
  website?: string;
}) {
  if (!API_BASE) throw new Error("Inquiry API is not configured.");
  const res = await fetch(`${API_BASE}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || `Inquiry failed (${res.status})`);
  return body as { ok: boolean; id: number };
}
