"use client";

import { useState, useRef, useEffect } from "react";
import type { ProductCategory } from "@/lib/site-content";

type ProductExplorerProps = {
  intro: string;
  categories: ProductCategory[];
  initialCategory?: string;
};

export default function ProductExplorer({ intro, categories, initialCategory }: ProductExplorerProps) {
  const [activeCategory, setActiveCategory] = useState(
    categories.find((c) => c.name === initialCategory)?.name ?? categories[0]?.name ?? ""
  );
  const current = categories.find((category) => category.name === activeCategory) ?? categories[0];
  const pillRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const stripRef = useRef<HTMLDivElement>(null);

  // Auto-scroll active pill to centre of the strip
  useEffect(() => {
    const pill = pillRefs.current.get(activeCategory);
    const strip = stripRef.current;
    if (!pill || !strip) return;
    const scrollTarget = pill.offsetLeft - strip.offsetWidth / 2 + pill.offsetWidth / 2;
    strip.scrollTo({ left: scrollTarget, behavior: "smooth" });
  }, [activeCategory]);

  if (!current) return null;

  return (
    <section className="bg-white py-7 lg:py-11.5">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
        <h2 className="font-heading text-[18px] uppercase leading-none text-blue-500 lg:text-[32px]">
          Explore Our Products
        </h2>
        <p className="mt-3 max-w-3xl text-[13px] leading-[1.45] text-dark-500 lg:text-[15px]">
          {intro}
        </p>
        <hr className="mt-6 border-[#e8e8e8]" />
      </div>

      {/* Mobile: sticky pill strip with fade-gradient scroll hints */}
      <div className="sticky top-21 z-20 bg-white/95 shadow-[0_2px_10px_rgba(0,0,0,0.07)] backdrop-blur-sm lg:hidden">
        <div className="relative mx-auto max-w-360">
          {/* Left fade hint */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-10 bg-linear-to-r from-white/90 to-transparent" />
          {/* Right fade hint */}
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-10 bg-linear-to-l from-white/90 to-transparent" />

          <div
            ref={stripRef}
            className="flex gap-2 overflow-x-auto px-4 py-3"
            style={{ scrollbarWidth: "none" }}
          >
            {categories.map((category) => {
              const isActive = category.name === activeCategory;
              return (
                <button
                  key={category.name}
                  ref={(el) => {
                    if (el) pillRefs.current.set(category.name, el);
                    else pillRefs.current.delete(category.name);
                  }}
                  onClick={() => setActiveCategory(category.name)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wide transition-all duration-200 ${
                    isActive
                      ? "border-red-500 bg-red-500 text-white shadow-[0_2px_10px_rgba(216,58,41,0.35)]"
                      : "border-[#d4dde4] bg-white text-blue-500"
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
        <div className="mt-6 flex flex-col gap-8 lg:mt-8 lg:flex-row lg:gap-14">
          {/* Desktop: vertical sidebar */}
          <aside className="hidden shrink-0 lg:block lg:w-48">
            <nav className="flex flex-col gap-0.5">
              {categories.map((category) => {
                const isActive = category.name === activeCategory;
                return (
                  <button
                    key={category.name}
                    onClick={() => setActiveCategory(category.name)}
                    className={`relative flex w-full items-center gap-2 rounded-r-lg py-2.5 pl-4 pr-3 text-left text-[11px] font-bold uppercase tracking-wide transition-all duration-200 lg:text-[12px] ${
                      isActive
                        ? "text-red-500 bg-red-500/10 shadow-[inset_0_0_0_1px_rgba(216,58,41,0.12)]"
                        : "text-blue-500 hover:text-red-400 hover:bg-red-500/5"
                    }`}
                  >
                    {/* Left accent bar */}
                    <span
                      className={`absolute left-0 top-1 bottom-1 w-0.75 rounded-r-full transition-colors duration-200 ${
                        isActive ? "bg-red-500" : "bg-transparent"
                      }`}
                    />
                    {isActive ? (
                      <svg viewBox="0 0 8 10" className="h-2 w-1.5 shrink-0 fill-red-500 animate-fade-slide-in-left">
                        <path d="M0 0L8 5L0 10z" />
                      </svg>
                    ) : (
                      <span className="w-1.5 shrink-0" />
                    )}
                    <span className={isActive ? "animate-active-pop" : ""}>
                      {category.name}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="flex-1 min-w-0" key={activeCategory}>
            <div className="animate-fade-slide-in flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
              <div className="flex-1">
                <h3 className="font-heading text-[18px] uppercase leading-[0.95] text-blue-500 lg:text-[28px]">
                  {current.heading.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < current.heading.length - 1 && <br />}
                    </span>
                  ))}
                </h3>
                <p className="mt-4 text-[13px] leading-normal text-dark-500 lg:text-[15px]">
                  {current.desc1}
                </p>
                <p className="mt-3 text-[13px] leading-normal text-dark-500 lg:text-[14px]">
                  {current.desc2}
                </p>
              </div>

              <div className="w-full shrink-0 md:w-[38%]">
                <img
                  src={current.heroImage}
                  alt={current.name}
                  className="h-48 w-full object-contain lg:h-64"
                />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {current.subProducts.map((sub, i) => (
                <div
                  key={sub.title}
                  className="animate-fade-slide-in flex flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-white transition-transform duration-150 active:scale-[0.97]"
                  style={{ animationDelay: `${i * 45}ms` }}
                >
                  <div className="flex h-40 items-center justify-center bg-white p-4 lg:h-44">
                    <img src={sub.img} alt={sub.title} className="h-full w-full object-contain" />
                  </div>
                  <div className="bg-red-500 px-3 py-2 text-center">
                    <span className="text-[10px] font-bold uppercase text-white lg:text-[11px]">{sub.title}</span>
                  </div>
                  <div className="px-3 py-3">
                    <p className="text-[11px] leading-relaxed text-dark-500 lg:text-[12px]">{sub.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
