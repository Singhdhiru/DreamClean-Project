import { defaultPages } from "../data/defaultPages.js";
import PageContent, { EDITABLE_PAGES } from "../models/PageContent.js";
import { sendValidationError, textValue } from "./mediaHelpers.js";

const isEditable = (slug) => EDITABLE_PAGES.includes(slug);

const toPublic = (page) => ({
  slug: page.slug,
  title: page.title,
  summary: page.summary,
  sections: page.sections.map(({ heading, body }) => ({ heading, body })),
});

// @desc    The admin's edited version of a page. 404 means the website
//          should show its built-in text.
// @route   GET /api/pages/:slug
// @access  Public
export const getPage = async (req, res) => {
  const { slug } = req.params;
  if (!isEditable(slug)) {
    return res.status(404).json({ message: "Page not found" });
  }

  try {
    const page = await PageContent.findOne({ slug }).lean();
    if (!page) {
      return res.status(404).json({ message: "This page has not been edited" });
    }
    return res.json(toPublic(page));
  } catch (error) {
    console.error(`Error fetching page: ${error.message}`);
    return res.status(500).json({ message: "Could not load the page" });
  }
};

// @desc    The page's built-in text, as a starting point for editing
// @route   GET /api/pages/:slug/default
// @access  Admin
export const getDefaultPage = (req, res) => {
  const { slug } = req.params;
  if (!isEditable(slug)) {
    return res.status(404).json({ message: "Page not found" });
  }
  return res.json({ slug, ...defaultPages[slug] });
};

// @desc    Save the edited text of a page
// @route   PUT /api/pages/:slug
// @access  Admin
export const savePage = async (req, res) => {
  const { slug } = req.params;
  if (!isEditable(slug)) {
    return res.status(404).json({ message: "Page not found" });
  }

  const sections = req.body?.sections;
  if (
    !Array.isArray(sections) ||
    !sections.every(
      (section) =>
        section &&
        typeof section.heading === "string" &&
        typeof section.body === "string"
    )
  ) {
    return res
      .status(400)
      .json({ message: "Every section needs a heading and some text" });
  }

  try {
    const page = (await PageContent.findOne({ slug })) ?? new PageContent({ slug });
    page.title = textValue(req.body.title) ?? "";
    page.summary = textValue(req.body.summary) ?? "";
    page.sections = sections.map(({ heading, body }) => ({ heading, body }));
    await page.save();
    return res.json(toPublic(page));
  } catch (err) {
    if (err.name === "ValidationError") return sendValidationError(res, err);
    console.error(`Error saving page: ${err.message}`);
    return res.status(500).json({ message: "Could not save the page" });
  }
};

// @desc    Go back to the website's built-in text
// @route   DELETE /api/pages/:slug
// @access  Admin
export const resetPage = async (req, res) => {
  const { slug } = req.params;
  if (!isEditable(slug)) {
    return res.status(404).json({ message: "Page not found" });
  }

  try {
    await PageContent.deleteOne({ slug });
    return res.json({ message: "The website now shows the built-in text" });
  } catch (error) {
    console.error(`Error resetting page: ${error.message}`);
    return res.status(500).json({ message: "Could not reset the page" });
  }
};
