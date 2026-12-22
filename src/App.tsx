import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { OfferingsSection } from "./components/OfferingsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { InstagramStrip } from "./components/InstagramStrip";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { siteData } from "./data/siteData";

export default function App() {
  useEffect(() => {
    document.title = `${siteData.brand.name} — ${siteData.brand.tagline}`;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-stone-50 text-stone-900 antialiased selection:bg-emerald-900 selection:text-stone-50">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-emerald-950 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-stone-50"
        >
          Skip to content
        </a>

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
      </div>
    </MotionConfig>
  );
}
