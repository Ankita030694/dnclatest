import sharp, { type Sharp } from "sharp";

/*
 * Serves project images uploaded to Firebase Storage as small WebP files.
 *
 * The uploads are design-tool SVG exports: a full-size PNG screenshot embedded
 * in an SVG on a white canvas (1–6 MB each). Next.js does not optimise SVGs, so
 * they used to download at full size. This pulls out the embedded screenshot,
 * optionally trims the canvas around it (`trim=1`), resizes and re-encodes it.
 *
 * GET /api/project-image?src=<firebase storage url>&w=<width>&q=<quality>&trim=1
 */

const STORAGE_HOST = "firebasestorage.googleapis.com";
const WIDTHS = [128, 256, 384, 640, 828, 1080, 1200, 1920, 2048];
const MAX_BYTES = 25 * 1024 * 1024;

function allowedSource(raw: string | null): URL | null {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || url.hostname !== STORAGE_HOST) return null;
    const bucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
    if (bucket && !url.pathname.startsWith(`/v0/b/${bucket}/`)) return null;
    return url;
  } catch {
    return null;
  }
}

/** The raster inside a design-tool SVG export, or the bytes as they are. */
function embeddedRaster(bytes: Buffer, contentType: string): Buffer {
  const looksSvg =
    contentType.includes("svg") ||
    bytes.subarray(0, 200).toString("utf8").includes("<svg");
  if (!looksSvg) return bytes;
  const match = /data:image\/(?:png|jpe?g|webp);base64,([^"')\s]+)/.exec(
    bytes.toString("utf8"),
  );
  return match ? Buffer.from(match[1], "base64") : bytes;
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const source = allowedSource(params.get("src"));
  if (!source) return new Response("Invalid image source", { status: 400 });

  const asked = Number(params.get("w")) || 1080;
  const width = WIDTHS.find((w) => w >= asked) ?? WIDTHS[WIDTHS.length - 1];
  const quality = Math.min(90, Math.max(40, Number(params.get("q")) || 75));
  const trim = params.get("trim") === "1";

  let upstream: Response;
  try {
    upstream = await fetch(source);
  } catch {
    return new Response("Image fetch failed", { status: 502 });
  }
  if (!upstream.ok) return new Response("Image not found", { status: 404 });
  const size = Number(upstream.headers.get("content-length") ?? 0);
  if (size > MAX_BYTES) return new Response("Image too large", { status: 413 });

  const bytes = Buffer.from(await upstream.arrayBuffer());
  const raster = embeddedRaster(bytes, upstream.headers.get("content-type") ?? "");

  const encode = (input: Sharp) =>
    input
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toBuffer();

  let output: Buffer;
  try {
    // Trim the white canvas around the screenshot; a soft threshold also eats
    // the faint drop shadow. Falls back to the untrimmed image if trim fails.
    output = trim
      ? await encode(sharp(raster).trim({ threshold: 40 })).catch(() =>
          encode(sharp(raster)),
        )
      : await encode(sharp(raster));
  } catch {
    return new Response("Unsupported image", { status: 415 });
  }

  return new Response(new Uint8Array(output), {
    headers: {
      "Content-Type": "image/webp",
      // Storage URLs carry a per-upload token, so a replaced image gets a new URL.
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    },
  });
}
