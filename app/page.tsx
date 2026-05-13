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
import { getSiteContent } from "@/lib/site-content";

export default async function HomePage() {
  const content = await getSiteContent();

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-21 lg:pt-22">
        <HeroSection content={content.home.hero} />
        <StatsBar metrics={content.home.stats.metrics} />
        <TopCategories categories={content.home.topCategories} />
        <AboutSection image={content.home.aboutImage} />
        <MakeInIndiaSection lionImage={content.makeInIndia.lionImage} />
        <ProductShowcase panels={content.home.productShowcase} />
        <ClientsSection logos={content.home.clientLogos} />
        <TestimonialsSection content={content.home.testimonials} />
        <ProductHighlights items={content.home.productHighlights} />
        <NewsSection articles={content.home.news.articles.slice(0, 4)} />
        <ContactSection />
      </main>
      <Footer content={content.footer} />
    </>
  );
}
