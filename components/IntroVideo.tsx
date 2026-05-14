"use client";
import { useRef, useState, useEffect } from "react";

export default function IntroVideo({ src }: { src: string }) {
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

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
      setVisible(true);
    }
  }, []);

  function handleEnd() {
    const el = overlayRef.current;
    if (el) {
      el.style.transition = "opacity 0.8s ease";
      el.style.opacity = "0";
    }
    setTimeout(() => setDone(true), 900);
  }

  if (!visible || done) return null;

  return (
    <div ref={overlayRef} className="fixed inset-0 z-9999 bg-black">
      <video
        src={src}
        autoPlay
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
        onEnded={handleEnd}
      />
    </div>
  );
}
