import express from "express";

import {
  deletePhoto,
  getAllPhotos,
  getPublishedPhotos,
  reorderPhotos,
  updatePhoto,
  uploadPhoto,
} from "../controllers/galleryController.js";
import { rawImageBody } from "../controllers/mediaHelpers.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

// Public: photos shown on the website
router.get("/", getPublishedPhotos);

// Admin only
router.get("/manage", adminAuth, getAllPhotos);
router.post("/", adminAuth, rawImageBody, uploadPhoto);
router.put("/reorder", adminAuth, reorderPhotos);
router.put("/:id", adminAuth, updatePhoto);
router.delete("/:id", adminAuth, deletePhoto);

export default router;
