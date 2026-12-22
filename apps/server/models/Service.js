import mongoose from "mongoose";

// "home" = household help, "care" = care at home. The website groups the
// service cards by these two categories.
export const SERVICE_CATEGORIES = ["home", "care"];

// Icon names the website knows how to draw.
export const SERVICE_ICONS = [
  "sparkles",
  "house",
  "baby",
  "heart-handshake",
  "stethoscope",
  "hand-heart",
  "chef-hat",
  "car-front",
  "spray-can",
  "shirt",
  "building",
];

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Service name is required"],
      trim: true,
      minlength: [2, "Service name must be at least 2 characters"],
      maxlength: [60, "Service name cannot exceed 60 characters"],
    },
    tagline: {
      type: String,
      trim: true,
      maxlength: [100, "Tagline cannot exceed 100 characters"],
      default: "",
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    responsibilities: {
      type: [
        {
          type: String,
          trim: true,
          maxlength: [120, "Each task cannot exceed 120 characters"],
        },
      ],
      validate: {
        validator: (items) => items.length <= 15,
        message: "Add at most 15 tasks",
      },
      default: [],
    },
    category: {
      type: String,
      enum: {
        values: SERVICE_CATEGORIES,
        message: "Choose a valid category",
      },
      default: "home",
    },
    icon: {
      type: String,
      enum: { values: SERVICE_ICONS, message: "Choose a valid icon" },
      default: "sparkles",
    },
    image: { type: mongoose.Schema.Types.ObjectId, ref: "Media" },
    imageAlt: {
      type: String,
      trim: true,
      maxlength: [160, "Photo description cannot exceed 160 characters"],
      default: "",
    },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
