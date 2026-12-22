import { useCallback, useEffect, useId, useRef, useState } from "react";

import { CheckCircle2, ImagePlus, Loader2, RotateCcw } from "lucide-react";

import originalPhoto from "../../../assets/images/our-story.webp";
import { mediaUrl, sectionsAPI } from "../../../shared/api/endpoints";
import { LoadingSpinner } from "../../../shared/components";
import { errorMessage, prepareImage } from "../../../shared/utils/image";
import AdminPageShell from "./AdminPageShell";
import {
  inputClass,
  labelClass,
  primaryButton,
  secondaryButton,
} from "./adminStyles";

const SLUG = "our-story";
const MAX_TEXT = 3000;
const NO_PHOTO_CHANGE = { image: null, preview: null, useOriginal: false };

const toDraft = (section) => ({
  heading: section.heading ?? "",
  body: section.body ?? "",
  imageAlt: section.imageAlt ?? "",
});

const hintClass = "mt-1 text-xs text-gray-500 dark:text-gray-400";
const code = "rounded bg-gray-100 px-1 dark:bg-gray-700";

export default function StoryEditor() {
  const [draft, setDraft] = useState(null);
  // The uploaded photo the website shows, or null for the original photo.
  const [savedImage, setSavedImage] = useState(null);
  // A photo change that is not saved yet.
  const [photo, setPhoto] = useState(NO_PHOTO_CHANGE);
  const [isEdited, setIsEdited] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [preparing, setPreparing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null); // { ok, text }
  const ids = { heading: useId(), body: useId(), alt: useId() };
  const fileInput = useRef(null);
  const statusRef = useRef(null);
  const siteUrl = import.meta.env.VITE_CLIENT_URL;

  // The edited story if there is one, otherwise the original.
  const loadSection = useCallback(
    (isCurrent = () => true) =>
      sectionsAPI
        .get(SLUG)
        .then(async (response) => {
          const edited = response.status === 200;
          const source = edited
            ? response.data
            : (await sectionsAPI.getDefault(SLUG)).data;
          if (!isCurrent()) return;
          setDraft(toDraft(source));
          setSavedImage(source.image ?? null);
          setPhoto(NO_PHOTO_CHANGE);
          setIsEdited(edited);
          setDirty(false);
          setLoadError(null);
        })
        .catch((error) => {
          if (isCurrent()) {
            setLoadError(errorMessage(error, "Could not load Our Story"));
          }
        })
        .finally(() => {
          if (isCurrent()) setLoading(false);
        }),
    []
  );

  useEffect(() => {
    let current = true;
    loadSection(() => current);
    return () => {
      current = false;
    };
  }, [loadSection]);

  // Warn before closing the tab with unsaved changes.
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (event) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  // Free the preview of a chosen photo when it is replaced or the page closes.
  useEffect(
    () => () => {
      if (photo.preview) URL.revokeObjectURL(photo.preview);
    },
    [photo.preview]
  );

  const showStatus = (next) => {
    setStatus(next);
    // Bring the message into view: the save bar is at the bottom.
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const markChanged = () => {
    setDirty(true);
    setStatus(null);
  };

  const set = (field) => (event) => {
    const { value } = event.target;
    setDraft((current) => ({ ...current, [field]: value }));
    markChanged();
  };

  const choosePhoto = async (file) => {
    if (!file) return;
    setPreparing(true);
    try {
      const image = await prepareImage(file);
      setPhoto({
        image,
        preview: URL.createObjectURL(image.blob),
        useOriginal: false,
      });
      markChanged();
    } catch (error) {
      showStatus({ ok: false, text: error.message });
    } finally {
      setPreparing(false);
    }
  };

  const switchToOriginalPhoto = () => {
    setPhoto({ image: null, preview: null, useOriginal: true });
    markChanged();
  };

  const customPhoto =
    photo.preview ??
    (!photo.useOriginal && savedImage ? mediaUrl(savedImage) : null);
  const showingOriginal = !customPhoto;

  const save = async () => {
    if (!draft.heading.trim()) {
      showStatus({ ok: false, text: "Please enter a heading." });
      return;
    }
    if (!draft.body.trim()) {
      showStatus({ ok: false, text: "Please write the story text." });
      return;
    }

    setSaving(true);
    let textSaved = false;
    try {
      let saved = (await sectionsAPI.save(SLUG, draft)).data;
      textSaved = true;
      if (photo.image) {
        saved = (await sectionsAPI.uploadImage(SLUG, photo.image)).data;
      } else if (photo.useOriginal && saved.image) {
        saved = (await sectionsAPI.removeImage(SLUG)).data;
      }
      setDraft(toDraft(saved));
      setSavedImage(saved.image ?? null);
      setPhoto(NO_PHOTO_CHANGE);
      setIsEdited(true);
      setDirty(false);
      showStatus({
        ok: true,
        text: "Saved. The website now shows this story.",
      });
    } catch (error) {
      if (textSaved) setIsEdited(true);
      showStatus({
        ok: false,
        text: textSaved
          ? `The text was saved, but the photo was not: ${errorMessage(error, "please try again.")}`
          : errorMessage(error, "Could not save. Please try again."),
      });
    } finally {
      setSaving(false);
    }
  };

  const restoreOriginal = async () => {
    if (
      !window.confirm(
        "Remove your changes and show the original story and photo on the website?"
      )
    ) {
      return;
    }
    setSaving(true);
    try {
      await sectionsAPI.reset(SLUG);
      await loadSection();
      showStatus({
        ok: true,
        text: "The website now shows the original story and photo.",
      });
    } catch (error) {
      showStatus({
        ok: false,
        text: errorMessage(error, "Could not restore the original story."),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminPageShell
      title="Our Story"
      description="The “Our Story” part of the website's About Us page."
    >
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : loadError ? (
        <div className="rounded-xl bg-white p-6 text-center dark:bg-gray-800">
          <p className="text-red-600 dark:text-red-400">{loadError}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              loadSection();
            }}
            className={`${secondaryButton} mt-4`}
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-4xl">
          <div
            className={`mb-6 flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center ${
              isEdited
                ? "border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/40"
                : "border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950/40"
            }`}
          >
            <p
              className={`flex-1 text-sm ${isEdited ? "text-green-900 dark:text-green-100" : "text-blue-950 dark:text-blue-100"}`}
            >
              {isEdited
                ? "Your story is live on the website."
                : "The website shows the original story. Edit it below and save to publish your version."}
              {siteUrl && (
                <>
                  {" "}
                  <a
                    href={`${siteUrl.replace(/\/$/, "")}/about`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline underline-offset-2"
                  >
                    View on website
                  </a>
                </>
              )}
            </p>
            {isEdited && (
              <button
                type="button"
                onClick={restoreOriginal}
                disabled={saving}
                className={secondaryButton}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Restore original
              </button>
            )}
          </div>

          <div className="grid gap-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 dark:border-gray-700 dark:bg-gray-800">
            <div>
              <label htmlFor={ids.heading} className={labelClass}>
                Heading
              </label>
              <input
                id={ids.heading}
                value={draft.heading}
                onChange={set("heading")}
                maxLength={80}
                className={`${inputClass} text-base font-semibold`}
              />
            </div>

            <div>
              <label htmlFor={ids.body} className={labelClass}>
                Story
              </label>
              <textarea
                id={ids.body}
                value={draft.body}
                onChange={set("body")}
                maxLength={MAX_TEXT}
                rows={Math.min(
                  16,
                  Math.max(8, draft.body.split("\n").length + 4)
                )}
                aria-describedby={`${ids.body}-hint`}
                className={`${inputClass} leading-relaxed`}
              />
              <div
                id={`${ids.body}-hint`}
                className={`${hintClass} flex flex-wrap justify-between gap-x-4 gap-y-1`}
              >
                <p>
                  Leave an empty line between paragraphs.{" "}
                  <code className={code}>**two stars**</code> make words bold, a
                  line starting with <code className={code}>- </code> is a
                  bullet point, and{" "}
                  <code className={code}>[Contact us](/contact)</code> is a
                  link.
                </p>
                <p className="tabular-nums">
                  {draft.body.length} / {MAX_TEXT}
                </p>
              </div>
            </div>

            <div>
              <p className={labelClass}>Photo</p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="relative flex aspect-[3/2] w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 sm:w-72 dark:bg-gray-700">
                  {preparing ? (
                    <Loader2
                      className="h-6 w-6 animate-spin text-blue-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <img
                      src={customPhoto ?? originalPhoto}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  )}
                  {showingOriginal && !preparing && (
                    <span className="absolute top-2 left-2 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-gray-800 shadow-sm">
                      Original photo
                    </span>
                  )}
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => fileInput.current?.click()}
                        disabled={preparing || saving}
                        className={secondaryButton}
                      >
                        <ImagePlus className="h-4 w-4" aria-hidden="true" />
                        Change photo
                      </button>
                      {!showingOriginal && (
                        <button
                          type="button"
                          onClick={switchToOriginalPhoto}
                          disabled={saving}
                          className={secondaryButton}
                        >
                          Use original photo
                        </button>
                      )}
                    </div>
                    <p className={hintClass}>
                      JPG, PNG or WebP. Large photos are resized automatically.
                    </p>
                    <input
                      ref={fileInput}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="sr-only"
                      tabIndex={-1}
                      aria-hidden="true"
                      onChange={(event) => {
                        choosePhoto(event.target.files?.[0]);
                        event.target.value = "";
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor={ids.alt} className={labelClass}>
                      What the photo shows
                    </label>
                    <input
                      id={ids.alt}
                      value={draft.imageAlt}
                      onChange={set("imageAlt")}
                      maxLength={160}
                      placeholder="e.g. Our founders with the first team"
                      aria-describedby={`${ids.alt}-hint`}
                      className={inputClass}
                    />
                    <p id={`${ids.alt}-hint`} className={hintClass}>
                      Read out to blind visitors and used by Google. Update it
                      when you change the photo.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="sticky bottom-24 z-10 mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-lg backdrop-blur lg:bottom-4 dark:border-gray-700 dark:bg-gray-800/95">
            <p
              ref={statusRef}
              tabIndex={-1}
              role="status"
              className={`flex flex-1 items-center gap-2 text-sm outline-none ${
                status
                  ? status.ok
                    ? "text-green-700 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                  : "text-gray-600 dark:text-gray-400"
              }`}
            >
              {status?.ok && (
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              {status?.text ??
                (dirty ? "You have unsaved changes." : "No unsaved changes.")}
            </p>
            <button
              type="button"
              onClick={save}
              disabled={!dirty || saving || preparing}
              className={primaryButton}
            >
              {saving && (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              Save and publish
            </button>
          </div>
        </div>
      )}
    </AdminPageShell>
  );
}
