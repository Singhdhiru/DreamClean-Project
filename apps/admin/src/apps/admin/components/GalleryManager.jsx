import { useCallback, useEffect, useId, useRef, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  Trash2,
  UploadCloud,
} from "lucide-react";

import { galleryAPI, mediaUrl } from "../../../shared/api/endpoints";
import { LoadingSpinner } from "../../../shared/components";
import { errorMessage, prepareImage } from "../../../shared/utils/image";
import AdminPageShell from "./AdminPageShell";
import {
  iconButton,
  inputClass,
  labelClass,
  primaryButton,
  secondaryButton,
} from "./adminStyles";

const ACCEPT = "image/jpeg,image/png,image/webp";

function PhotoCard({ photo, position, total, onSaved, onMove, onDelete }) {
  const [caption, setCaption] = useState(photo.caption ?? "");
  const [alt, setAlt] = useState(photo.alt ?? "");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null); // { ok, text }
  const captionId = useId();
  const altId = useId();
  const dirty = caption !== (photo.caption ?? "") || alt !== (photo.alt ?? "");

  const save = async (changes) => {
    setSaving(true);
    setStatus(null);
    try {
      const { data } = await galleryAPI.update(photo._id, changes);
      onSaved(data);
      setStatus({ ok: true, text: "Saved" });
    } catch (error) {
      setStatus({ ok: false, text: errorMessage(error, "Could not save") });
    } finally {
      setSaving(false);
    }
  };

  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="relative aspect-[4/3] bg-gray-100 dark:bg-gray-700">
        <img
          src={mediaUrl(photo.image)}
          alt={photo.alt || photo.caption || "Gallery photo"}
          loading="lazy"
          className={`h-full w-full object-cover ${photo.published ? "" : "opacity-50 grayscale"}`}
        />
        <span className="absolute top-2 left-2 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-gray-800 tabular-nums shadow">
          {position + 1} / {total}
        </span>
        {!photo.published && (
          <span className="absolute top-2 right-2 rounded-full bg-gray-900/85 px-2.5 py-1 text-xs font-semibold text-white">
            Hidden from website
          </span>
        )}
      </div>

      <form
        className="flex flex-1 flex-col gap-3 p-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (dirty) save({ caption, alt });
        }}
      >
        <div>
          <label htmlFor={captionId} className={labelClass}>
            Caption{" "}
            <span className="font-normal text-gray-500">(optional)</span>
          </label>
          <input
            id={captionId}
            value={caption}
            maxLength={120}
            onChange={(event) => setCaption(event.target.value)}
            placeholder="e.g. Deep cleaning a 2BHK in Bandra"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={altId} className={labelClass}>
            What the photo shows
          </label>
          <input
            id={altId}
            value={alt}
            maxLength={160}
            onChange={(event) => setAlt(event.target.value)}
            placeholder="e.g. Two staff members mopping a living room"
            className={inputClass}
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Read out to blind visitors and used by Google.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={!dirty || saving}
            className={primaryButton}
          >
            {saving && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            Save
          </button>
          <p
            role="status"
            className={`text-sm ${status?.ok ? "text-green-700 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
          >
            {status?.text}
          </p>
        </div>
      </form>

      <div className="flex items-center gap-1 border-t border-gray-200 px-3 py-2 dark:border-gray-700">
        <button
          type="button"
          onClick={() => onMove(position, -1)}
          disabled={position === 0}
          aria-label="Move photo earlier"
          title="Move earlier"
          className={iconButton}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onMove(position, 1)}
          disabled={position === total - 1}
          aria-label="Move photo later"
          title="Move later"
          className={iconButton}
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => save({ published: !photo.published })}
          disabled={saving}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-gray-200 dark:hover:bg-gray-700"
        >
          {photo.published ? (
            <>
              <EyeOff className="h-4 w-4" aria-hidden="true" />
              Hide
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" aria-hidden="true" />
              Show on website
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => onDelete(photo)}
          aria-label="Delete photo"
          title="Delete"
          className={`${iconButton} hover:text-red-600 dark:hover:text-red-400`}
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

export default function GalleryManager() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [upload, setUpload] = useState(null); // { done, total }
  const [uploadErrors, setUploadErrors] = useState([]);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef(null);

  const loadPhotos = useCallback(
    (isCurrent = () => true) =>
      galleryAPI
        .getAll()
        .then(({ data }) => {
          if (!isCurrent()) return;
          setPhotos(Array.isArray(data) ? data : []);
          setLoadError(null);
        })
        .catch((error) => {
          if (isCurrent()) {
            setLoadError(errorMessage(error, "Could not load photos"));
          }
        })
        .finally(() => {
          if (isCurrent()) setLoading(false);
        }),
    []
  );

  useEffect(() => {
    let current = true;
    loadPhotos(() => current);
    return () => {
      current = false;
    };
  }, [loadPhotos]);

  const uploadFiles = async (fileList) => {
    const files = [...(fileList ?? [])];
    if (files.length === 0 || upload) return;
    const errors = [];
    setUploadErrors([]);
    for (const [index, file] of files.entries()) {
      setUpload({ done: index, total: files.length });
      try {
        const image = await prepareImage(file);
        const { data } = await galleryAPI.upload(image);
        setPhotos((current) => [...current, data]);
      } catch (error) {
        errors.push(
          error.isAxiosError
            ? errorMessage(error, `"${file.name}" could not be uploaded.`)
            : error.message
        );
      }
    }
    setUpload(null);
    setUploadErrors(errors);
  };

  const replacePhoto = (updated) =>
    setPhotos((current) =>
      current.map((photo) => (photo._id === updated._id ? updated : photo))
    );

  const movePhoto = async (position, delta) => {
    const target = position + delta;
    if (target < 0 || target >= photos.length) return;
    const previous = photos;
    const next = [...photos];
    [next[position], next[target]] = [next[target], next[position]];
    setPhotos(next);
    try {
      await galleryAPI.reorder(next.map((photo) => photo._id));
    } catch (error) {
      setPhotos(previous);
      alert(errorMessage(error, "Could not change the order"));
    }
  };

  const deletePhoto = async (photo) => {
    if (
      !window.confirm("Delete this photo from the website and the admin panel?")
    ) {
      return;
    }
    try {
      await galleryAPI.delete(photo._id);
      setPhotos((current) => current.filter((item) => item._id !== photo._id));
    } catch (error) {
      alert(errorMessage(error, "Could not delete the photo"));
    }
  };

  const shownCount = photos.filter((photo) => photo.published).length;

  return (
    <AdminPageShell
      title="Photos"
      description={`Shown on the website's Gallery page in this order. ${shownCount} of ${photos.length} visible.`}
      actions={
        <button
          type="button"
          onClick={() => fileInput.current?.click()}
          disabled={Boolean(upload)}
          className={primaryButton}
        >
          <ImagePlus className="h-4 w-4" aria-hidden="true" />
          Add photos
        </button>
      }
    >
      <input
        ref={fileInput}
        type="file"
        accept={ACCEPT}
        multiple
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          uploadFiles(event.target.files);
          event.target.value = "";
        }}
      />

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          uploadFiles(event.dataTransfer.files);
        }}
        className={`mb-6 flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors ${
          dragging
            ? "border-blue-500 bg-blue-50 dark:bg-blue-950/40"
            : "border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-800"
        }`}
      >
        {upload ? (
          <p
            role="status"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-200"
          >
            <Loader2
              className="h-5 w-5 animate-spin text-blue-600"
              aria-hidden="true"
            />
            Uploading photo {upload.done + 1} of {upload.total}…
          </p>
        ) : (
          <>
            <UploadCloud
              className="h-8 w-8 text-blue-600 dark:text-blue-400"
              aria-hidden="true"
            />
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Drag photos here, or{" "}
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                className="font-semibold text-blue-700 underline underline-offset-2 dark:text-blue-300"
              >
                choose from your device
              </button>
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              JPG, PNG or WebP. Large photos are resized automatically.
            </p>
          </>
        )}
      </div>

      {uploadErrors.length > 0 && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
        >
          <p className="font-semibold">Some photos were not uploaded:</p>
          <ul className="mt-1 list-disc pl-5">
            {uploadErrors.map((message, index) => (
              <li key={index}>{message}</li>
            ))}
          </ul>
        </div>
      )}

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
              loadPhotos();
            }}
            className={`${secondaryButton} mt-4`}
          >
            Try again
          </button>
        </div>
      ) : photos.length === 0 ? (
        <p className="py-10 text-center text-gray-600 dark:text-gray-400">
          No photos yet. Photos you add here appear on the website's Gallery
          page.
        </p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {photos.map((photo, position) => (
            <PhotoCard
              key={photo._id}
              photo={photo}
              position={position}
              total={photos.length}
              onSaved={replacePhoto}
              onMove={movePhoto}
              onDelete={deletePhoto}
            />
          ))}
        </ul>
      )}
    </AdminPageShell>
  );
}
