import express from "express";
import mongoose from "mongoose";

import Media, { MAX_MEDIA_BYTES } from "../models/Media.js";

export const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const rawParser = express.raw({ type: () => true, limit: MAX_MEDIA_BYTES });

/**
 * Reads an image sent as the raw request body (not multipart), and answers
 * with JSON instead of Express's HTML error page when it is too large.
 */
export const rawImageBody = (req, res, next) =>
  rawParser(req, res, (err) => {
    if (!err) return next();
    const tooLarge = err.type === "entity.too.large";
    return res.status(tooLarge ? 413 : 400).json({
      message: tooLarge
        ? "This photo is too large. Please use a photo under 5 MB."
        : "Could not read the uploaded photo.",
    });
  });

/** Works out the image type from the file's first bytes, not its name. */
export function sniffImageType(buffer) {
  if (buffer.length < 12) return null;
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    buffer[0] === 0x89 &&
    buffer.toString("ascii", 1, 4) === "PNG" &&
    buffer[4] === 0x0d
  ) {
    return "image/png";
  }
  if (
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}

const toDimension = (value) => {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 && number <= 10000
    ? number
    : undefined;
};

/**
 * Validates the uploaded image. Returns { error } with a message for the
 * admin, or { image } ready to store.
 */
export function readImageUpload(req) {
  const data = req.body;
  if (!Buffer.isBuffer(data) || data.length === 0) {
    return { error: "Please choose a photo to upload." };
  }
  const contentType = sniffImageType(data);
  if (!contentType) {
    return { error: "Only JPG, PNG or WebP photos can be uploaded." };
  }
  return {
    image: {
      data,
      contentType,
      size: data.length,
      width: toDimension(req.query.width),
      height: toDimension(req.query.height),
    },
  };
}

export const createMedia = (image) => Media.create(image);

/** Removes a stored image; a failure here must not break the main action. */
export async function deleteMedia(mediaId) {
  if (!mediaId) return;
  try {
    await Media.findByIdAndDelete(mediaId);
  } catch (error) {
    console.error(`Could not delete media ${mediaId}: ${error.message}`);
  }
}

/** Short text value from the query string or body, or undefined if absent. */
export const textValue = (value) =>
  typeof value === "string" ? value : undefined;

/** Validates a list of ids for reordering. */
export function readIdList(ids) {
  if (
    !Array.isArray(ids) ||
    ids.length === 0 ||
    ids.length > 500 ||
    !ids.every((id) => typeof id === "string" && isValidId(id))
  ) {
    return null;
  }
  return ids;
}

/** Sends Mongoose validation errors as a 400 with the first message. */
export function sendValidationError(res, error) {
  const errors = Object.values(error.errors).map((e) => e.message);
  return res.status(400).json({ message: errors[0], errors });
}
