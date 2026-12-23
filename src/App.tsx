import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { LiveSiteProvider, useLiveSite } from "./context/LiveSiteContext";
import { AnnouncementBanner } from "./components/AnnouncementBanner";
import { CartOrderDrawer } from "./components/CartOrderDrawer";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { OfferingsSection } from "./components/OfferingsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { InstagramStrip } from "./components/InstagramStrip";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

function StorefrontShell() {
  const { siteData, live } = useLiveSite();

  useEffect(() => {
    if (!live?.seo?.title) {
      document.title = `${siteData.brand.name} — ${siteData.brand.tagline}`;
    }
  }, [live?.seo?.title, siteData.brand.name, siteData.brand.tagline]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-stone-50 text-stone-900 antialiased selection:bg-emerald-900 selection:text-stone-50">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-emerald-950 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-stone-50"
        >
          Skip to content
        </a>

        <AnnouncementBanner />
        <Navbar />

        <main id="main-content">
          <Hero />
          <AboutSection />
          <OfferingsSection />
          <ExperienceSection />
          <TestimonialsSection />
          <InstagramStrip />
          <ContactSection />
        </main>

        <Footer />
        <CartOrderDrawer />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LiveSiteProvider>
      <StorefrontShell />
    </LiveSiteProvider>
  );
}
