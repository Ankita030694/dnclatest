"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";

const STORAGE_HOST = "firebasestorage.googleapis.com";

function isStorageImage(src: ImageProps["src"]): src is string {
  if (typeof src !== "string") return false;
  try {
    return new URL(src).hostname === STORAGE_HOST;
  } catch {
    return false;
  }
}

const loaderFor =
  (trim: boolean) =>
  ({ src, width, quality }: ImageLoaderProps) =>
    `/api/project-image?src=${encodeURIComponent(src)}&w=${width}&q=${quality ?? 75}${trim ? "&trim=1" : ""}`;

const trimmedLoader = loaderFor(true);
const plainLoader = loaderFor(false);

/**
 * next/image for project images. Uploads in Firebase Storage go through
 * /api/project-image, which turns the heavy SVG exports into small WebP files
 * and, with `trim`, crops the white canvas so the screenshot fills the frame.
 * Any other image falls back to the normal next/image pipeline.
 */
export default function ProjectImage({
  trim = false,
  alt,
  ...props
}: ImageProps & { trim?: boolean }) {
  if (!isStorageImage(props.src)) return <Image alt={alt} {...props} />;
  return (
    <Image alt={alt} {...props} loader={trim ? trimmedLoader : plainLoader} />
  );
}
