"use client";
import { useRef, useState, useEffect } from "react";

export default function IntroVideo({ src }: { src: string }) {
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = window as any;
    // __gptIP is set once by the inline script on every hard load.
    // If the session didn't start on the homepage, never show the video.
    const initPath = w.__gptIP as string | undefined;
    const startedOnHome = initPath === "/" || !initPath;
    if (!startedOnHome) return;

    // __gptShown is an in-memory flag — resets on every hard load.
    // If already set, IntroVideo has mounted before in this JS session
    // meaning the user navigated back; don't show again.
    
    if (w.__gptShown) return;

    w.__gptShown = true;
    setVisible(true);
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
        preload="none"
        className="h-full w-full object-cover"
        onEnded={handleEnd}
      />
    </div>
  );
}
