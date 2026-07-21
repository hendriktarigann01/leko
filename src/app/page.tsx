import { SITE_CONFIG } from "@/constants/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WAFloatingButton } from "@/components/ui";
import {
  HeroFrameBackground,
  Hero,
  Promo,
  Menu,
  Branches,
  Location,
  Facility,
  Advantage,
  AboutUs,
  FAQ,
  CTA,
} from "@/components/sections";

/**
 * MAIN PAGE
 * ─────────────────────────────────────────────────────────────────
 * One-page landing page.
 */
export default function HomePage() {
  return (
    <main className="relative bg-brand-bg min-h-screen overflow-x-hidden">
      {/* ── Fixed Scroll-driven Background (Envision Pattern) ────── */}
      <HeroFrameBackground />
      {/* ── Layout ──────────────────────────────────────────────── */}
      <Navbar />

      <Hero />

      {/* ── Other Sections ──────────────────────────────────────── */}
      <Promo />
      <Menu />
      <Facility />
      <Advantage />
      <Branches />
      <Location />
      <AboutUs />
      <FAQ />
      <CTA />

      {/* ── Footer ──────────────────────────────────────────────── */}
      <Footer />

      {/* ── Floating WhatsApp ────────────────────────────────────── */}
      <WAFloatingButton />

      {/* ── Structured Data Restaurant ────────────────────────────── */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            "name": SITE_CONFIG.name,
            "image": SITE_CONFIG.url + "/menu/iga_penyet.png",
            "url": SITE_CONFIG.url,
            "telephone": "+6281234567890",
            "priceRange": "$$",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Perumahan Grand Wisata, Jl. Festival Boulevard Lot 6A",
              "addressLocality": "Tambun, Lambangsari, Kec. Tambun Selatan",
              "addressRegion": "Kabupaten Bekasi, Jawa Barat",
              "postalCode": "17510",
              "addressCountry": "ID"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": -6.2782627,
              "longitude": 107.0468059
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.5",
              "reviewCount": "1046"
            },
            "servesCuisine": "Indonesian, Ribs",
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday"
              ],
              "opens": "10:00",
              "closes": "22:00"
            }
          }),
        }}
      />
    </main>
  );
}
