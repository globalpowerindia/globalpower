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

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-21 lg:pt-22">
        {/* Banner */}
        <div className="bg-[#0b0e1a] py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}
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

        <ScrollReveal>
          <NewsSection articles={content.home.news.articles} />
        </ScrollReveal>
      </main>
      <Footer content={content.footer} />
    </>
  );
}
