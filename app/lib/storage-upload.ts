import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "./firebase";
import { compressImageFile } from "./image-compress";

const COMPRESSIBLE_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

export interface UploadedFileResult {
  url: string;
  path: string;
  filename: string;
  contentType: string;
  isImage: boolean;
}

export function formatStorageError(err: unknown): string {
  if (typeof err === "object" && err !== null) {
    const code = "code" in err ? String((err as { code?: unknown }).code ?? "") : "";
    const message =
      "message" in err ? String((err as { message?: unknown }).message ?? "") : "";

    if (code === "storage/unauthorized") {
      return "Permission denied (storage/unauthorized). Make sure Firebase Storage rules are published and you are signed in.";
    }
    if (code === "storage/bucket-not-found" || code === "storage/project-not-found") {
      return `Firebase Storage bucket not found (${code}). Verify NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET in your environment variables.`;
    }
    if (code === "storage/unauthenticated") {
      return "You are not signed in (storage/unauthenticated). Sign in again and retry.";
    }
    if (code === "storage/retry-limit-exceeded") {
      return "Upload timed out (storage/retry-limit-exceeded). Check your network connection and Firebase Storage bucket settings.";
    }
    if (code) {
      return `${code}${message ? `: ${message}` : ""}`;
    }
    if (message) return message;
  }
  return "Unknown upload error. Check browser console for details.";
}

export async function uploadAdminFile(
  file: File,
  folder: string,
  options?: { maxDimension?: number; quality?: number }
): Promise<UploadedFileResult> {
  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_") || "file";
  const maxDimension = options?.maxDimension ?? 1600;
  const quality = options?.quality ?? 0.85;

  let uploadBody: Blob | File = file;
  let contentType = file.type || "application/octet-stream";
  let storageFilename = `${Date.now()}_${cleanName}`;

  // Compress large raster photos when supported, falling back to raw file on any issue
  if (COMPRESSIBLE_IMAGE_TYPES.has(file.type) && file.size > 400 * 1024) {
    try {
      const compressed = await compressImageFile(file, maxDimension, quality);
      if (compressed.size < file.size) {
        uploadBody = compressed;
        contentType = "image/jpeg";
        const baseName = cleanName.replace(/\.[^.]+$/, "");
        storageFilename = `${Date.now()}_${baseName}.jpg`;
      }
    } catch {
      // Fall back to uploading the original file untouched
      uploadBody = file;
      contentType = file.type || "application/octet-stream";
    }
  }

  const storagePath = `${folder}/${storageFilename}`;
  const storageRef = ref(storage, storagePath);

  await uploadBytes(storageRef, uploadBody, { contentType });
  const url = await getDownloadURL(storageRef);

  return {
    url,
    path: storagePath,
    filename: cleanName,
    contentType,
    isImage: contentType.startsWith("image/"),
  };
}
