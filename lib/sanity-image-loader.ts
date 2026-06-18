export default function sanityImageLoader({ src, width, quality }: { src: string; width: number; quality?: number }): string {
  if (src.startsWith("https://cdn.sanity.io/")) {
    const url = new URL(src);
    const isGif = /\.gif$/i.test(url.pathname);
    if (!isGif) {
      // Inject the display width so Sanity serves a size-matched image.
      // Next.js passes breakpoint widths (640, 750, 828, 1080, 1200, 1920…)
      // based on the component's `sizes` prop — mobile gets 640px, desktop gets 1920px.
      url.searchParams.set("w", String(width));
      if (quality) url.searchParams.set("q", String(quality));
    }
    return `/api/image?url=${encodeURIComponent(url.toString())}`;
  }
  return src;
}
