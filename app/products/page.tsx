import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// import VoicesOfTrust from "@/components/sections/VoicesOfTrust";
import { Metadata } from "next";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ProductExplorer from "@/components/ProductExplorer";
import ProductHero from "@/components/ProductHero";
import { getSiteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Products – Global Power Tools",
  description: "Browse our wide range of professional-grade power tools.",
};

export default async function ProductsPage() {
  const content = await getSiteContent();

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white pt-21 lg:pt-22">
        <ProductHero image={content.products.heroImage} />
        <ProductExplorer intro={content.products.explorer.intro} categories={content.products.explorer.categories} />
        <TestimonialsSection content={content.home.testimonials} />
      </main>
      <Footer content={content.footer} />
    </>
  );
}
