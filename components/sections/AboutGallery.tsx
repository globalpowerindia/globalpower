"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import type { MediaItem } from "@/lib/site-content";

type GalleryItem = string | MediaItem;

function normalizeItem(item: GalleryItem): MediaItem {
  if (typeof item === "string") return { type: "image", url: item };
  return item;
}

export default function AboutGallery({ images }: { images: GalleryItem[] }) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const items = images.map(normalizeItem);

  const go = useCallback(
    (next: number, dir: "left" | "right") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent((next + items.length) % items.length);
        setAnimating(false);
      }, 420);
    },
    [animating, items.length]
  );

  const prev = useCallback(() => go(current - 1, "left"), [current, go]);
  const next = useCallback(() => go(current + 1, "right"), [current, go]);

  // Manage video play/pause on slide change
  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === current) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [current]);

  // Auto-advance (skip timer for video items — they advance on ended event)
  useEffect(() => {
    if (items.length <= 1) return;
    const currentItem = items[current];
    if (currentItem.type === "video") return; // video handles its own advance via onEnded
    timerRef.current = setTimeout(next, 5000);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current, items, next]);

  if (!items.length) return null;

  const outClass =
    direction === "right"
      ? "-translate-x-8 opacity-0"
      : "translate-x-8 opacity-0";
  const inClass =
    direction === "right"
      ? "translate-x-8 opacity-0"
      : "-translate-x-8 opacity-0";

  const getSlideClass = (i: number) => {
    if (i === current) {
      return animating ? outClass : "translate-x-0 opacity-100";
    }
    const incoming =
      animating && i === (current + (direction === "right" ? 1 : -1) + items.length) % items.length;
    return incoming ? "translate-x-0 opacity-100" : inClass;
  };

  return (
    <section className="pb-7 lg:pb-11.5">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
        <div className="relative h-52 overflow-hidden rounded-2xl bg-[#0a0a0a] lg:h-105">

          {items.map((item, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-all duration-420 ease-[cubic-bezier(0.16,1,0.3,1)] ${getSlideClass(i)}`}
            >
              {item.type === "video" ? (
                <video
                  ref={(el) => { videoRefs.current[i] = el; }}
                  src={item.url}
                  poster={item.poster}
                  muted
                  playsInline
                  preload="none"
                  onEnded={next}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={item.url}
                  alt={`Gallery item ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 1280px"
                />
              )}
            </div>
          ))}

          {/* Gradient overlay */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

          {/* Prev / Next arrows */}
          {items.length > 1 && (
            <>
              <button
                onClick={prev}
                aria-label="Previous"
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-black/60 lg:left-5 lg:p-3"
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-white stroke-2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 4l-6 6 6 6" />
                </svg>
              </button>
              <button
                onClick={next}
                aria-label="Next"
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-black/60 lg:right-5 lg:p-3"
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-white stroke-2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 4l6 6-6 6" />
                </svg>
              </button>
            </>
          )}

          {/* Dot indicators */}
          {items.length > 1 && (
            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
              {items.map((item, i) => (
                <button
                  key={i}
                  onClick={() => go(i, i > current ? "right" : "left")}
                  aria-label={`Go to item ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? "w-5 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/50 hover:bg-white/75"
                  }`}
                >
                  {item.type === "video" && i === current && (
                    <span className="sr-only">video</span>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Counter + type badge */}
          {/* <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5">
            {items[current].type === "video" && (
              <span className="rounded-full bg-black/40 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                Video
              </span>
            )}
            <span className="rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm lg:right-5 lg:top-5">
              {current + 1} / {items.length}
            </span>
          </div> */}
        </div>
      </div>
    </section>
  );
}
