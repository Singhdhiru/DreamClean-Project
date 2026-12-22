import Media from "../models/Media.js";
import { isValidId } from "./mediaHelpers.js";

// @desc    Serve a stored image (service photos, gallery photos)
// @route   GET /api/media/:id
// @access  Public
export const getMedia = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(404).json({ message: "Image not found" });
    }

    const media = await Media.findById(id).select("+data");
    if (!media) {
      return res.status(404).json({ message: "Image not found" });
    }

    // An image never changes once uploaded (a replacement gets a new id),
    // so browsers may cache it for a year.
    res.set({
      "Content-Type": media.contentType,
      "Content-Length": String(media.data.length),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Cross-Origin-Resource-Policy": "cross-origin",
    });
    return res.send(media.data);
  } catch (error) {
    console.error(`Error serving media: ${error.message}`);
    return res.status(500).json({ message: "Could not load image" });
  }
};
