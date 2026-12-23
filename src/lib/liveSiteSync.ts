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
  orderNote?: string;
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

interface RawStorefrontProduct {
  id?: unknown;
  name?: unknown;
  category?: unknown;
  price?: unknown;
  inStock?: unknown;
  stockQty?: unknown;
  summary?: unknown;
  imageUrl?: unknown;
}

interface RawStorefrontJson {
  updatedAt?: unknown;
  whatsappNumber?: unknown;
  phone?: unknown;
  email?: unknown;
  orderNote?: unknown;
  announcement?: {
    enabled?: unknown;
    text?: unknown;
    link?: unknown;
  };
  products?: RawStorefrontProduct[];
}

const RAW_BASE = (import.meta as unknown as { env?: Record<string, string> }).env?.BASE_URL || "./";
const NORMALIZED_BASE = RAW_BASE.endsWith("/") ? RAW_BASE : `${RAW_BASE}/`;
const STOREFRONT_JSON_URL = `${NORMALIZED_BASE}data/storefront.json`;

function sanitizeDigits(raw?: string): string {
  return (raw || "").replace(/[^\d]/g, "");
}

function formatPhoneDisplay(digits: string): string {
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return digits ? `+${digits}` : "";
}

function safeUrl(raw?: string): string {
  const trimmed = (raw || "").trim();
  if (!trimmed) return "";
  if (
    trimmed.startsWith("#") ||
    trimmed.startsWith("/") ||
    trimmed.startsWith("./") ||
    !trimmed.includes(":")
  ) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? trimmed : "";
  } catch {
    return "";
  }
}

function slugify(value: string, fallbackIndex: number): string {
  const slug = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return slug || `item-${fallbackIndex + 1}`;
}

function stableNumericId(input: string, fallbackIndex: number, usedIds: Set<number>): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  let numericId = (hash >>> 0) || fallbackIndex + 1;
  while (usedIds.has(numericId)) {
    numericId += 1;
  }
  usedIds.add(numericId);
  return numericId;
}

export function buildWhatsAppUrl(phoneNumber: string, text: string): string {
  const digitsOnly = sanitizeDigits(phoneNumber);
  if (!digitsOnly) return "";
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(text)}`;
}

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

function convertStorefrontJsonToPayload(raw: RawStorefrontJson): LiveSitePayload {
  const whatsappNumber = typeof raw.whatsappNumber === "string" ? sanitizeDigits(raw.whatsappNumber) : "";
  const phone = typeof raw.phone === "string" ? raw.phone.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const orderNote = typeof raw.orderNote === "string" ? raw.orderNote.trim() : "";

  const ann: NonNullable<RawStorefrontJson["announcement"]> = raw.announcement && typeof raw.announcement === "object" ? raw.announcement : {};
  const announcementText = typeof ann.text === "string" ? ann.text.trim() : "";
  const announcementEnabled = Boolean(ann.enabled) && Boolean(announcementText);
  const announcementLink = typeof ann.link === "string" ? safeUrl(ann.link) : "";

  const categoryMap = new Map<string, LiveCategory>();
  const usedIds = new Set<number>();
  const rawProducts = Array.isArray(raw.products) ? raw.products : [];

  const products: LiveProduct[] = rawProducts
    .filter((entry): entry is RawStorefrontProduct => Boolean(entry && typeof entry === "object"))
    .map((item, idx) => {
      const name = typeof item.name === "string" && item.name.trim() ? item.name.trim() : `Product ${idx + 1}`;
      const categoryName =
        typeof item.category === "string" && item.category.trim() ? item.category.trim() : "Wellness";
      const categorySlug = slugify(categoryName, idx);

      if (!categoryMap.has(categorySlug)) {
        categoryMap.set(categorySlug, {
          id: categoryMap.size + 1,
          name: categoryName,
          slug: categorySlug,
          description: "",
          sort_order: categoryMap.size,
          is_visible: true,
        });
      }

      const categoryEntry = categoryMap.get(categorySlug)!;
      const slug =
        typeof item.id === "string" && item.id.trim() ? item.id.trim() : slugify(name, idx);
      const priceNum = Number(item.price);
      const price = Number.isFinite(priceNum) ? Math.max(0, priceNum) : 0;
      const pricePaise = Math.round(price * 100);
      const qtyNum = Number(item.stockQty);
      const stockQty = Number.isFinite(qtyNum) ? Math.max(0, Math.floor(qtyNum)) : 0;
      const inStock = Boolean(item.inStock) && stockQty > 0;
      const summary = typeof item.summary === "string" ? item.summary.trim() : "";
      const imageUrl = typeof item.imageUrl === "string" ? safeUrl(item.imageUrl) : "";

      return {
        id: stableNumericId(slug, idx, usedIds),
        sku: null,
        slug,
        category_id: categoryEntry.id,
        category_name: categoryName,
        category_slug: categorySlug,
        name,
        short_summary: summary,
        description: summary,
        benefits: [],
        price_paise: pricePaise,
        price,
        compare_at_paise: null,
        compare_at_price: null,
        images: imageUrl ? [{ url: imageUrl, alt: name }] : [],
        badge: "",
        is_featured: false,
        is_published: true,
        stock_qty: stockQty,
        low_stock_threshold: 5,
        in_stock: inStock,
        available: inStock,
      };
    });

  return {
    generatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : new Date().toISOString(),
    brand: { name: "", tagline: "", logoUrl: "", faviconUrl: "", instagramUrl: "" },
    settings: {
      announcementEnabled,
      announcementText,
      announcementLink,
      announcementBg: "#065f46",
      announcementTextColor: "#ffffff",
      pauseOrders: false,
      pauseOrdersMessage: "",
      orderNote,
      currencySymbol: "₹",
      currencyCode: "INR",
      deliveryFeePaise: 0,
      freeDeliveryThresholdPaise: 0,
      codEnabled: true,
      upiEnabled: true,
      upiId: "",
      upiInstructions: "",
      paymentNote: "",
    },
    theme: { primary: "", secondary: "", accent: "", background: "", surface: "", text: "" },
    seo: { title: "", description: "", canonicalUrl: "", ogTitle: "", ogDescription: "", ogImage: "" },
    navbar: { links: [], ctaLabel: "", ctaHref: "" },
    hero: {
      badge: "",
      headline: "",
      subheadline: "",
      primaryCtaLabel: "",
      primaryCtaHref: "",
      secondaryCtaLabel: "",
      secondaryCtaHref: "",
      imageUrl: "",
      overlayOpacity: 0.55,
    },
    about: { title: "", paragraphs: [], imageUrl: "" },
    trust_indicators: { items: [] },
    process: { title: "", subtitle: "", steps: [] },
    testimonials: { title: "", subtitle: "", items: [] },
    instagram: { heading: "", handle: "", profileUrl: "", buttonText: "", posts: [] },
    contact: {
      title: "",
      subtitle: "",
      phone,
      whatsappNumber,
      whatsappDefaultMessage: "",
      email,
      address: "",
      mapEmbedUrl: "",
      mapCoordinates: "",
      hours: [],
      socials: [],
      inquiryHeading: "",
      inquiryTopics: [],
      inquirySuccessMessage: "",
    },
    footer: { description: "", columns: [], legalText: "", copyrightText: "" },
    categories: Array.from(categoryMap.values()),
    products,
  };
}

export async function fetchLiveSite(timeoutMs = 5000): Promise<LiveSitePayload | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${STOREFRONT_JSON_URL}?t=${Date.now()}`, {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return null;
    const raw = (await res.json()) as RawStorefrontJson;
    if (!raw || typeof raw !== "object") return null;
    return convertStorefrontJsonToPayload(raw);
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
            category: p.category_name || "Wellness",
            title: p.name,
            shortDescription: p.short_summary || fallbackItem?.shortDescription || "",
            fullDescription: fallbackItem?.fullDescription || p.description || p.short_summary || p.name,
            price:
              p.price_paise > 0
                ? `${currency}${(p.price_paise / 100).toLocaleString("en-IN", {
                    maximumFractionDigits: p.price_paise % 100 === 0 ? 0 : 2,
                  })}`
                : undefined,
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

  const cleanWhatsapp =
    sanitizeDigits(live.contact?.whatsappNumber) || sanitizeDigits(local.contactMeta.whatsappNumber);
  const phoneDisplay =
    live.contact?.phone || (cleanWhatsapp ? formatPhoneDisplay(cleanWhatsapp) : local.contactMeta.phoneDisplay);
  const phoneHref = live.contact?.phone
    ? `tel:${live.contact.phone.replace(/[^\d+]/g, "")}`
    : cleanWhatsapp
      ? `tel:+${cleanWhatsapp}`
      : local.contactMeta.phoneHref;

  const baseSocials: SocialLink[] = live.contact?.socials?.length
    ? live.contact.socials.map((s) => ({
        platform: mapSocialPlatform(s.platform),
        label: s.platform,
        href: s.url,
      }))
    : local.footer.socialLinks;

  const mappedSocials: SocialLink[] = baseSocials.map((social) =>
    social.platform === "whatsapp" && cleanWhatsapp
      ? { ...social, href: `https://wa.me/${cleanWhatsapp}` }
      : social,
  );

  return {
    ...local,
    brand: {
      ...local.brand,
      name: live.brand?.name || local.brand.name,
      tagline: live.brand?.tagline || local.brand.tagline,
      ...(live.brand?.logoUrl
        ? { logoMark: { src: live.brand.logoUrl, alt: live.brand.name || local.brand.name } }
        : {}),
    },
    contactMeta: {
      ...local.contactMeta,
      whatsappNumber: cleanWhatsapp,
      phoneDisplay,
      phoneHref,
      email: live.contact?.email || local.contactMeta.email,
      instagramHandle: live.instagram?.handle || local.contactMeta.instagramHandle,
      instagramUrl: live.brand?.instagramUrl || live.instagram?.profileUrl || local.contactMeta.instagramUrl,
    },
    navigation: {
      links: live.navbar?.links?.length
        ? live.navbar.links.filter((l) => l.isVisible).map(({ label, href }) => ({ label, href }))
        : local.navigation.links,
      cta: {
        label: live.navbar?.ctaLabel || local.navigation.cta.label,
        href: live.navbar?.ctaHref || local.navigation.cta.href,
      },
    },
    hero: {
      ...local.hero,
      eyebrow: live.hero?.badge || local.hero.eyebrow,
      headline: live.hero?.headline || local.hero.headline,
      subheadline: live.hero?.subheadline || local.hero.subheadline,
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
      trustIndicators: live.trust_indicators?.items?.length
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
      steps: live.process?.steps?.length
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
      items: live.testimonials?.items?.length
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
      posts: live.instagram?.posts?.length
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
      mapEmbedUrl: live.contact?.mapEmbedUrl || local.contact.mapEmbedUrl,
      mapExternalUrl: live.contact?.mapExternalUrl || local.contact.mapExternalUrl,
      generalInquiryOption: live.contact?.inquiryTopics?.[0] || local.contact.generalInquiryOption,
      businessHours: live.contact?.hours?.length
        ? live.contact.hours.map((h) => ({
            days: h.day,
            hours: h.closed ? "Closed" : [h.open, h.close].filter(Boolean).join(" – "),
          }))
        : local.contact.businessHours,
    },
    inquiryHeading: live.contact?.inquiryHeading || undefined,
    inquirySuccessMessage: live.contact?.inquirySuccessMessage || undefined,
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
