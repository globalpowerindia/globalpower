"use client";
import { useRef, useEffect } from "react";
import Image from "next/image";
import type { HighlightItem, MediaItem } from "@/lib/site-content";

const isGif = (url: string) => /\.gif(\?|$)/i.test(url);
const gifSrc = (url: string) => isGif(url) ? `/api/gif?url=${encodeURIComponent(url)}` : url;

function Media({ item, alt = "", className }: { item: MediaItem; alt?: string; className: string }) {
  if (item.type === "video") {
    return (
      <video
        src={item.url}
        poster={item.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className={className}
      />
    );
  }
  return <Image src={gifSrc(item.url)} alt={alt} fill className={className} sizes="256px" unoptimized={isGif(item.url)} />;
}

function ExternalLinkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export default function ProductHighlights({ items }: { items: HighlightItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const rafRef = useRef(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    function tick() {
      if (el && !pausedRef.current) {
        el.scrollLeft += 1;
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = 0;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);

    const wheelHandler = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        el.scrollLeft += e.deltaX;
      }
    };
    el.addEventListener("wheel", wheelHandler, { passive: false });

    return () => {
      cancelAnimationFrame(rafRef.current);
      el.removeEventListener("wheel", wheelHandler);
    };
  }, []);

  const cardClassName =
    "group relative aspect-[0.7/1] w-64 shrink-0 overflow-hidden rounded-[14px] lg:aspect-auto lg:h-97.5 lg:w-60";

  return (
    <section className="bg-white py-12 lg:py-13.5" id="highlights">
      <div className="flex w-full flex-col items-center">
        <h2 className="mb-8 text-center font-heading text-[18px] uppercase leading-none text-[#0d517d] lg:mb-10 lg:text-[32px]">
          Product Highlights
        </h2>

        <div
          ref={scrollRef}
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; }}
          data-lenis-prevent
          className="w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none"
        >
          <div className="flex gap-4 w-max px-4 sm:px-6 lg:px-17">
            {[...items, ...items].map((item, i) => {
              const inner = (
                <>
                  <Media
                    item={item.media}
                    alt={item.alt}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {item.link && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="rounded-full bg-black/60 p-3 text-white backdrop-blur-sm">
                        <ExternalLinkIcon />
                      </div>
                    </div>
                  )}
                </>
              );

              if (item.link) {
                return (
                  <a
                    key={i}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClassName}
                    aria-label={item.alt || "View on YouTube / Instagram"}
                  >
                    {inner}
                  </a>
                );
              }

              return (
                <div key={i} className={cardClassName}>
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
