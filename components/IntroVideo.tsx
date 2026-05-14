"use client";
import { useRef, useState, useEffect } from "react";

export default function IntroVideo({ src }: { src: string }) {
  const [shouldShow, setShouldShow] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const shouldShowRef = useRef(false);

  useEffect(() => {
    const w = window as any;
    const initPath = w.__gptIP as string | undefined;
    const startedOnHome = initPath === "/" || !initPath;
    if (!startedOnHome) return;
    if (w.__gptShown) return;

    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
    const isReload = nav?.type === "reload";
    const hasSeen = sessionStorage.getItem("gpt_intro_seen");

    if (isReload || !hasSeen) {
      w.__gptShown = true;
      sessionStorage.setItem("gpt_intro_seen", "1");
      shouldShowRef.current = true;
      setShouldShow(true);
    }
  }, []);

  function handleCanPlay() {
    if (shouldShowRef.current) setVideoReady(true);
  }

  function handleEnd() {
    const el = overlayRef.current;
    if (el) {
      el.style.transition = "opacity 0.8s ease";
      el.style.opacity = "0";
    }
    setTimeout(() => setDone(true), 900);
  }

  if (!shouldShow || done) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-9999 bg-black"
      // Invisible until video is buffered enough to play — no black wait screen
      style={{ opacity: videoReady ? 1 : 0, pointerEvents: videoReady ? "auto" : "none" }}
    >
      <video
        src={src}
        autoPlay
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
        onCanPlay={handleCanPlay}
        onEnded={handleEnd}
      />
    </div>
  );
}
