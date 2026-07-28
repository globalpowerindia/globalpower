"use client";
import { useEffect, useRef, useState } from "react";

type Props = Omit<React.VideoHTMLAttributes<HTMLVideoElement>, "src"> & {
  src: string;
  rootMargin?: string;
};

export default function LazyVideo({ src, rootMargin = "200px", ...props }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [activeSrc, setActiveSrc] = useState("");
  const isVisible = useRef(false);

  // Step 1: track visibility — set src on first enter, play/pause on subsequent enters/exits
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          setActiveSrc(src);           // triggers re-render that writes src to the DOM node
          el.play().catch(() => undefined); // harmless if src not set yet; Step 2 covers it
        } else {
          el.pause();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [src, rootMargin]);

  // Step 2: after activeSrc is actually on the DOM element, load + play
  useEffect(() => {
    if (!activeSrc) return;
    const el = ref.current;
    if (!el) return;
    el.load();
    if (isVisible.current) el.play().catch(() => undefined);
  }, [activeSrc]);

  return <video ref={ref} src={activeSrc || undefined} {...props} />;
}
