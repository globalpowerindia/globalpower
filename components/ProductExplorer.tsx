"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import type { ProductCategory } from "@/lib/site-content";

type Props = {
  intro: string;
  categories: ProductCategory[];
  initialCategory?: string;
};

function slug(name: string) {
  return "cat-" + name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

function findCategory(categories: ProductCategory[], query: string | undefined) {
  if (!query) return undefined;
  const q = query.trim().toLowerCase();

  // 1. Exact
  const exact = categories.find((c) => c.name === query);
  if (exact) return exact;

  // 2. Case-insensitive
  const ci = categories.find((c) => c.name.trim().toLowerCase() === q);
  if (ci) return ci;

  // 3. Alphanumeric slug (removes spaces / punctuation)
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const slugMatch = categories.find((c) => norm(c.name) === norm(q));
  if (slugMatch) return slugMatch;

  // 4. Character-frequency similarity — handles 1-2 char typos and singular/plural
  const freq = (s: string) => {
    const f: Record<string, number> = {};
    for (const c of norm(s)) f[c] = (f[c] || 0) + 1;
    return f;
  };
  const similarity = (a: string, b: string) => {
    const fa = freq(a), fb = freq(b);
    let common = 0;
    for (const [c, count] of Object.entries(fa)) common += Math.min(count, fb[c] ?? 0);
    return common / Math.max(norm(a).length, norm(b).length);
  };

  let best: ProductCategory | undefined;
  let bestScore = 0;
  for (const cat of categories) {
    const score = similarity(cat.name, q);
    if (score > bestScore) { bestScore = score; best = cat; }
  }
  return bestScore >= 0.85 ? best : undefined;
}

export default function ProductExplorer({ intro, categories, initialCategory }: Props) {
  const [active, setActive] = useState(
    findCategory(categories, initialCategory)?.name ?? categories[0]?.name ?? ""
  );

  const pillRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const stripRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map());
  const cardGridRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const isManuallScrolling = useRef(!!initialCategory); // block scroll-spy until we've scrolled to initial category

  // Keep active pill centred in the mobile strip
  useEffect(() => {
    const pill = pillRefs.current.get(active);
    const strip = stripRef.current;
    if (!pill || !strip) return;
    strip.scrollTo({
      left: pill.offsetLeft - strip.offsetWidth / 2 + pill.offsetWidth / 2,
      behavior: "smooth",
    });
  }, [active]);

  // Scroll-spy: track which category section is in the "active zone" of the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isManuallScrolling.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length === 0) return;
        const matched = categories.find((c) => slug(c.name) === visible[0].target.id);
        if (matched) setActive(matched.name);
      },
      // Element is "active" when it occupies the band between 15 % and 55 % from the top
      { rootMargin: "-15% 0px -45% 0px", threshold: 0 }
    );

    sectionRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [categories]);

  // Card entrance animation: add is-visible once the grid scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );

    cardGridRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [categories]);

  // Click / tap: jump to that category section
  const jumpTo = useCallback((name: string) => {
    const el = sectionRefs.current.get(name);
    if (!el) return;
    isManuallScrolling.current = true;
    setActive(name);
    const offset = 120; // navbar + pill strip height
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
    // Re-enable scroll-spy after animation settles
    setTimeout(() => { isManuallScrolling.current = false; }, 900);
  }, []);

  // On mount: scroll to the category from the URL query param.
  // [] dep array is intentional — run once on mount only, captures initialCategory via closure.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!initialCategory) return;
    const matched = findCategory(categories, initialCategory);
    if (!matched) { isManuallScrolling.current = false; return; }
    setActive(matched.name);

    const doScroll = () => {
      const el = sectionRefs.current.get(matched.name);
      if (!el) { isManuallScrolling.current = false; return; }
      isManuallScrolling.current = true;
      let docTop = 0;
      let node: HTMLElement | null = el;
      while (node) { docTop += node.offsetTop; node = node.offsetParent as HTMLElement | null; }
      window.scrollTo({ top: Math.max(0, docTop - 120), behavior: "instant" });
    };

    const t1 = requestAnimationFrame(() => requestAnimationFrame(doScroll));
    const t2 = setTimeout(() => {
      doScroll();
      setTimeout(() => { isManuallScrolling.current = false; }, 100);
    }, 400);
    const t3 = setTimeout(() => {
      doScroll();
      setTimeout(() => { isManuallScrolling.current = false; }, 100);
    }, 1000);
    return () => { cancelAnimationFrame(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (!categories.length) return null;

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

      {/* Mobile: sticky pill strip */}
      <div className="sticky top-21 z-20 bg-white/95 shadow-[0_2px_10px_rgba(0,0,0,0.07)] backdrop-blur-sm lg:hidden">
        <div className="relative mx-auto max-w-360">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-10 bg-linear-to-r from-white/90 to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-10 bg-linear-to-l from-white/90 to-transparent" />
          <div ref={stripRef} className="flex gap-2 overflow-x-auto px-4 py-3" style={{ scrollbarWidth: "none" }}>
            {categories.map((cat) => (
              <button
                key={cat.name}
                ref={(el) => { if (el) pillRefs.current.set(cat.name, el); else pillRefs.current.delete(cat.name); }}
                onClick={() => jumpTo(cat.name)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wide transition-all duration-200 ${
                  cat.name === active
                    ? "border-red-500 bg-red-500 text-white shadow-[0_2px_10px_rgba(216,58,41,0.35)]"
                    : "border-[#d4dde4] bg-white text-blue-500"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
        <div className="mt-6 flex flex-col gap-0 lg:mt-8 lg:flex-row lg:gap-14">

          {/* Desktop: sticky sidebar */}
          <aside className="hidden shrink-0 lg:block lg:w-48">
            <nav className="sticky top-28 flex flex-col gap-0.5">
              {categories.map((cat) => {
                const isActive = cat.name === active;
                return (
                  <button
                    key={cat.name}
                    onClick={() => jumpTo(cat.name)}
                    className={`relative flex w-full items-center gap-2 rounded-r-lg py-2.5 pl-4 pr-3 text-left text-[11px] font-bold uppercase tracking-wide transition-all duration-200 lg:text-[12px] ${
                      isActive
                        ? "bg-red-500/10 text-red-500 shadow-[inset_0_0_0_1px_rgba(216,58,41,0.12)]"
                        : "text-blue-500 hover:bg-red-500/5 hover:text-red-400"
                    }`}
                  >
                    <span className={`absolute left-0 top-1 bottom-1 w-0.75 rounded-r-full transition-colors duration-200 ${isActive ? "bg-red-500" : "bg-transparent"}`} />
                    {isActive ? (
                      <svg viewBox="0 0 8 10" className="h-2 w-1.5 shrink-0 animate-fade-slide-in-left fill-red-500">
                        <path d="M0 0L8 5L0 10z" />
                      </svg>
                    ) : (
                      <span className="w-1.5 shrink-0" />
                    )}
                    <span className={isActive ? "animate-active-pop" : ""}>{cat.name}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* All categories stacked */}
          <div className="flex-1 min-w-0">
            {categories.map((cat, catIdx) => (
              <div
                key={cat.name}
                id={slug(cat.name)}
                ref={(el) => { if (el) sectionRefs.current.set(cat.name, el); else sectionRefs.current.delete(cat.name); }}
                className={`py-8 ${catIdx > 0 ? "border-t border-[#e8e8e8]" : ""}`}
              >
                {/* Category header: heading + hero image */}
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
                  <div className="flex-1">
                    <h3 className="font-heading text-[18px] uppercase leading-[0.95] text-blue-500 lg:text-[28px]">
                      {(cat.heading ?? []).map((line, i) => (
                        <span key={line}>{line}{i < (cat.heading ?? []).length - 1 && <br />}</span>
                      ))}
                    </h3>
                    <p className="mt-4 text-[13px] leading-normal text-dark-500 lg:text-[15px]">{cat.desc1}</p>
                    <p className="mt-3 text-[13px] leading-normal text-dark-500 lg:text-[14px]">{cat.desc2}</p>
                  </div>
                  <div className="relative w-full shrink-0 h-48 md:w-[38%] lg:h-64">
                    {cat.heroVideo ? (
                      <video
                        src={cat.heroVideo}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <>
                        {cat.heroImage && (
                          <Image src={cat.heroImage} alt={cat.name} fill className="object-contain" sizes="(max-width: 768px) 100vw, 38vw" />
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Sub-product cards — animate in on scroll */}
                <div
                  ref={(el) => { if (el) cardGridRefs.current.set(cat.name, el); else cardGridRefs.current.delete(cat.name); }}
                  className="cards-grid mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
                >
                  {(cat.subProducts ?? []).map((sub) => (
                    <div
                      key={sub.title}
                      className="product-card flex flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-white transition-shadow hover:shadow-md active:scale-[0.97]"
                    >
                      <div className="relative flex h-40 items-center justify-center bg-white p-4 lg:h-44">
                        {sub.video ? (
                          <video
                            src={sub.video}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="h-full w-full object-contain p-4"
                          />
                        ) : (
                          <>
                            {sub.img && (
                              <Image src={sub.img} alt={sub.title} fill className="object-contain p-4" sizes="(max-width: 640px) 50vw, 25vw" />
                            )}
                          </>
                        )}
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
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
