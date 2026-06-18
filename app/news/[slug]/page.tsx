import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { getSiteContent, toArticleSlug } from "@/lib/site-content";
import type { ArticleSection } from "@/lib/site-content";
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

function ArticleSectionBlock({ section }: { section: ArticleSection }) {
  return (
    <div className="space-y-5">
      {section.heading && (
        <h2 className="font-bold text-[18px] lg:text-[20px] leading-snug text-dark-500">
          {section.heading}
        </h2>
      )}
      {section.paragraphs && section.paragraphs.map((p, i) => (
        <p key={i} className="text-[17px] lg:text-[20px] leading-relaxed text-dark-500">
          {p}
        </p>
      ))}
      {section.bullets && section.bullets.length > 0 && (
        <ul className="list-disc pl-6 space-y-1.5">
          {section.bullets.map((b, i) => (
            <li key={i} className="text-[17px] lg:text-[20px] font-bold leading-snug text-dark-500">
              {b}
            </li>
          ))}
        </ul>
      )}
      {section.checkmarks && section.checkmarks.length > 0 && (
        <ul className="space-y-1.5">
          {section.checkmarks.map((c, i) => (
            <li key={i} className="text-[17px] lg:text-[20px] font-bold leading-snug text-dark-500">
              ✓ {c}
            </li>
          ))}
        </ul>
      )}
      {section.closingParagraphs && section.closingParagraphs.map((p, i) => (
        <p key={i} className="text-[17px] lg:text-[20px] leading-relaxed text-dark-500">
          {p}
        </p>
      ))}
    </div>
  );
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const content = await getSiteContent();
  const articles = content.home.news.articles;
  const article = articles.find((a) => toArticleSlug(a) === slug);

  if (!article) notFound();

  const related = articles
    .filter((a) => toArticleSlug(a) !== slug && toArticleSlug(a) !== "")
    .slice(0, 3);

  const bodyImageSrc = article.bodyImage || article.image;
  const hasSideImages = Array.isArray(article.sideImages) && article.sideImages.length >= 2;

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-21 lg:pt-22 bg-white">

        {/* Breadcrumb */}
        <div className="max-w-480 mx-auto px-6 lg:px-25 pt-10 pb-0">
          <ScrollReveal>
            <p className="text-[16px] font-medium text-dark-300">
              <Link href="/" className="text-dark-300 hover:text-dark-400 transition-colors">Home</Link>
              <span className="mx-1 text-dark-400">/</span>
              <span className="font-semibold text-dark-500">Latest News</span>
            </p>
          </ScrollReveal>
        </div>

        {/* Article body */}
        <div className="max-w-480 mx-auto px-6 lg:px-25 py-10 lg:py-15">
          <div className="max-w-308.75 mx-auto flex flex-col gap-10 lg:gap-16">

            {/* Title + meta + intro */}
            <div className="flex flex-col gap-6 lg:gap-10">
              <ScrollReveal>
                <h1 className="font-heading text-[26px] sm:text-[34px] lg:text-[42px] uppercase leading-tight text-dark-500">
                  {article.title}
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={80}>
                <div className="flex items-center gap-2 text-[15px] lg:text-[16px] font-medium text-dark-300">
                  <span>{article.date}</span>
                  <span>|</span>
                  <span>{article.source ?? "Global Power"}</span>
                </div>
              </ScrollReveal>

              {article.content && article.content.length > 0 && (
                <ScrollReveal delay={140}>
                  <div className="space-y-5">
                    {article.content.map((para, i) => (
                      <p key={i} className="text-[17px] lg:text-[20px] leading-relaxed text-dark-500">
                        {para}
                      </p>
                    ))}
                  </div>
                </ScrollReveal>
              )}
            </div>

            {/* Body image */}
            {bodyImageSrc && (
              <ScrollReveal>
                <div className="relative w-full h-60 sm:h-90 lg:h-122.5 overflow-hidden">
                  <Image
                    src={bodyImageSrc}
                    alt={article.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 720px"
                  />
                </div>
              </ScrollReveal>
            )}

            {/* Article sections — with side images injected at sideImagesAfterSection */}
            {article.sections && article.sections.map((section, i) => (
              <>
                <ScrollReveal key={i} delay={60}>
                  <ArticleSectionBlock section={section} />
                </ScrollReveal>
                {hasSideImages && article.sideImagesAfterSection === i && (
                  <ScrollReveal key={`side-images-${i}`}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="relative h-60 sm:h-90 lg:h-122.5 overflow-hidden">
                        <Image src={article.sideImages![0]} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
                      </div>
                      <div className="relative h-60 sm:h-90 lg:h-122.5 overflow-hidden">
                        <Image src={article.sideImages![1]} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
                      </div>
                    </div>
                  </ScrollReveal>
                )}
              </>
            ))}

            {/* Side-by-side images at end (when no sideImagesAfterSection is set) */}
            {hasSideImages && article.sideImagesAfterSection === undefined && (
              <ScrollReveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative h-60 sm:h-90 lg:h-122.5 overflow-hidden">
                    <Image src={article.sideImages![0]} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
                  </div>
                  <div className="relative h-60 sm:h-90 lg:h-122.5 overflow-hidden">
                    <Image src={article.sideImages![1]} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
                  </div>
                </div>
              </ScrollReveal>
            )}

          </div>
        </div>

        {/* Related news */}
        {related.length > 0 && (
          <div className="bg-white py-12 lg:py-16 border-t border-gray-100">
            <div className="max-w-480 mx-auto px-6 lg:px-25">

              <ScrollReveal>
                <h2 className="font-heading text-[20px] lg:text-[28px] uppercase text-dark-500 mb-8 lg:mb-12">
                  Related News
                </h2>
              </ScrollReveal>

              <RelatedCarousel articles={related} />

            </div>
          </div>
        )}

      </main>
      <Footer content={content.footer} />
    </>
  );
}
