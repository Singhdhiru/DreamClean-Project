//* Enquiry Schema
// Quick "please call me back" requests sent from the website's contact form.
import mongoose from "mongoose";

export const ENQUIRY_STATUSES = ["new", "contacted", "closed"];

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [60, "Name cannot exceed 60 characters"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"],
    },
    service: {
      type: String,
      trim: true,
      maxlength: [80, "Service cannot exceed 80 characters"],
    },
    locality: {
      type: String,
      trim: true,
      maxlength: [80, "Area cannot exceed 80 characters"],
    },
    message: {
      type: String,
      trim: true,
      maxlength: [500, "Message cannot exceed 500 characters"],
    },
    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: "new",
    },
  },
  {
    timestamps: true,
  }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);

export default Enquiry;
