"use client";

import { useState, useEffect, useRef, useCallback } from "react";

export default function AboutGallery({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback(
    (next: number, dir: "left" | "right") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent((next + images.length) % images.length);
        setAnimating(false);
      }, 420);
    },
    [animating, images.length]
  );

  const prev = useCallback(() => go(current - 1, "left"), [current, go]);
  const next = useCallback(() => go(current + 1, "right"), [current, go]);

  // Auto-advance
  useEffect(() => {
    if (images.length <= 1) return;
    timerRef.current = setTimeout(next, 5000);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current, images.length, next]);

  if (!images.length) return null;

  const outClass =
    direction === "right"
      ? "-translate-x-8 opacity-0"
      : "translate-x-8 opacity-0";
  const inClass =
    direction === "right"
      ? "translate-x-8 opacity-0"
      : "-translate-x-8 opacity-0";

  return (
    <section className="pb-7 lg:pb-11.5">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
        <div className="relative h-52 overflow-hidden rounded-2xl bg-[#0a0a0a] lg:h-105">

          {/* Images */}
          {images.map((src, i) => (
            <img
              key={src + i}
              src={src}
              alt={`Gallery image ${i + 1}`}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-420 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                i === current
                  ? animating
                    ? outClass
                    : "translate-x-0 opacity-100"
                  : animating && i === (current + (direction === "right" ? 1 : -1) + images.length) % images.length
                  ? "translate-x-0 opacity-100"
                  : inClass
              }`}
            />
          ))}

          {/* Subtle gradient for controls visibility */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

          {/* Prev / Next arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-black/60 lg:left-5 lg:p-3"
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-white stroke-2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 4l-6 6 6 6" />
                </svg>
              </button>
              <button
                onClick={next}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-black/60 lg:right-5 lg:p-3"
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-white stroke-2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 4l6 6-6 6" />
                </svg>
              </button>
            </>
          )}

          {/* Dot indicators */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i, i > current ? "right" : "left")}
                  aria-label={`Go to image ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? "w-5 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/50 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
          )}

          {/* Counter badge */}
          <div className="absolute right-4 top-4 z-10 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm lg:right-5 lg:top-5">
            {current + 1} / {images.length}
          </div>
        </div>
      </div>
    </section>
  );
}
