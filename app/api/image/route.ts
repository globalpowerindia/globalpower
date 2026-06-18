import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");

  // Only proxy Sanity CDN — prevents open-proxy abuse
  if (!url || !url.startsWith("https://cdn.sanity.io/")) {
    return new NextResponse("Bad request", { status: 400 });
  }

  try {
    // For GIFs: strip transcoding params that cause Sanity server-side re-encoding timeouts
    const fetchUrl = new URL(url);
    if (/\.gif$/i.test(fetchUrl.pathname)) {
      fetchUrl.searchParams.delete("auto");
      fetchUrl.searchParams.delete("q");
      fetchUrl.searchParams.delete("fm");
    }

    const upstream = await fetch(fetchUrl.toString());
    if (!upstream.ok) {
      return new NextResponse("Upstream error", { status: upstream.status });
    }

    const body = await upstream.arrayBuffer();

    return new NextResponse(body, {
      headers: {
        "Content-Type": upstream.headers.get("Content-Type") ?? "application/octet-stream",
        // Vercel edge CDN caches for 1 year after the first fetch
        "Cache-Control": "public, s-maxage=31536000, stale-while-revalidate=86400",
      },
    });
  } catch {
    return new NextResponse("Internal error", { status: 500 });
  }
}
