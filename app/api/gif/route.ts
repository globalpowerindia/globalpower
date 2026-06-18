import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");

  // Only proxy Sanity CDN — prevents open-proxy abuse
  if (!url || !url.startsWith("https://cdn.sanity.io/")) {
    return new NextResponse("Bad request", { status: 400 });
  }

  try {
    // Strip Sanity transcoding params — `auto=format` triggers slow server-side re-encoding
    const cleanUrl = new URL(url);
    cleanUrl.searchParams.delete("auto");
    cleanUrl.searchParams.delete("q"); // quality param doesn't apply to GIFs

    const upstream = await fetch(cleanUrl.toString());
    if (!upstream.ok) {
      return new NextResponse("Upstream error", { status: upstream.status });
    }

    const body = await upstream.arrayBuffer();

    return new NextResponse(body, {
      headers: {
        "Content-Type": upstream.headers.get("Content-Type") ?? "image/gif",
        // Vercel edge CDN caches for 1 year after first hit; stale-while-revalidate
        // keeps serving stale while refreshing in the background
        "Cache-Control": "public, s-maxage=31536000, stale-while-revalidate=86400",
      },
    });
  } catch {
    return new NextResponse("Internal error", { status: 500 });
  }
}
