import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import { HeroSection } from "@/components/landing/HeroSection";
import { TrustStrip } from "@/components/landing/TrustStrip";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { FeaturedListings } from "@/components/landing/FeaturedListings";
import { PopularCampuses } from "@/components/landing/PopularCampuses";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQSection } from "@/components/landing/FAQSection";
import { CTASection } from "@/components/landing/CTASection";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <HeroSection />
      <TrustStrip />
      <HowItWorks />
      <FeaturedListings />
      <PopularCampuses />
      <Testimonials />
      <FAQSection />
      <CTASection />

      <Footer />
    </div>
  );
}