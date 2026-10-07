import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/visit-store", destination: "/visit-card", permanent: true }];
  },
  images: {
    // Custom loader routes all cdn.sanity.io images through /api/image proxy,
    // bypassing /_next/image's 7-second upstream timeout entirely.
    // Vercel's edge CDN caches each response after the first fetch.
    loaderFile: "./lib/sanity-image-loader.ts",
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "www.figma.com" },
    ],
    // formats is not used when loaderFile is set (no Sharp processing for Sanity images)
  },
};

export default nextConfig;
