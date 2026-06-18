import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";

const GIF_SIZE_LIMIT = 600 * 1024; // 600 KB

async function compressGif(raw: Buffer): Promise<Buffer> {
  return sharp(raw, { animated: true })
    .resize({ width: 400, withoutEnlargement: true })
    .gif({ colours: 128, effort: 7 })
    .toBuffer();
}

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");

  if (!url || !url.startsWith("https://cdn.sanity.io/")) {
    return new NextResponse("Bad request", { status: 400 });
  }

  try {
    const cleanUrl = new URL(url);
    cleanUrl.searchParams.delete("auto");
    cleanUrl.searchParams.delete("q");

    const upstream = await fetch(cleanUrl.toString());
    if (!upstream.ok) {
      return new NextResponse("Upstream error", { status: upstream.status });
    }

    const rawBuffer = Buffer.from(await upstream.arrayBuffer());

    if (rawBuffer.length > GIF_SIZE_LIMIT) {
      try {
        const compressed = await compressGif(rawBuffer);
        return new NextResponse(new Uint8Array(compressed), {
          headers: {
            "Content-Type": "image/gif",
            "Cache-Control": "public, max-age=604800, s-maxage=31536000, stale-while-revalidate=86400",
          },
        });
      } catch {
        // Fallback: serve original if compression fails
      }
    }

    return new NextResponse(new Uint8Array(rawBuffer), {
      headers: {
        "Content-Type": upstream.headers.get("Content-Type") ?? "image/gif",
        "Cache-Control": "public, max-age=604800, s-maxage=31536000, stale-while-revalidate=86400",
      },
    });
  } catch {
    return new NextResponse("Internal error", { status: 500 });
  }
}
