const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const toBlob = (canvas, type, quality) =>
  new Promise((resolve) => canvas.toBlob(resolve, type, quality));

/**
 * Resizes a chosen photo (longest side at most `maxSize` px) and converts it
 * to WebP, so uploads are small and fast. Returns { blob, width, height }.
 * Throws an Error with a message that can be shown to the admin.
 */
export async function prepareImage(
  file,
  { maxSize = 1600, quality = 0.82 } = {}
) {
  if (!file?.type?.startsWith("image/")) {
    throw new Error(`"${file?.name ?? "This file"}" is not a photo.`);
  }

  let bitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error(
      `"${file.name}" could not be read. Please use a JPG, PNG or WebP photo.`
    );
  }

  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d").drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();

  // Older browsers without WebP encoding fall back to JPEG.
  let blob = await toBlob(canvas, "image/webp", quality);
  if (!blob || blob.type !== "image/webp") {
    blob = await toBlob(canvas, "image/jpeg", quality);
  }
  if (!blob) throw new Error(`"${file.name}" could not be prepared.`);
  if (blob.size > MAX_UPLOAD_BYTES) {
    throw new Error(`"${file.name}" is too large even after resizing.`);
  }

  return { blob, width, height };
}

/** Message for the admin from a failed API call. */
export function errorMessage(error, fallback) {
  return error?.response?.data?.message || fallback;
}
