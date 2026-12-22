import express from "express";

import { rawImageBody } from "../controllers/mediaHelpers.js";
import {
  getDefaultSection,
  getSection,
  removeSectionImage,
  resetSection,
  saveSection,
  uploadSectionImage,
} from "../controllers/sectionController.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

// Public: the website reads the edited section, if any
router.get("/:slug", getSection);

// Admin only
router.get("/:slug/default", adminAuth, getDefaultSection);
router.put("/:slug", adminAuth, saveSection);
router.put("/:slug/image", adminAuth, rawImageBody, uploadSectionImage);
router.delete("/:slug/image", adminAuth, removeSectionImage);
router.delete("/:slug", adminAuth, resetSection);

export default router;
