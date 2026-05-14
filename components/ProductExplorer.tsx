"use client";

import { useState } from "react";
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

  if (!current) {
    return null;
  }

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

        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:gap-14">
          <aside className="w-full shrink-0 lg:w-44">
            <nav className="flex flex-col gap-4">
              {categories.map((category) => {
                const isActive = category.name === activeCategory;

                return (
                  <button
                    key={category.name}
                    onClick={() => setActiveCategory(category.name)}
                    className={`flex items-center gap-2 text-left text-[11px] font-bold uppercase tracking-wide transition-colors lg:text-[12px] ${
                      isActive ? "text-red-500" : "text-blue-500 hover:text-red-500"
                    }`}
                  >
                    {isActive ? (
                      <svg key="arrow-active" viewBox="0 0 8 10" className="h-2 w-1.5 shrink-0 fill-red-500 animate-fade-slide-in-left">
                        <path d="M0 0L8 5L0 10z" />
                      </svg>
                    ) : (
                      <span className="w-1.5 shrink-0" />
                    )}
                    <span key={isActive ? "active" : "idle"} className={isActive ? "animate-active-pop" : ""}>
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
                  className="animate-fade-slide-in flex flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-white"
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
