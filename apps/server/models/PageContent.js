import mongoose from "mongoose";

// Website pages whose text the admin can edit. Until a page is saved here,
// the website shows its built-in text.
export const EDITABLE_PAGES = ["privacy-policy", "terms-and-conditions"];

const sectionSchema = new mongoose.Schema(
  {
    heading: {
      type: String,
      required: [true, "Every section needs a heading"],
      trim: true,
      maxlength: [120, "Section heading cannot exceed 120 characters"],
    },
    body: {
      type: String,
      required: [true, "Every section needs some text"],
      trim: true,
      maxlength: [5000, "Section text cannot exceed 5000 characters"],
    },
  },
  { _id: false }
);

const pageContentSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      enum: EDITABLE_PAGES,
    },
    title: {
      type: String,
      required: [true, "Page title is required"],
      trim: true,
      maxlength: [80, "Page title cannot exceed 80 characters"],
    },
    summary: {
      type: String,
      trim: true,
      maxlength: [300, "Summary cannot exceed 300 characters"],
      default: "",
    },
    sections: {
      type: [sectionSchema],
      validate: {
        validator: (items) => items.length >= 1 && items.length <= 40,
        message: "A page needs between 1 and 40 sections",
      },
    },
  },
  { timestamps: true }
);

export default mongoose.model("PageContent", pageContentSchema);
