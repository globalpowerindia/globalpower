"use client";
import { useEffect, useRef, useState } from "react";

type Props = Omit<React.VideoHTMLAttributes<HTMLVideoElement>, "src"> & {
  src: string;
  rootMargin?: string;
};

export default function LazyVideo({ src, rootMargin = "300px", ...props }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [activeSrc, setActiveSrc] = useState<string>("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveSrc(src);
          el.load();
          el.play().catch(() => undefined);
        } else {
          el.pause();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [src, rootMargin]);

  return <video ref={ref} src={activeSrc || undefined} {...props} />;
}
