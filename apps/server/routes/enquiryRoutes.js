import express from "express";

import {
  createEnquiry,
  deleteEnquiry,
  getEnquiries,
  updateEnquiryStatus,
} from "../controllers/enquiryController.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

// Public: the website's contact form
router.post("/", createEnquiry);

// Admin only: enquiries contain customers' names and phone numbers
router.get("/", adminAuth, getEnquiries);
router.put("/:id", adminAuth, updateEnquiryStatus);
router.delete("/:id", adminAuth, deleteEnquiry);

export default router;
