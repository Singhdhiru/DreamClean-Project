import { defaultSections } from "../data/defaultSections.js";
import SiteSection, { EDITABLE_SECTIONS } from "../models/SiteSection.js";
import {
  createMedia,
  deleteMedia,
  readImageUpload,
  sendValidationError,
  textValue,
} from "./mediaHelpers.js";

const isEditable = (slug) => EDITABLE_SECTIONS.includes(slug);

const notFound = (res) =>
  res.status(404).json({ message: "Section not found" });

const toPublic = (section) => ({
  slug: section.slug,
  heading: section.heading,
  body: section.body,
  image: section.image ?? null,
  imageAlt: section.imageAlt ?? "",
});

// @desc    The admin's edited version of a section. 404 means the website
//          should show its built-in text and photo.
// @route   GET /api/sections/:slug
// @access  Public
export const getSection = async (req, res) => {
  const { slug } = req.params;
  if (!isEditable(slug)) return notFound(res);

  try {
    const section = await SiteSection.findOne({ slug }).lean();
    if (!section) {
      return res
        .status(404)
        .json({ message: "This section has not been edited" });
    }
    return res.json(toPublic(section));
  } catch (error) {
    console.error(`Error fetching section: ${error.message}`);
    return res.status(500).json({ message: "Could not load the section" });
  }
};

// @desc    The section's built-in text, as a starting point for editing
// @route   GET /api/sections/:slug/default
// @access  Admin
export const getDefaultSection = (req, res) => {
  const { slug } = req.params;
  if (!isEditable(slug)) return notFound(res);
  return res.json({ slug, image: null, ...defaultSections[slug] });
};

// @desc    Save the heading, text and photo description
// @route   PUT /api/sections/:slug
// @access  Admin
export const saveSection = async (req, res) => {
  const { slug } = req.params;
  if (!isEditable(slug)) return notFound(res);

  try {
    const section =
      (await SiteSection.findOne({ slug })) ?? new SiteSection({ slug });
    section.heading = textValue(req.body?.heading) ?? "";
    section.body = textValue(req.body?.body) ?? "";
    section.imageAlt = textValue(req.body?.imageAlt) ?? "";
    await section.save();
    return res.json(toPublic(section));
  } catch (err) {
    if (err.name === "ValidationError") return sendValidationError(res, err);
    console.error(`Error saving section: ${err.message}`);
    return res.status(500).json({ message: "Could not save the section" });
  }
};

// @desc    Replace the section's photo
// @route   PUT /api/sections/:slug/image
// @access  Admin
export const uploadSectionImage = async (req, res) => {
  const { slug } = req.params;
  if (!isEditable(slug)) return notFound(res);
  const { image, error } = readImageUpload(req);
  if (error) return res.status(400).json({ message: error });

  let media;
  try {
    // A photo can be changed before the text is: start from the original text.
    const section =
      (await SiteSection.findOne({ slug })) ??
      new SiteSection({ slug, ...defaultSections[slug] });
    media = await createMedia(image);
    const previous = section.image;
    section.image = media._id;
    await section.save();
    await deleteMedia(previous);
    return res.json(toPublic(section));
  } catch (err) {
    await deleteMedia(media?._id);
    console.error(`Error uploading section photo: ${err.message}`);
    return res.status(500).json({ message: "Could not upload the photo" });
  }
};

// @desc    Go back to the website's original photo
// @route   DELETE /api/sections/:slug/image
// @access  Admin
export const removeSectionImage = async (req, res) => {
  const { slug } = req.params;
  if (!isEditable(slug)) return notFound(res);

  try {
    const section = await SiteSection.findOne({ slug });
    if (!section) {
      return res
        .status(404)
        .json({ message: "This section has not been edited" });
    }
    const previous = section.image;
    section.image = undefined;
    await section.save();
    await deleteMedia(previous);
    return res.json(toPublic(section));
  } catch (err) {
    console.error(`Error removing section photo: ${err.message}`);
    return res.status(500).json({ message: "Could not remove the photo" });
  }
};

// @desc    Go back to the website's built-in text and photo
// @route   DELETE /api/sections/:slug
// @access  Admin
export const resetSection = async (req, res) => {
  const { slug } = req.params;
  if (!isEditable(slug)) return notFound(res);

  try {
    const section = await SiteSection.findOneAndDelete({ slug });
    await deleteMedia(section?.image);
    return res.json({
      message: "The website now shows the original text and photo",
    });
  } catch (error) {
    console.error(`Error resetting section: ${error.message}`);
    return res.status(500).json({ message: "Could not reset the section" });
  }
};
