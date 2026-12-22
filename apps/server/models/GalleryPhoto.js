import mongoose from "mongoose";

const galleryPhotoSchema = new mongoose.Schema(
  {
    image: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Media",
      required: true,
    },
    width: { type: Number, min: 1, max: 10000 },
    height: { type: Number, min: 1, max: 10000 },
    caption: {
      type: String,
      trim: true,
      maxlength: [120, "Caption cannot exceed 120 characters"],
      default: "",
    },
    alt: {
      type: String,
      trim: true,
      maxlength: [160, "Description cannot exceed 160 characters"],
      default: "",
    },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("GalleryPhoto", galleryPhotoSchema);
