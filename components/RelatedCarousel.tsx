"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useScrollCarousel } from "@/hooks/useScrollCarousel";
import { CarouselArrow } from "@/components/ui/CarouselArrow";
import type { NewsArticle } from "@/lib/site-content";
import { toArticleSlug } from "@/lib/site-content";

export default function RelatedCarousel({ articles }: { articles: NewsArticle[] }) {
  const { ref, canLeft, canRight, scrollTo, dragProps } = useScrollCarousel(400);

  return (
    <div className="relative">
      {canLeft && <CarouselArrow dir="left" onClick={() => scrollTo("left")} />}

      <div
        ref={ref}
        {...dragProps}
        data-lenis-prevent
        className="overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none -mx-6 px-6 lg:-mx-25 lg:px-25"
      >
        <div className="flex gap-5 w-max pb-2">
          {articles.map((r) => (
            <div key={toArticleSlug(r)} className="w-80 lg:w-120 shrink-0 flex flex-col">
              <Link
                href={`/news/${toArticleSlug(r)}`}
                className="relative block h-50 lg:h-63.5 overflow-hidden rounded-lg shrink-0"
              >
                <Image
                  src={r.image}
                  alt={r.title ?? ""}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 1024px) 320px, 480px"
                />
              </Link>

              <div className="flex flex-col gap-5 py-6">
                <p className="text-[15px] lg:text-[16px] font-normal text-dark-400">
                  {r.date}
                </p>
                <Link href={`/news/${toArticleSlug(r)}`}>
                  <h3 className="font-heading text-[18px] lg:text-[20px] uppercase leading-tight text-dark-500 hover:text-red-500 transition-colors">
                    {r.title}
                  </h3>
                </Link>
                <p className="text-[15px] lg:text-[16px] font-normal leading-normal text-dark-400 line-clamp-2">
                  {r.excerpt}
                </p>
                <div className="border-t border-gray-200" />
                <Link
                  href={`/news/${toArticleSlug(r)}`}
                  className="inline-flex items-center gap-2 text-[17px] lg:text-[18px] font-medium text-blue-400 hover:text-[#004f79] transition-colors"
                >
                  Read More
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {canRight && <CarouselArrow dir="right" onClick={() => scrollTo("right")} />}
    </div>
  );
}
