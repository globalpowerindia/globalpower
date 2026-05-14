"use client";
import Link from "next/link";
import type { CategoryCard } from "@/lib/site-content";
import { useScrollCarousel } from "@/hooks/useScrollCarousel";
import { CarouselArrow } from "@/components/ui/CarouselArrow";

export default function TopCategories({ categories }: { categories: CategoryCard[] }) {
  const { ref, canLeft, canRight, scrollTo, dragProps } = useScrollCarousel(260);

  return (
    <section className="bg-blue-500 px-4 py-8 sm:px-6 lg:px-17 lg:py-12 flex flex-col gap-6 lg:gap-8">
      <h2 className="font-['Archivo_Black',sans-serif] text-white text-[22px] lg:text-[32px] leading-none uppercase">
        Top Categories
      </h2>

      <div className="relative">
        {canLeft && <CarouselArrow dir="left" onClick={() => scrollTo("left")} />}

        <div
          ref={ref}
          {...dragProps}
          data-lenis-prevent
          className="overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-17 lg:px-17"
        >
          <div className="flex gap-4 w-max">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/products?category=${encodeURIComponent(cat.name)}`}
                className="relative bg-white rounded-2xl flex flex-col gap-3 items-start pt-5 pb-4 px-4 w-52 sm:w-56 lg:w-62 shrink-0 group"
              >
                {/* Best Seller ribbon */}
                <div className="absolute z-10 flex flex-col" style={{ left: "-14px", top: "11px" }}>
                  <div className="bg-red-500 flex items-center justify-center px-2 py-0.5">
                    <span className="font-['Manrope',sans-serif] font-semibold text-white text-[11px] lg:text-[12px] leading-none whitespace-nowrap">
                      Best Seller
                    </span>
                  </div>
                  <div style={{ width: 0, height: 0, borderRight: "14px solid #8B1A0E", borderBottom: "8px solid transparent" }} />
                </div>

                <div className="relative h-32 lg:h-36 w-full shrink-0">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="w-full h-px bg-blue-100 shrink-0" />

                <div className="flex flex-col gap-2 items-center text-center w-full">
                  <p className="font-['Archivo_Black',sans-serif] text-blue-500 text-[13px] lg:text-[15px] leading-none uppercase w-full">
                    {cat.name}
                  </p>
                  <p className="font-['Manrope',sans-serif] font-medium text-dark-400 text-[11px] lg:text-[12px] leading-normal w-full line-clamp-2">
                    {cat.desc}
                  </p>
                </div>

                <button className="w-full h-10 bg-blue-100 border border-blue-400 rounded-lg flex items-center justify-center px-4 font-['Manrope',sans-serif] font-bold text-blue-400 text-[12px] lg:text-[13px] leading-none whitespace-nowrap hover:bg-blue-400 hover:text-white transition-colors duration-300 shrink-0">
                  Learn More
                </button>
              </Link>
            ))}
          </div>
        </div>

        {canRight && <CarouselArrow dir="right" onClick={() => scrollTo("right")} />}
      </div>
    </section>
  );
}
