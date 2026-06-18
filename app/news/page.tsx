import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsSection from "@/components/sections/NewsSection";
import ScrollReveal from "@/components/ScrollReveal";
import type { Metadata } from "next";
import { getSiteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "News & Updates – Global Power Tools",
  description:
    "Stay updated with the latest news, product launches, and tips from Global Power Tools.",
};

export default async function NewsPage() {
  const content = await getSiteContent();
  const heroImage = content.home.news.heroImage;

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-21 lg:pt-22">

        {/* Hero banner — full-width image when available, plain dark fallback otherwise */}
        {heroImage ? (
          <section className="relative w-full aspect-16/5 min-h-48 bg-blue-700 overflow-hidden">
            <Image
              src={heroImage}
              alt="News & Updates"
              fill
              className="object-cover pointer-events-none"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-linear-to-r from-blue-700/90 via-blue-700/60 to-blue-700/20" />
            <div className="absolute inset-0 bg-linear-to-t from-blue-700/50 via-transparent to-transparent" />

            <div className="relative z-10 h-full flex flex-col justify-end pb-8 lg:pb-10">
              <div className="max-w-480 mx-auto w-full px-6 lg:px-25">
                <ScrollReveal>
                  <p className="text-[#e63000] text-[11px] font-bold uppercase tracking-widest mb-3">
                    Stay Updated
                  </p>
                </ScrollReveal>
                <ScrollReveal delay={120}>
                  <h1 className="font-heading text-[28px] sm:text-[36px] lg:text-[48px] uppercase leading-tight text-white">
                    News &amp; Updates
                  </h1>
                </ScrollReveal>
                <ScrollReveal delay={220}>
                  <p className="text-blue-200 text-[13px] lg:text-[15px] max-w-xl mt-3">
                    The latest news, product launches, industry tips and updates from Global Power Tools.
                  </p>
                </ScrollReveal>
              </div>
            </div>
          </section>
        ) : (
          <div className="bg-[#0b0e1a] py-20 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10"
          
            />
            <div className="max-w-480 mx-auto px-6 lg:px-25 relative z-10">
              <ScrollReveal>
                <p className="text-[#e63000] text-xs font-semibold uppercase tracking-widest mb-3">Stay Updated</p>
              </ScrollReveal>
              <ScrollReveal delay={120}>
                <h1 className="text-4xl lg:text-6xl font-black text-white mb-4">News &amp; Updates</h1>
              </ScrollReveal>
              <ScrollReveal delay={240}>
                <p className="text-gray-400 text-base max-w-xl">
                  The latest news, product launches, industry tips and updates from Global Power Tools.
                </p>
              </ScrollReveal>
            </div>
          </div>
        )}

        <ScrollReveal>
          <NewsSection articles={content.home.news.articles} />
        </ScrollReveal>
      </main>
      <Footer content={content.footer} />
    </>
  );
}
