import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";

const GIF_SIZE_LIMIT = 600 * 1024; // 600 KB

async function compressGif(raw: Buffer): Promise<Buffer> {
  // Resize to max 400px wide + reduce color palette from 256 → 128 colors.
  // Uses cgif encoder + imagequant (both compiled into this Sharp build).
  // Typical result: 1.5 MB → 300–500 KB, animation preserved.
  return sharp(raw, { animated: true })
    .resize({ width: 400, withoutEnlargement: true })
    .gif({ colours: 128, effort: 7 })
    .toBuffer();
}

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");

  // Only proxy Sanity CDN — prevents open-proxy abuse
  if (!url || !url.startsWith("https://cdn.sanity.io/")) {
    return new NextResponse("Bad request", { status: 400 });
  }

  try {
    const fetchUrl = new URL(url);
    const isGif = /\.gif$/i.test(fetchUrl.pathname);

    // GIFs: strip any Sanity transcoding params (auto=format causes slow server-side re-encoding)
    if (isGif) {
      fetchUrl.searchParams.delete("auto");
      fetchUrl.searchParams.delete("q");
      fetchUrl.searchParams.delete("fm");
    }

    const upstream = await fetch(fetchUrl.toString());
    if (!upstream.ok) {
      return new NextResponse("Upstream error", { status: upstream.status });
    }

    const rawBuffer = Buffer.from(await upstream.arrayBuffer());
    const contentType = upstream.headers.get("Content-Type") ?? "application/octet-stream";

    // Compress GIFs that exceed 600 KB.
    // This runs once — result is cached on Vercel edge for 1 year.
    if (isGif && rawBuffer.length > GIF_SIZE_LIMIT) {
      try {
        const compressed = await compressGif(rawBuffer);
        return new NextResponse(new Uint8Array(compressed), {
          headers: {
            "Content-Type": "image/gif",
            "Cache-Control": "public, max-age=604800, s-maxage=31536000, stale-while-revalidate=86400",
            "X-Gif-Original-Size": String(rawBuffer.length),
            "X-Gif-Compressed-Size": String(compressed.length),
          },
        });
      } catch {
        // Sharp failed (e.g. single-frame or corrupted GIF) — fall through and serve original
      }
    }

    return new NextResponse(new Uint8Array(rawBuffer), {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=604800, s-maxage=31536000, stale-while-revalidate=86400",
      },
    });
  } catch {
    return new NextResponse("Internal error", { status: 500 });
  }
}
