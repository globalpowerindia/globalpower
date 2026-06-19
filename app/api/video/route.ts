import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");

  if (!url || !url.startsWith("https://cdn.sanity.io/")) {
    return new NextResponse("Bad request", { status: 400 });
  }

  const upstreamHeaders: HeadersInit = {};
  const range = req.headers.get("range");
  if (range) upstreamHeaders["Range"] = range;

  const upstream = await fetch(url, { headers: upstreamHeaders });

  if (!upstream.ok && upstream.status !== 206) {
    return new NextResponse("Upstream error", { status: upstream.status });
  }

  const responseHeaders: Record<string, string> = {
    "Content-Type": upstream.headers.get("Content-Type") ?? "video/mp4",
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=604800, s-maxage=31536000, stale-while-revalidate=86400",
  };

  const contentLength = upstream.headers.get("Content-Length");
  if (contentLength) responseHeaders["Content-Length"] = contentLength;

  const contentRange = upstream.headers.get("Content-Range");
  if (contentRange) responseHeaders["Content-Range"] = contentRange;

  return new NextResponse(upstream.body, {
    status: upstream.status,
    headers: responseHeaders,
  });
}
