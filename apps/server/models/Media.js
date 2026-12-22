import mongoose from "mongoose";

// Images uploaded from the admin panel are stored in MongoDB itself, so no
// separate file storage service is needed. The admin panel resizes photos
// before upload, so each one is usually 100-300 KB.
export const MEDIA_TYPES = ["image/webp", "image/jpeg", "image/png"];
export const MAX_MEDIA_BYTES = 5 * 1024 * 1024;

const mediaSchema = new mongoose.Schema(
  {
    data: {
      type: Buffer,
      required: true,
      // Never load the image bytes unless they are explicitly asked for.
      select: false,
    },
    contentType: {
      type: String,
      required: true,
      enum: MEDIA_TYPES,
    },
    size: { type: Number, required: true },
    width: { type: Number, min: 1, max: 10000 },
    height: { type: Number, min: 1, max: 10000 },
  },
  { timestamps: true }
);

export default mongoose.model("Media", mediaSchema);
