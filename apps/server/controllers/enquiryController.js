import mongoose from "mongoose";

import { getIO } from "../config/socket.js";
import Enquiry, { ENQUIRY_STATUSES } from "../models/Enquiry.js";

const logError = (context, error) => {
  if (process.env.NODE_ENV !== "test") {
    console.error(`Error in ${context}: ${error.message}`);
  }
};

// Accepts "98765 43210", "+91 98765-43210", "098765 43210" and returns the
// bare 10-digit number the model validates.
export const normalizePhone = (value) => {
  const digits = String(value ?? "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
};

const optionalText = (value) =>
  typeof value === "string" && value.trim() ? value.trim() : undefined;

// @desc    Create an enquiry from the website contact form
// @route   POST /api/enquiries
// @access  Public
export const createEnquiry = async (req, res) => {
  const { name, phone, service, locality, message, website } = req.body ?? {};

  // Honeypot: the "website" field is hidden from people, so only bots fill
  // it. Answer as if it worked, but store nothing.
  if (website) {
    return res.status(201).json({
      message: "Thank you! Our team will call you back shortly.",
    });
  }

  try {
    const enquiry = await Enquiry.create({
      name: typeof name === "string" ? name : undefined,
      phone: normalizePhone(phone),
      service: optionalText(service),
      locality: optionalText(locality),
      message: optionalText(message),
    });

    // The socket is open to any client, so send only the id: the admin
    // panel then fetches the details through the authenticated API.
    try {
      getIO().emit("new_enquiry", { _id: enquiry._id });
    } catch (socketError) {
      logError("enquiry socket notification", socketError);
    }

    return res.status(201).json({
      _id: enquiry._id,
      status: enquiry.status,
      message: "Thank you! Our team will call you back shortly.",
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: errors[0], errors });
    }

    logError("enquiry creation", error);
    return res.status(500).json({
      message: "Could not send your enquiry. Please call or WhatsApp us.",
    });
  }
};

// @desc    List enquiries, newest first
// @route   GET /api/enquiries
// @access  Admin
export const getEnquiries = async (_req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).limit(500);
    return res.json(enquiries);
  } catch (error) {
    logError("fetching enquiries", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// @desc    Update an enquiry's status
// @route   PUT /api/enquiries/:id
// @access  Admin
export const updateEnquiryStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body ?? {};

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid enquiry id" });
  }
  if (!ENQUIRY_STATUSES.includes(status)) {
    return res.status(400).json({
      message: `Status must be one of: ${ENQUIRY_STATUSES.join(", ")}`,
    });
  }

  try {
    const enquiry = await Enquiry.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );
    if (!enquiry) {
      return res.status(404).json({ message: "Enquiry not found" });
    }
    return res.json(enquiry);
  } catch (error) {
    logError("updating enquiry", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// @desc    Delete an enquiry
// @route   DELETE /api/enquiries/:id
// @access  Admin
export const deleteEnquiry = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid enquiry id" });
  }

  try {
    const enquiry = await Enquiry.findByIdAndDelete(id);
    if (!enquiry) {
      return res.status(404).json({ message: "Enquiry not found" });
    }
    return res.json({ message: "Enquiry deleted" });
  } catch (error) {
    logError("deleting enquiry", error);
    return res.status(500).json({ message: "Server error" });
  }
};
