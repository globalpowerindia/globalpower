export default function sanityImageLoader({ src }: { src: string; width: number; quality?: number }): string {
  if (src.startsWith("https://cdn.sanity.io/")) {
    return `/api/image?url=${encodeURIComponent(src)}`;
  }
  return src;
}
