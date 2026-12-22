import { readFile } from "node:fs/promises";

import { defaultServices } from "../data/defaultServices.js";
import Service from "../models/Service.js";
import {
  createMedia,
  deleteMedia,
  isValidId,
  readIdList,
  readImageUpload,
  sendValidationError,
  textValue,
} from "./mediaHelpers.js";

const SORT = { order: 1, createdAt: 1 };

const toPublic = (service) => ({
  _id: service._id,
  title: service.title,
  tagline: service.tagline,
  description: service.description,
  responsibilities: service.responsibilities,
  category: service.category,
  icon: service.icon,
  image: service.image ?? null,
  imageAlt: service.imageAlt,
});

/** Takes only the fields an admin may set, in the right types. */
function readServiceFields(body = {}) {
  const fields = {};
  for (const key of ["title", "tagline", "description", "category", "icon"]) {
    const value = textValue(body[key]);
    if (value !== undefined) fields[key] = value;
  }
  const imageAlt = textValue(body.imageAlt);
  if (imageAlt !== undefined) fields.imageAlt = imageAlt;

  // Tasks may come as a list or as text with one task per line.
  const tasks = Array.isArray(body.responsibilities)
    ? body.responsibilities
    : textValue(body.responsibilities)?.split("\n");
  if (tasks) {
    fields.responsibilities = tasks
      .filter((task) => typeof task === "string")
      .map((task) => task.trim())
      .filter(Boolean);
  }
  if (typeof body.published === "boolean") fields.published = body.published;
  return fields;
}

const nextOrder = async () => {
  const last = await Service.findOne().sort({ order: -1 }).lean();
  return (last?.order ?? -1) + 1;
};

// @desc    Services shown on the website
// @route   GET /api/services
// @access  Public
export const getPublishedServices = async (_req, res) => {
  try {
    const services = await Service.find({ published: true }).sort(SORT).lean();
    res.json(services.map(toPublic));
  } catch (error) {
    console.error(`Error fetching services: ${error.message}`);
    res.status(500).json({ message: "Could not load services" });
  }
};

// @desc    All services, including hidden ones
// @route   GET /api/services/manage
// @access  Admin
export const getAllServices = async (_req, res) => {
  try {
    res.json(await Service.find().sort(SORT).lean());
  } catch (error) {
    console.error(`Error fetching services: ${error.message}`);
    res.status(500).json({ message: "Could not load services" });
  }
};

// @desc    Add a service (the photo is uploaded separately)
// @route   POST /api/services
// @access  Admin
export const createService = async (req, res) => {
  try {
    const service = await Service.create({
      ...readServiceFields(req.body),
      order: await nextOrder(),
    });
    return res.status(201).json(service);
  } catch (err) {
    if (err.name === "ValidationError") return sendValidationError(res, err);
    console.error(`Error creating service: ${err.message}`);
    return res.status(500).json({ message: "Could not save the service" });
  }
};

// @desc    Edit a service
// @route   PUT /api/services/:id
// @access  Admin
export const updateService = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: "Invalid service ID" });
  }

  try {
    const service = await Service.findByIdAndUpdate(
      id,
      readServiceFields(req.body),
      { new: true, runValidators: true }
    );
    if (!service) return res.status(404).json({ message: "Service not found" });
    return res.json(service);
  } catch (err) {
    if (err.name === "ValidationError") return sendValidationError(res, err);
    console.error(`Error updating service: ${err.message}`);
    return res.status(500).json({ message: "Could not save the service" });
  }
};

// @desc    Set or replace a service's photo (raw image body)
// @route   PUT /api/services/:id/image
// @access  Admin
export const uploadServiceImage = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: "Invalid service ID" });
  }
  const { image, error } = readImageUpload(req);
  if (error) return res.status(400).json({ message: error });

  let media;
  try {
    const service = await Service.findById(id);
    if (!service) return res.status(404).json({ message: "Service not found" });

    media = await createMedia(image);
    const previous = service.image;
    service.image = media._id;
    await service.save();
    await deleteMedia(previous);
    return res.json(service);
  } catch (err) {
    await deleteMedia(media?._id);
    console.error(`Error uploading service photo: ${err.message}`);
    return res.status(500).json({ message: "Could not upload the photo" });
  }
};

// @desc    Remove a service's photo
// @route   DELETE /api/services/:id/image
// @access  Admin
export const removeServiceImage = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: "Invalid service ID" });
  }

  try {
    const service = await Service.findById(id);
    if (!service) return res.status(404).json({ message: "Service not found" });
    const previous = service.image;
    service.image = undefined;
    await service.save();
    await deleteMedia(previous);
    return res.json(service);
  } catch (err) {
    console.error(`Error removing service photo: ${err.message}`);
    return res.status(500).json({ message: "Could not remove the photo" });
  }
};

// @desc    Save the order of services (ids in the new order)
// @route   PUT /api/services/reorder
// @access  Admin
export const reorderServices = async (req, res) => {
  const ids = readIdList(req.body?.ids);
  if (!ids) return res.status(400).json({ message: "Invalid service list" });

  try {
    await Service.bulkWrite(
      ids.map((id, index) => ({
        updateOne: { filter: { _id: id }, update: { order: index } },
      }))
    );
    return res.json({ message: "Order saved" });
  } catch (err) {
    console.error(`Error reordering services: ${err.message}`);
    return res.status(500).json({ message: "Could not save the order" });
  }
};

// @desc    Delete a service and its photo
// @route   DELETE /api/services/:id
// @access  Admin
export const deleteService = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: "Invalid service ID" });
  }

  try {
    const service = await Service.findByIdAndDelete(id);
    if (!service) return res.status(404).json({ message: "Service not found" });
    await deleteMedia(service.image);
    return res.json({ message: "Service deleted" });
  } catch (err) {
    console.error(`Error deleting service: ${err.message}`);
    return res.status(500).json({ message: "Could not delete the service" });
  }
};

// @desc    Copy the website's built-in services (with photos) into the
//          database so they can be edited. Only works while there are none.
// @route   POST /api/services/import-defaults
// @access  Admin
export const importDefaultServices = async (_req, res) => {
  try {
    if ((await Service.countDocuments()) > 0) {
      return res.status(409).json({
        message: "Services already exist, so the built-in ones were not added.",
      });
    }

    const created = [];
    for (const [index, item] of defaultServices.entries()) {
      const { imageFile, ...fields } = item;
      const data = await readFile(
        new URL(`../data/default-images/${imageFile}`, import.meta.url)
      );
      const media = await createMedia({
        data,
        contentType: "image/webp",
        size: data.length,
        width: 800,
        height: 600,
      });
      created.push(
        await Service.create({ ...fields, image: media._id, order: index })
      );
    }
    return res.status(201).json(created);
  } catch (err) {
    console.error(`Error importing services: ${err.message}`);
    return res
      .status(500)
      .json({ message: "Could not import the built-in services" });
  }
};
