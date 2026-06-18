export default function sanityImageLoader({ src }: { src: string; width: number; quality?: number }): string {
  // Route all Sanity CDN images through our caching proxy.
  // This bypasses /_next/image entirely for Sanity assets, eliminating the
  // 7-second upstream timeout that fires when Sanity CDN is bandwidth-throttled.
  // Vercel's edge CDN caches each /api/image response after the first fetch.
  if (src.startsWith("https://cdn.sanity.io/")) {
    return `/api/image?url=${encodeURIComponent(src)}`;
  }
  // Local assets and other external URLs: serve as-is
  return src;
}
