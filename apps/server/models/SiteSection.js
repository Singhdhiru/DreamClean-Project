import mongoose from "mongoose";

// Parts of website pages (a heading, some text and a photo) that the admin
// can edit. Until one is saved here, the website shows its built-in content.
export const EDITABLE_SECTIONS = ["our-story"];

const siteSectionSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      enum: EDITABLE_SECTIONS,
    },
    heading: {
      type: String,
      required: [true, "Please enter a heading"],
      trim: true,
      maxlength: [80, "Heading cannot exceed 80 characters"],
    },
    body: {
      type: String,
      required: [true, "Please enter some text"],
      trim: true,
      maxlength: [3000, "Text cannot exceed 3000 characters"],
    },
    // Empty means the website keeps showing its original photo.
    image: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Media",
    },
    imageAlt: {
      type: String,
      trim: true,
      maxlength: [160, "Photo description cannot exceed 160 characters"],
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("SiteSection", siteSectionSchema);
