import GalleryPhoto from "../models/GalleryPhoto.js";
import {
  createMedia,
  deleteMedia,
  isValidId,
  readIdList,
  readImageUpload,
  sendValidationError,
  textValue,
} from "./mediaHelpers.js";

const SORT = { order: 1, createdAt: -1 };

const toPublic = (photo) => ({
  _id: photo._id,
  image: photo.image,
  width: photo.width,
  height: photo.height,
  caption: photo.caption,
  alt: photo.alt,
});

// @desc    Photos shown in the website gallery
// @route   GET /api/gallery
// @access  Public
export const getPublishedPhotos = async (_req, res) => {
  try {
    const photos = await GalleryPhoto.find({ published: true })
      .sort(SORT)
      .lean();
    res.json(photos.map(toPublic));
  } catch (error) {
    console.error(`Error fetching gallery: ${error.message}`);
    res.status(500).json({ message: "Could not load photos" });
  }
};

// @desc    All gallery photos, including hidden ones
// @route   GET /api/gallery/manage
// @access  Admin
export const getAllPhotos = async (_req, res) => {
  try {
    res.json(await GalleryPhoto.find().sort(SORT).lean());
  } catch (error) {
    console.error(`Error fetching gallery: ${error.message}`);
    res.status(500).json({ message: "Could not load photos" });
  }
};

// @desc    Upload a photo (raw image body; caption, alt, width, height in query)
// @route   POST /api/gallery
// @access  Admin
export const uploadPhoto = async (req, res) => {
  const { image, error } = readImageUpload(req);
  if (error) return res.status(400).json({ message: error });

  let media;
  try {
    const last = await GalleryPhoto.findOne().sort({ order: -1 }).lean();
    media = await createMedia(image);
    const photo = await GalleryPhoto.create({
      image: media._id,
      width: image.width,
      height: image.height,
      caption: textValue(req.query.caption) ?? "",
      alt: textValue(req.query.alt) ?? "",
      order: (last?.order ?? -1) + 1,
    });
    return res.status(201).json(photo);
  } catch (err) {
    await deleteMedia(media?._id);
    if (err.name === "ValidationError") return sendValidationError(res, err);
    console.error(`Error uploading photo: ${err.message}`);
    return res.status(500).json({ message: "Could not upload the photo" });
  }
};

// @desc    Edit a photo's caption, description or visibility
// @route   PUT /api/gallery/:id
// @access  Admin
export const updatePhoto = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: "Invalid photo ID" });
  }

  const update = {};
  const caption = textValue(req.body?.caption);
  const alt = textValue(req.body?.alt);
  if (caption !== undefined) update.caption = caption;
  if (alt !== undefined) update.alt = alt;
  if (typeof req.body?.published === "boolean") {
    update.published = req.body.published;
  }

  try {
    const photo = await GalleryPhoto.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    });
    if (!photo) return res.status(404).json({ message: "Photo not found" });
    return res.json(photo);
  } catch (err) {
    if (err.name === "ValidationError") return sendValidationError(res, err);
    console.error(`Error updating photo: ${err.message}`);
    return res.status(500).json({ message: "Could not update the photo" });
  }
};

// @desc    Save the gallery order (ids in the new order)
// @route   PUT /api/gallery/reorder
// @access  Admin
export const reorderPhotos = async (req, res) => {
  const ids = readIdList(req.body?.ids);
  if (!ids) return res.status(400).json({ message: "Invalid photo list" });

  try {
    await GalleryPhoto.bulkWrite(
      ids.map((id, index) => ({
        updateOne: { filter: { _id: id }, update: { order: index } },
      }))
    );
    return res.json({ message: "Order saved" });
  } catch (err) {
    console.error(`Error reordering photos: ${err.message}`);
    return res.status(500).json({ message: "Could not save the order" });
  }
};

// @desc    Delete a photo and its image
// @route   DELETE /api/gallery/:id
// @access  Admin
export const deletePhoto = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: "Invalid photo ID" });
  }

  try {
    const photo = await GalleryPhoto.findByIdAndDelete(id);
    if (!photo) return res.status(404).json({ message: "Photo not found" });
    await deleteMedia(photo.image);
    return res.json({ message: "Photo deleted" });
  } catch (err) {
    console.error(`Error deleting photo: ${err.message}`);
    return res.status(500).json({ message: "Could not delete the photo" });
  }
};
