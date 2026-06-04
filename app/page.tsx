import IntroVideo from "@/components/IntroVideo";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import StatsBar from "@/components/sections/StatsBar";
import TopCategories from "@/components/sections/TopCategories";
import AboutSection from "@/components/sections/AboutSection";
import MakeInIndiaSection from "@/components/sections/MakeInIndiaSection";
import ProductShowcase from "@/components/sections/ProductShowcase";
import ClientsSection from "@/components/sections/ClientsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ProductHighlights from "@/components/sections/ProductHighlights";
import NewsSection from "@/components/sections/NewsSection";
import ContactSection from "@/components/sections/ContactSection";
import ScrollReveal from "@/components/ScrollReveal";
import { getSiteContent } from "@/lib/site-content";

export default async function HomePage() {
  const content = await getSiteContent();

  return (
    <>
      {!!content.launchVideo && <link rel="preload" as="video" href={content.launchVideo} />}
      {!!content.launchVideo && <IntroVideo src={content.launchVideo} />}
      <Navbar />
      <main className="flex-1 pt-21 lg:pt-22">
        {/* Hero — no reveal, visible immediately */}
        <HeroSection content={content.home.hero} />

        <ScrollReveal>
          <StatsBar metrics={content.home.stats.metrics} />
        </ScrollReveal>

        <ScrollReveal>
          <TopCategories categories={content.home.topCategories} />
        </ScrollReveal>

        <ScrollReveal>
          <AboutSection image={content.home.aboutImage} />
        </ScrollReveal>

        <ScrollReveal>
          <MakeInIndiaSection lionImage={content.makeInIndia.lionImage} />
        </ScrollReveal>

        <ScrollReveal>
          <ProductShowcase panels={content.home.productShowcase} />
        </ScrollReveal>

        <ScrollReveal>
          <ClientsSection logos={content.home.clientLogos} />
        </ScrollReveal>

        <ScrollReveal>
          <TestimonialsSection content={content.home.testimonials} />
        </ScrollReveal>

        <ScrollReveal>
          <ProductHighlights items={content.home.productHighlights} />
        </ScrollReveal>

        <ScrollReveal>
          <NewsSection articles={(content.home.news.articles ?? []).slice(0, 4)} />
        </ScrollReveal>

        <ScrollReveal>
          <ContactSection contacts={content.contact.contacts} faqs={content.contact.faqs} />
        </ScrollReveal>
      </main>
      <Footer content={content.footer} />
    </>
  );
}
