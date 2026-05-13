"use client";

import { useRef, useState } from "react";

export default function IntroVideo({ src }: { src: string }) {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function dismiss() {
    setFading(true);
    document.cookie = "gpt_intro_played=1; path=/";
    setTimeout(() => setHidden(true), 500);
  }

  if (hidden) return null;

  return (
    <div
      className="fixed inset-0 z-9999 bg-black"
      style={{ opacity: fading ? 0 : 1, transition: "opacity 0.5s ease" }}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
        onEnded={dismiss}
      />
    </div>
  );
}
