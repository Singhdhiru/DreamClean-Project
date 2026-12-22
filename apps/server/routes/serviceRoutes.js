import express from "express";

import { rawImageBody } from "../controllers/mediaHelpers.js";
import {
  createService,
  deleteService,
  getAllServices,
  getPublishedServices,
  importDefaultServices,
  removeServiceImage,
  reorderServices,
  updateService,
  uploadServiceImage,
} from "../controllers/serviceController.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

// Public: services shown on the website
router.get("/", getPublishedServices);

// Admin only
router.get("/manage", adminAuth, getAllServices);
router.post("/import-defaults", adminAuth, importDefaultServices);
router.post("/", adminAuth, createService);
router.put("/reorder", adminAuth, reorderServices);
router.put("/:id", adminAuth, updateService);
router.put("/:id/image", adminAuth, rawImageBody, uploadServiceImage);
router.delete("/:id/image", adminAuth, removeServiceImage);
router.delete("/:id", adminAuth, deleteService);

export default router;
