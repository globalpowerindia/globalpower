"use client";
import { useRef, useState } from "react";

export default function IntroVideo({ src }: { src: string }) {
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  function handleEnd() {
    document.cookie = "gpt_intro_played=1; path=/";
    const el = overlayRef.current;
    if (el) {
      el.style.transition = "opacity 0.8s ease";
      el.style.opacity = "0";
    }
    setTimeout(() => setDone(true), 900);
  }

  if (done) return null;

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
