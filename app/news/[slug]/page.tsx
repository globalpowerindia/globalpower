import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { getSiteContent, toArticleSlug } from "@/lib/site-content";
import RelatedCarousel from "@/components/RelatedCarousel";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const content = await getSiteContent();
  return content.home.news.articles
    .map((a) => ({ slug: toArticleSlug(a) }))
    .filter((a) => a.slug !== "");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const article = content.home.news.articles.find((a) => toArticleSlug(a) === slug);
  if (!article) return {};
  return {
    title: `${article.title} – Global Power Tools`,
    description: article.excerpt,
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const content = await getSiteContent();
  const articles = content.home.news.articles;
  const article = articles.find((a) => toArticleSlug(a) === slug);

  if (!article) notFound();

  // All other articles — no limit, carousel handles any count
  const related = articles.filter((a) => toArticleSlug(a) !== slug && toArticleSlug(a) !== "");

  // Sidebar shows max 5, rest accessible via "View all"
  const sidebarArticles = related.slice(0, 5);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-21 lg:pt-22">
        {/* Hero — full-width image with blue gradient overlay, matching site inner-page style */}
        <section className="relative w-full aspect-16/5 min-h-56 lg:min-h-72 bg-blue-700 overflow-hidden">
          {/* Article image fills the frame */}
          {article.image && (
            <img
              src={article.image}
              alt={article.title ?? ""}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
          )}

          {/* Gradient: strong on left where text sits, fades right */}
          <div className="absolute inset-0 bg-linear-to-r from-blue-700/95 via-blue-700/70 to-blue-700/20" />
          {/* Bottom fade to aid readability on small screens */}
          <div className="absolute inset-0 bg-linear-to-t from-blue-700/60 via-transparent to-transparent" />

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-end pb-8 lg:pb-10">
            <div className="max-w-480 mx-auto w-full px-6 lg:px-25">

              <ScrollReveal>
                <Link
                  href="/news"
                  className="inline-flex items-center gap-1.5 text-blue-200 hover:text-white text-[12px] font-semibold uppercase tracking-wider mb-4 transition-colors"
                >
                  <ArrowLeft size={14} />
                  News &amp; Updates
                </Link>
              </ScrollReveal>

              {article.tags && article.tags.length > 0 && (
                <ScrollReveal delay={60}>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {article.tags.map((tag, i) => (
                      <span
                        key={`${tag}-${i}`}
                        className="inline-flex items-center gap-1 bg-[#e63000] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                      >
                        <Tag size={9} />
                        {tag}
                      </span>
                    ))}
                  </div>
                </ScrollReveal>
              )}

              <ScrollReveal delay={120}>
                <h1 className="font-heading text-[22px] sm:text-[28px] lg:text-[38px] xl:text-[44px] uppercase leading-tight text-white max-w-2xl">
                  {article.title}
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="flex items-center gap-2 mt-3 text-blue-200 text-[12px] font-medium">
                  <Calendar size={13} />
                  <span>{article.date}</span>
                </div>
              </ScrollReveal>

            </div>
          </div>
        </section>

        {/* Article body */}
        <div className="bg-white py-12 lg:py-16">
          <div className="max-w-480 mx-auto px-6 lg:px-25">
            <div className="lg:grid lg:grid-cols-[1fr_300px] lg:gap-16 xl:grid-cols-[1fr_320px]">

              {/* ── Main content ── */}
              <article>
                <ScrollReveal delay={80}>
                  <p className="text-[17px] lg:text-[19px] leading-relaxed text-[#004f79] font-medium border-l-4 border-[#e63000] pl-5 mb-8">
                    {article.excerpt}
                  </p>
                </ScrollReveal>

                {article.content && (
                  <div className="space-y-6">
                    {article.content.map((para, i) => (
                      <ScrollReveal key={i} delay={100 + i * 60}>
                        <p className="text-[15px] lg:text-[17px] leading-[1.75] text-gray-700">
                          {para}
                        </p>
                      </ScrollReveal>
                    ))}
                  </div>
                )}

                {/* CTA strip */}
                <ScrollReveal delay={200}>
                  <div className="mt-12 rounded-2xl bg-[#0b0e1a] px-7 py-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                    <div className="flex-1">
                      <p className="text-white font-bold text-[16px] lg:text-[18px] leading-snug">
                        Interested in our products?
                      </p>
                      <p className="text-gray-400 text-sm mt-1">
                        Explore the full range or connect with your nearest dealer.
                      </p>
                    </div>
                    <div className="flex gap-3 flex-wrap shrink-0">
                      <Link
                        href="/products"
                        className="inline-flex items-center gap-2 bg-[#e63000] hover:bg-[#b52d1f] text-white text-[13px] font-extrabold uppercase px-5 py-3 rounded transition-colors"
                      >
                        View Products <ArrowUpRight size={16} />
                      </Link>
                      <Link
                        href="/dealers-connect"
                        className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-[13px] font-extrabold uppercase px-5 py-3 rounded transition-colors"
                      >
                        Find a Dealer
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              </article>

              {/* ── Desktop sidebar ── */}
              <aside className="hidden lg:block">
                <div className="sticky top-28 space-y-8">

                  {sidebarArticles.length > 0 && (
                    <div>
                      <h2 className="text-[13px] font-extrabold uppercase tracking-widest text-gray-400 mb-5">
                        More Updates
                      </h2>
                      <div className="space-y-5">
                        {sidebarArticles.map((r) => (
                          <Link
                            key={toArticleSlug(r)}
                            href={`/news/${toArticleSlug(r)}`}
                            className="group flex gap-4 items-start"
                          >
                            <div className="w-18 h-14 rounded-lg overflow-hidden shrink-0">
                              <img
                                src={r.image}
                                alt={r.title ?? ""}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[11px] text-gray-400 mb-1">{r.date}</p>
                              <p className="text-[13px] font-semibold text-gray-800 leading-snug line-clamp-2 group-hover:text-[#e63000] transition-colors">
                                {r.title}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>

                      {/* View all — shown only when there are more than sidebar limit */}
                      {related.length > sidebarArticles.length && (
                        <Link
                          href="/news"
                          className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#e63000] hover:underline"
                        >
                          View all {related.length} updates <ArrowUpRight size={13} />
                        </Link>
                      )}
                    </div>
                  )}

                  {article.tags && article.tags.length > 0 && (
                    <div>
                      <h2 className="text-[13px] font-extrabold uppercase tracking-widest text-gray-400 mb-4">
                        Topics
                      </h2>
                      <div className="flex flex-wrap gap-2">
                        {article.tags.map((tag, i) => (
                          <span
                            key={`${tag}-${i}`}
                            className="bg-gray-100 text-gray-600 text-[12px] font-medium px-3 py-1.5 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <Link
                    href="/news"
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#004f79] hover:text-[#e63000] transition-colors"
                  >
                    <ArrowLeft size={14} />
                    All News &amp; Updates
                  </Link>
                </div>
              </aside>

            </div>
          </div>
        </div>

        {/* ── Mobile / tablet "More Updates" — horizontal scroll carousel ── */}
        {related.length > 0 && (
          <div className="lg:hidden bg-gray-50 py-10">
            <div className="max-w-480 mx-auto">
              <div className="px-6 flex items-center justify-between mb-5">
                <h2 className="text-[13px] font-extrabold uppercase tracking-widest text-gray-400">
                  More Updates
                </h2>
                <Link
                  href="/news"
                  className="text-[12px] font-semibold text-[#e63000] hover:underline inline-flex items-center gap-1"
                >
                  View all <ArrowUpRight size={12} />
                </Link>
              </div>

              {/* Scrollable carousel — handles any number of articles */}
              <RelatedCarousel articles={related} />
            </div>
          </div>
        )}

      </main>
      <Footer content={content.footer} />
    </>
  );
}
