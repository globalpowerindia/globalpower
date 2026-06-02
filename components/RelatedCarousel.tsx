"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useScrollCarousel } from "@/hooks/useScrollCarousel";
import { CarouselArrow } from "@/components/ui/CarouselArrow";
import type { NewsArticle } from "@/lib/site-content";
import { toArticleSlug } from "@/lib/site-content";

export default function RelatedCarousel({ articles }: { articles: NewsArticle[] }) {
  const { ref, canLeft, canRight, scrollTo, dragProps } = useScrollCarousel(300);

  return (
    <div className="relative">
      {canLeft && <CarouselArrow dir="left" onClick={() => scrollTo("left")} />}

      <div
        ref={ref}
        {...dragProps}
        data-lenis-prevent
        className="overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none px-6"
      >
        <div className="flex gap-4 w-max pb-1">
          {articles.map((r) => (
            <Link
              key={toArticleSlug(r)}
              href={`/news/${toArticleSlug(r)}`}
              className="group w-64 sm:w-72 shrink-0 flex flex-col rounded-xl overflow-hidden bg-white shadow-sm"
            >
              <div className="h-40 overflow-hidden shrink-0">
                <img
                  src={r.image}
                  alt={r.title ?? ""}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex flex-col gap-2 flex-1">
                <p className="text-[11px] text-gray-400">{r.date}</p>
                <p className="text-[13px] font-semibold text-gray-800 leading-snug line-clamp-2 group-hover:text-[#e63000] transition-colors">
                  {r.title}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 text-[12px] font-semibold text-[#e63000]">
                  Read More <ArrowUpRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {canRight && <CarouselArrow dir="right" onClick={() => scrollTo("right")} />}
    </div>
  );
}
