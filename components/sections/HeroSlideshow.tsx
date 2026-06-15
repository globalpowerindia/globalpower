"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import type { HeroSlide } from "@/lib/site-content";

export default function HeroSlideshow({ slides }: { slides: HeroSlide[] }) {
  const [current, setCurrent] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, [slides.length]);

  // Image slides have no "ended" event — fall back to a 5 s timer
  useEffect(() => {
    if (slides.length <= 1) return;
    if (slides[current]?.type === "video") return;
    const timer = setTimeout(next, 5000);
    return () => clearTimeout(timer);
  }, [current, next, slides]);

  // Explicitly play the active video and pause all others
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === current) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [current]);

  return (
    <div className="absolute inset-0">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          {slide.type === "video" ? (
            <video
              ref={(el) => { videoRefs.current[i] = el; }}
              src={slide.url}
              poster={slide.poster}
              muted
              playsInline
              preload={i === 0 ? "metadata" : "none"}
              loop={slides.length <= 1}
              onEnded={slides.length > 1 ? next : undefined}
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={slide.url}
              alt=""
              className="w-full h-full object-cover pointer-events-none"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : undefined}
            />
          )}
        </div>
      ))}

      {slides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-6 bg-white" : "w-1.5 bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
