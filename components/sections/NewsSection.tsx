"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NewsArticle } from "@/lib/site-content";
import { toArticleSlug } from "@/lib/site-content";
import { useScrollCarousel } from "@/hooks/useScrollCarousel";
import { CarouselArrow } from "@/components/ui/CarouselArrow";


export default function NewsSection({ articles }: { articles: NewsArticle[] }) {
  const { ref, canLeft, canRight, scrollTo, dragProps } = useScrollCarousel(400);

  return (
    <section className="bg-[#004f79] py-12 lg:py-14">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17 mb-8">
        <h2 className="font-heading text-[18px] leading-none text-white uppercase lg:text-[32px]">
          Latest News
        </h2>
      </div>

      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
        <div className="relative">
          {canLeft && <CarouselArrow dir="left" onClick={() => scrollTo("left")} />}

          <div
            ref={ref}
            {...dragProps}
            data-lenis-prevent
            className="overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-17 lg:px-17"
          >
            <div className="flex gap-4 w-max">
              {articles.map((article, i) => (
                <div key={i} className="w-96 shrink-0 flex flex-col">
                  <Link href={`/news/${toArticleSlug(article)}`} className="relative h-55 shrink-0 overflow-hidden rounded-t-xl block">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover pointer-events-none transition-transform duration-300 hover:scale-105"
                      sizes="384px"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col gap-5 rounded-b-xl bg-[#083a58] p-5">
                    <p className="text-[13px] text-blue-200">{article.date}</p>
                    <h3 className="font-heading text-[18px] uppercase leading-tight text-white">
                      {article.title}
                    </h3>
                    <p className="text-[14px] leading-normal text-blue-200">{article.excerpt}</p>
                    <div className="border-t border-white/10" />
                    <Link
                      href={`/news/${toArticleSlug(article)}`}
                      className="mt-auto inline-flex items-center gap-2 text-[14px] font-medium text-white transition-colors hover:text-red-500"
                    >
                      Read More <ArrowUpRight size={20} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {canRight && <CarouselArrow dir="right" onClick={() => scrollTo("right")} />}
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 rounded-sm bg-[#e34a33] px-6 py-3.5 text-[13px] font-extrabold uppercase text-white transition-colors hover:bg-[#b52d1f]"
        >
          View All Updates
        </Link>
      </div>
    </section>
  );
}
