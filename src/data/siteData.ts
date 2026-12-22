export interface NavLink {
  label: string;
  href: string;
}

export interface ActionLink {
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface TrustIndicator {
  value: string;
  label: string;
  description: string;
}

export interface OfferingItem {
  id: string;
  category: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  price?: string;
  durationOrSize?: string;
  image: ImageAsset;
  highlights: string[];
  idealFor: string;
  whatsappMessage?: string;
  ctaLabel?: string;
}

export interface ExperienceStep {
  stepNumber: string;
  title: string;
  description: string;
  detail: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  offering: string;
  rating: number;
}

export interface InstagramPost {
  id: string;
  image: ImageAsset;
  caption: string;
  href: string;
}

export interface BusinessHour {
  days: string;
  hours: string;
}

export interface SocialLink {
  platform: "instagram" | "whatsapp" | "email";
  label: string;
  href: string;
}

export interface SiteData {
  brand: {
    name: string;
    tagline: string;
    homeHref: string;
    logoMark?: ImageAsset;
  };
  contactMeta: {
    whatsappNumber: string;
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    bookingHref: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  navigation: {
    links: NavLink[];
    cta: ActionLink;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: ActionLink;
    secondaryCta: ActionLink;
    backgroundImage: ImageAsset;
    highlights: string[];
  };
  about: {
    id: string;
    eyebrow: string;
    headline: string;
    lead: string;
    paragraphs: string[];
    philosophyQuote: string;
    primaryImage: ImageAsset;
    secondaryImage: ImageAsset;
    trustIndicators: TrustIndicator[];
  };
  offerings: {
    id: string;
    eyebrow: string;
    headline: string;
    subheadline: string;
    items: OfferingItem[];
  };
  experience: {
    id: string;
    eyebrow: string;
    headline: string;
    subheadline: string;
    steps: ExperienceStep[];
    cta: ActionLink;
  };
  testimonials: {
    id: string;
    eyebrow: string;
    headline: string;
    subheadline: string;
    items: TestimonialItem[];
  };
  instagram: {
    id: string;
    eyebrow: string;
    headline: string;
    subheadline: string;
    ctaLabel: string;
    posts: InstagramPost[];
  };
  contact: {
    id: string;
    eyebrow: string;
    headline: string;
    subheadline: string;
    locationLabel: string;
    address: string;
    businessHours: BusinessHour[];
    mapEmbedUrl?: string;
    mapExternalUrl?: string;
    generalInquiryOption: string;
  };
  footer: {
    description: string;
    newsletterHeading: string;
    newsletterCopy: string;
    quickLinks: NavLink[];
    policyLinks: NavLink[];
    socialLinks: SocialLink[];
    copyrightHolder: string;
  };
}

const INSTAGRAM_URL = "https://www.instagram.com/cauvery.wellness/";

export const siteData: SiteData = {
  brand: {
    name: "Cauvery Wellness",
    tagline: "Rooted in balance. Guided by nature.",
    homeHref: "#home",
  },
  contactMeta: {
    whatsappNumber: "919876543210",
    phoneDisplay: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    email: "hello@cauverywellness.com",
    bookingHref: "#contact",
    instagramHandle: "@cauvery.wellness",
    instagramUrl: INSTAGRAM_URL,
  },
  navigation: {
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Offerings", href: "#offerings" },
      { label: "Reviews", href: "#reviews" },
      { label: "Contact", href: "#contact" },
    ],
    cta: {
      label: "Book a Consultation",
      href: "#contact",
    },
  },
  hero: {
    eyebrow: "Holistic Wellness & Natural Living",
    headline:
      "Timeless botanical care crafted for calm, restorative daily rituals.",
    subheadline:
      "Cauvery Wellness blends traditional Indian herbal wisdom with clean, mindful formulations to support everyday vitality, stillness, and long-term balance.",
    primaryCta: {
      label: "Explore Offerings",
      href: "#offerings",
    },
    secondaryCta: {
      label: "Our Philosophy",
      href: "#about",
    },
    backgroundImage: {
      src: "images/brand-1.jpg",
      alt: "Cauvery Wellness serene botanical ritual setup",
    },
    highlights: [
      "Small-batch formulations",
      "Ethically sourced botanicals",
      "Personalized wellness guidance",
    ],
  },
  about: {
    id: "about",
    eyebrow: "About & Philosophy",
    headline: "Wellness built on purity, patience, and honest ingredients.",
    lead: "Named in tribute to the enduring flow of the Cauvery, our practice centers on gentle, sustainable care rather than quick fixes.",
    paragraphs: [
      "Modern routines often pull the body out of rhythm. At Cauvery Wellness, we return to foundational principles—clean plant-based formulations, thoughtful sourcing, and restorative habits designed to fit naturally into everyday life.",
      "Every offering is developed in small batches with full ingredient transparency, bridging heritage knowledge with careful modern quality standards.",
    ],
    philosophyQuote:
      "True wellness is not an occasional retreat—it is the quiet consistency of what you practice every day.",
    primaryImage: {
      src: "images/brand-2.jpg",
      alt: "Natural wellness ingredients and handcrafted care at Cauvery Wellness",
    },
    secondaryImage: {
      src: "images/brand-3.jpg",
      alt: "Calm organic textures representing Cauvery Wellness rituals",
    },
    trustIndicators: [
      {
        value: "100%",
        label: "Botanical Transparency",
        description:
          "Clear ingredient lists with zero unnecessary synthetic fillers.",
      },
      {
        value: "Small-Batch",
        label: "Freshly Crafted",
        description:
          "Prepared in controlled runs to preserve potency and purity.",
      },
      {
        value: "Holistic",
        label: "Root-Cause Approach",
        description:
          "Focused on sustainable daily balance over temporary relief.",
      },
      {
        value: "1-on-1",
        label: "Guided Consultations",
        description:
          "Tailored recommendations shaped around your routine and goals.",
      },
    ],
  },
  offerings: {
    id: "offerings",
    eyebrow: "Curated Offerings",
    headline: "Botanical formulations and restorative guidance.",
    subheadline:
      "Explore small-batch everyday essentials and one-on-one consultations crafted for sustainable balance.",
    items: [
      {
        id: "botanical-calm-oil",
        category: "Botanicals",
        title: "Cauvery Calm Botanical Oil",
        shortDescription:
          "Slow-infused herbal body and scalp oil formulated to ease evening tension and nourish dry skin.",
        fullDescription:
          "Prepared in small batches using cold-pressed carrier oils and steeped whole botanicals, this lightweight blend absorbs cleanly without heavy residue. Designed for unhurried evening rituals, abhyanga self-massage, or restful wind-down routines.",
        price: "₹1,250",
        durationOrSize: "100 ml · Glass Dropper",
        image: {
          src: "images/brand-4.jpg",
          alt: "Cauvery Calm Botanical Oil bottle",
        },
        highlights: [
          "Cold-pressed, unrefined plant base",
          "Zero synthetic fragrance or mineral oil",
          "Small-batch infusion for peak aroma and potency",
        ],
        idealFor:
          "Evening decompression, dry skin care, and grounding sleep rituals.",
        whatsappMessage:
          "Hi Cauvery Wellness, I'd like to inquire about the Cauvery Calm Botanical Oil.",
      },
      {
        id: "restorative-herbal-infusion",
        category: "Botanicals",
        title: "Daily Balance Herbal Infusion",
        shortDescription:
          "Caffeine-free whole-leaf tisane blending soothing aromatics for gentle digestive and afternoon calm.",
        fullDescription:
          "A fragrant loose-leaf infusion crafted from ethically harvested herbs and gentle spices. Steeped warm after meals or during a midday pause, it supports calm focus without caffeine jitters.",
        price: "₹680",
        durationOrSize: "75 g · ~35 Servings",
        image: {
          src: "images/brand-5.jpg",
          alt: "Daily Balance Herbal Infusion blend",
        },
        highlights: [
          "100% whole botanical cuts—no tea dust",
          "Naturally caffeine-free for any hour of the day",
          "Packed fresh in UV-protective jars",
        ],
        idealFor: "Post-meal comfort and caffeine-free afternoon clarity.",
        whatsappMessage:
          "Hi Cauvery Wellness, I'd like to know more about the Daily Balance Herbal Infusion.",
      },
      {
        id: "holistic-routine-consultation",
        category: "Consultations",
        title: "1-on-1 Holistic Wellness Consultation",
        shortDescription:
          "A 45-minute personalized session mapping your daily rhythm, nutrition habits, and herbal support.",
        fullDescription:
          "Move past generic wellness advice. During a calm, structured video or in-person session, we review your sleep patterns, energy dips, stress triggers, and daily routine to build a practical, realistic 30-day wellness plan.",
        price: "₹1,500",
        durationOrSize: "45 mins · Video or In-Person",
        image: {
          src: "images/brand-2.jpg",
          alt: "One-on-one holistic wellness consultation setting",
        },
        highlights: [
          "Comprehensive lifestyle and routine review",
          "Written 30-day personalized ritual guide",
          "Follow-up check-in notes via WhatsApp",
        ],
        idealFor:
          "Anyone feeling stretched thin and looking for a sustainable reset.",
        ctaLabel: "Book via WhatsApp",
        whatsappMessage:
          "Hi Cauvery Wellness, I'd like to book a 1-on-1 Holistic Wellness Consultation.",
      },
      {
        id: "seasonal-ritual-box",
        category: "Ritual Kits",
        title: "Seasonal Grounding Ritual Kit",
        shortDescription:
          "A curated gift-ready trio pairing botanical care, herbal infusion, and a guided routine card.",
        fullDescription:
          "Thoughtfully assembled for seasonal transitions or meaningful gifting. Each kit pairs our core botanical oil, loose-leaf infusion, and a printed morning-to-evening ritual guide—customizable on request.",
        durationOrSize: "Custom Curated Set",
        image: {
          src: "images/product-placeholder.svg",
          alt: "Seasonal Grounding Ritual Kit placeholder",
        },
        highlights: [
          "Custom-matched to seasonal needs",
          "Plastic-free, gift-ready natural packaging",
          "Available for individual or bespoke bulk gifting",
        ],
        idealFor: "Thoughtful gifting and starting a complete daily ritual.",
        ctaLabel: "Request Custom Quote",
        whatsappMessage:
          "Hi Cauvery Wellness, I'm interested in the Seasonal Grounding Ritual Kit.",
      },
    ],
  },
  experience: {
    id: "experience",
    eyebrow: "How It Works",
    headline: "A calm, unhurried path to everyday balance.",
    subheadline:
      "We keep the experience personal and straightforward—from your first conversation to daily rituals that actually stick.",
    steps: [
      {
        stepNumber: "01",
        title: "Share Your Rhythm",
        description:
          "Explore our offerings or reach out directly with what you want to support—rest, calm, energy, or daily skin and body care.",
        detail: "Zero pressure, honest guidance",
      },
      {
        stepNumber: "02",
        title: "Personalised Matching",
        description:
          "We recommend clean botanical formulations or a tailored consultation plan aligned with your lifestyle rather than rigid rules.",
        detail: "Shaped around your schedule",
      },
      {
        stepNumber: "03",
        title: "Freshly Prepared Care",
        description:
          "Your formulations are packed fresh from small batches with clear usage notes so you know exactly what goes in and why.",
        detail: "Full ingredient clarity",
      },
      {
        stepNumber: "04",
        title: "Consistent Daily Flow",
        description:
          "Build simple, repeatable rituals with ongoing check-in support whenever your seasons or routines shift.",
        detail: "Long-term sustainable wellness",
      },
    ],
    cta: {
      label: "Start a Conversation",
      href: "#contact",
    },
  },
  testimonials: {
    id: "reviews",
    eyebrow: "Client Reflections",
    headline: "Trusted by people building calmer daily rituals.",
    subheadline:
      "Honest feedback from clients who have woven Cauvery Wellness into their mornings, evenings, and seasonal resets.",
    items: [
      {
        id: "review-1",
        quote:
          "The Calm Botanical Oil completely shifted my late-night routine. It feels light, smells genuinely herbal without any artificial perfume, and helps me wind down after long workdays.",
        author: "Ananya Iyer",
        location: "Bengaluru",
        offering: "Cauvery Calm Botanical Oil",
        rating: 5,
      },
      {
        id: "review-2",
        quote:
          "What stood out during my 1-on-1 consultation was how practical everything felt. Instead of an impossible checklist, I walked away with three simple daily habits I actually kept up with.",
        author: "Rohan Deshmukh",
        location: "Mumbai",
        offering: "1-on-1 Holistic Wellness Consultation",
        rating: 5,
      },
      {
        id: "review-3",
        quote:
          "You can taste the freshness in the Daily Balance Herbal Infusion—whole leaves, subtle aroma, and zero bitterness. It has replaced my evening tea completely.",
        author: "Meera Nair",
        location: "Chennai",
        offering: "Daily Balance Herbal Infusion",
        rating: 5,
      },
      {
        id: "review-4",
        quote:
          "I ordered the Seasonal Grounding Ritual Kit as an anniversary gift for my parents. The plastic-free packaging, handwritten care notes, and quality of every piece felt deeply thoughtful.",
        author: "Siddharth Rao",
        location: "Hyderabad",
        offering: "Seasonal Grounding Ritual Kit",
        rating: 5,
      },
    ],
  },
  instagram: {
    id: "community",
    eyebrow: "Community & Journal",
    headline: "Follow the rhythm on Instagram.",
    subheadline:
      "Behind-the-scenes batch crafting, seasonal herbal notes, and quiet daily rituals from our community.",
    ctaLabel: "Follow @cauvery.wellness",
    posts: [
      {
        id: "ig-1",
        image: {
          src: "images/brand-1.jpg",
          alt: "Morning botanical wellness ritual",
        },
        caption: "Slow mornings & botanical infusions",
        href: INSTAGRAM_URL,
      },
      {
        id: "ig-2",
        image: {
          src: "images/brand-2.jpg",
          alt: "Small-batch herbal formulation notes",
        },
        caption: "Small-batch ingredient preparation",
        href: INSTAGRAM_URL,
      },
      {
        id: "ig-3",
        image: {
          src: "images/brand-3.jpg",
          alt: "Natural organic wellness textures",
        },
        caption: "Earth-first natural textures",
        href: INSTAGRAM_URL,
      },
      {
        id: "ig-4",
        image: {
          src: "images/brand-4.jpg",
          alt: "Evening grounding botanical oil",
        },
        caption: "Evening calm & abhyanga care",
        href: INSTAGRAM_URL,
      },
      {
        id: "ig-5",
        image: {
          src: "images/brand-5.jpg",
          alt: "Loose-leaf herbal infusion ritual",
        },
        caption: "Whole-leaf afternoon balance",
        href: INSTAGRAM_URL,
      },
    ],
  },
  contact: {
    id: "contact",
    eyebrow: "Get in Touch",
    headline: "Begin a conversation with Cauvery Wellness.",
    subheadline:
      "Have a question about an offering, custom gifting, or booking a consultation? Send a note below or reach us directly.",
    locationLabel: "Studio & Consultations",
    address: "Available online across India · In-person sessions by appointment",
    businessHours: [
      { days: "Monday – Friday", hours: "10:00 AM – 6:30 PM IST" },
      { days: "Saturday", hours: "10:30 AM – 4:00 PM IST" },
      { days: "Sunday", hours: "Closed (WhatsApp inquiries answered Monday)" },
    ],
    mapEmbedUrl: "",
    mapExternalUrl: "https://maps.google.com/?q=Bengaluru,India",
    generalInquiryOption: "General Inquiry / Guidance",
  },
  footer: {
    description:
      "Clean botanical formulations and grounded holistic consultations crafted for steady, everyday well-being.",
    newsletterHeading: "Seasonal Ritual Notes",
    newsletterCopy:
      "Occasional herbal care guides, fresh batch drops, and calm living notes—never spam.",
    quickLinks: [
      { label: "Home", href: "#home" },
      { label: "About & Philosophy", href: "#about" },
      { label: "Offerings", href: "#offerings" },
      { label: "How It Works", href: "#experience" },
      { label: "Client Reviews", href: "#reviews" },
      { label: "Contact", href: "#contact" },
    ],
    policyLinks: [
      { label: "Privacy Policy", href: "#contact" },
      { label: "Terms of Care", href: "#contact" },
      { label: "Shipping & Returns", href: "#contact" },
    ],
    socialLinks: [
      {
        platform: "instagram",
        label: "Instagram",
        href: INSTAGRAM_URL,
      },
      {
        platform: "whatsapp",
        label: "WhatsApp",
        href: "https://wa.me/919876543210",
      },
      {
        platform: "email",
        label: "Email",
        href: "mailto:hello@cauverywellness.com",
      },
    ],
    copyrightHolder: "Cauvery Wellness",
  },
};