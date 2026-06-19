"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CategoryCard, SlideItem } from "@/lib/site-content";
import { useScrollCarousel } from "@/hooks/useScrollCarousel";
import { CarouselArrow } from "@/components/ui/CarouselArrow";

function MediaSlideshow({ items, name }: { items: SlideItem[]; name: string }) {
  const [current, setCurrent] = useState(0);
  const videoRefs = useRef<Map<number, HTMLVideoElement>>(new Map());

  useEffect(() => {
    if (items.length <= 1) return;
    const currentItem = items[current];
    // For video slides: advance after the video duration (max 8s), else 3s for images
    const delay = currentItem.type === "video" ? 8000 : 3000;
    const timer = setTimeout(() => {
      setCurrent((c) => (c + 1) % items.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [current, items]);

  // Play/pause videos as they become active
  useEffect(() => {
    videoRefs.current.forEach((el, idx) => {
      if (idx === current) {
        el.currentTime = 0;
        el.play().catch(() => undefined);
      } else {
        el.pause();
      }
    });
  }, [current]);

  return (
    <div className="relative h-32 lg:h-36 w-full shrink-0 transition-transform duration-500 group-hover:scale-105">
      {items.map((item, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          {item.type === "video" && item.url ? (
            <video
              ref={(el) => { if (el) videoRefs.current.set(i, el); else videoRefs.current.delete(i); }}
              src={item.url}
              muted
              playsInline
              preload="none"
              loop={items.length === 1}
              className="h-full w-full object-contain pointer-events-none"
            />
          ) : item.type === "image" && item.url ? (
            <Image
              src={item.url}
              alt={i === 0 ? name : ""}
              fill
              className="object-contain pointer-events-none"
              sizes="(max-width: 640px) 208px, 248px"
            />
          ) : null}
        </div>
      ))}
      {items.length > 1 && (
        <div className="absolute bottom-1 left-1/2 z-10 flex -translate-x-1/2 gap-1">
          {items.map((_, i) => (
            <span
              key={i}
              className={`block rounded-full transition-all duration-300 ${
                i === current ? "w-3 h-1 bg-blue-400" : "w-1 h-1 bg-blue-200"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function TopCategories({ categories }: { categories: CategoryCard[] }) {
  const { ref, canLeft, canRight, scrollTo, dragProps } = useScrollCarousel(260);

  return (
    <section className="bg-blue-500 px-4 py-8 sm:px-6 lg:px-17 lg:py-12 flex flex-col gap-6 lg:gap-8">
      <h2 className="font-heading text-white text-[22px] lg:text-[32px] leading-none uppercase">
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
            {categories.map((cat) => {
              const slideItems = cat.slideItems && cat.slideItems.length > 0 ? cat.slideItems : null;

              return (
                <Link
                  key={cat.name}
                  href={`/products?category=${encodeURIComponent(cat.name)}`}
                  scroll={false}
                  className="relative bg-white rounded-2xl flex flex-col gap-3 items-start pt-5 pb-4 px-4 w-52 sm:w-56 lg:w-62 shrink-0 group"
                >
                  {/* Best Seller ribbon */}
                  <div className="absolute z-10 flex flex-col" style={{ left: "-14px", top: "11px" }}>
                    <div className="bg-red-500 flex items-center justify-center px-2 py-0.5">
                      <span className="font-manrope font-semibold text-white text-[11px] lg:text-[12px] leading-none whitespace-nowrap">
                        Best Seller
                      </span>
                    </div>
                    <div style={{ width: 0, height: 0, borderRight: "14px solid #8B1A0E", borderBottom: "8px solid transparent" }} />
                  </div>

                  {slideItems ? (
                    <MediaSlideshow items={slideItems} name={cat.name} />
                  ) : (
                    <div className="relative h-32 lg:h-36 w-full shrink-0">
                      {cat.image && (
                        <Image
                          src={cat.image}
                          alt={cat.name}
                          fill
                          className="object-contain pointer-events-none group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 640px) 208px, 248px"
                        />
                      )}
                    </div>
                  )}

                  <div className="w-full h-px bg-blue-100 shrink-0" />

                  <div className="flex flex-col gap-2 items-center text-center w-full">
                    <p className="font-heading text-blue-500 text-[13px] lg:text-[15px] leading-none uppercase w-full">
                      {cat.name}
                    </p>
                    <p className="font-manrope font-medium text-dark-400 text-[11px] lg:text-[12px] leading-normal w-full line-clamp-2">
                      {cat.desc}
                    </p>
                  </div>

                  <button className="w-full h-10 bg-blue-100 border border-blue-400 rounded-lg flex items-center justify-center px-4 font-manrope font-bold text-blue-400 text-[12px] lg:text-[13px] leading-none whitespace-nowrap hover:bg-blue-400 hover:text-white transition-colors duration-300 shrink-0">
                    Learn More
                  </button>
                </Link>
              );
            })}
          </div>
        </div>

        {canRight && <CarouselArrow dir="right" onClick={() => scrollTo("right")} />}
      </div>
    </section>
  );
}
