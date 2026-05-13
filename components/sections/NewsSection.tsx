import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NewsArticle } from "@/lib/site-content";

const shoppingBagIcon = "https://www.figma.com/api/mcp/asset/941e32de-3419-4759-9775-3b093882c8a3";

export default function NewsSection({ articles }: { articles: NewsArticle[] }) {
  return (
    <section className="bg-[#004f79] py-[48px] lg:py-[56px]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-10 px-4 sm:px-6 lg:px-[68px]">
        <div className="flex w-full items-center justify-center">
          <div className="flex-1">
            <h2 className="font-heading text-[18px] leading-none text-white uppercase lg:text-[32px]">
              Latest News
            </h2>
          </div>
        </div>

        <div className="grid w-full gap-4 lg:grid-cols-4">
          {articles.map((article, i) => (
            <div key={i} className="flex min-w-0 flex-col">
              <div className="relative h-[220px] shrink-0 overflow-hidden rounded-t-[12px] lg:h-[230px]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="absolute inset-0 h-full w-full rounded-t-[12px] object-cover pointer-events-none"
                />
              </div>

              <div className="flex flex-1 flex-col gap-5 rounded-b-[12px] bg-[#083a58] p-5">
                <p className="text-[13px] text-[#96b3c3]">{article.date}</p>
                <h3 className="font-heading text-[18px] uppercase leading-tight text-white">
                  {article.title}
                </h3>
                <p className="text-[14px] leading-normal text-[#96b3c3]">
                  {article.excerpt}
                </p>
                <div className="border-t border-white/10" />
                <Link
                  href="/news"
                  className="mt-auto inline-flex items-center gap-2 text-[14px] font-medium text-white transition-colors hover:text-[#d83a29]"
                >
                  Read More <ArrowUpRight size={20} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link
          href="/news"
          className="inline-flex items-center gap-2 rounded-[4px] bg-[#e34a33] px-6 py-[14px] text-[13px] font-extrabold uppercase text-white transition-colors hover:bg-[#b52d1f]"
        >
          <img src={shoppingBagIcon} alt="" className="w-6 h-6 object-contain" />
          View All Updates
        </Link>
      </div>
    </section>
  );
}
