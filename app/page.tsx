"use client"

import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { WhyUsSection } from "@/components/why-us-section"
import { ProvidersSection } from "@/components/providers-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ComparisonSection } from "@/components/comparison-section"
import { InsuranceSection } from "@/components/insurance-section"
import { LocationsSection } from "@/components/locations-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider"

export default function Home() {
  return (
    <SmoothScrollProvider>
      <Navigation />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyUsSection />
        {/* <ComparisonSection /> */}
        <ProvidersSection />
        <TestimonialsSection />
        <InsuranceSection />
        <LocationsSection />
        <CtaSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  )
}
