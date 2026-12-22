import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { ArrowRight, ChevronLeft, ChevronRight, Images, X } from "lucide-react";

import config from "../config/env.js";
import { useGalleryPhotos } from "../hooks/useSiteContent.js";
import Navbar from "./Navbar";

const SKELETON_HEIGHTS = ["h-64", "h-48", "h-72", "h-56", "h-64", "h-48"];

function Lightbox({ photos, index, onChange, onClose }) {
  const dialogRef = useRef(null);
  const photo = photos[index];
  const count = photos.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const step = (delta) => onChange((index + delta + count) % count);
  // Closing the dialog (not just removing it) returns focus to the photo
  // that opened it; the dialog's close event then tells the page.
  const close = () => dialogRef.current?.close();

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") step(1);
    else if (event.key === "ArrowLeft") step(-1);
  };

  const navButton =
    "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-lg transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-black/85"
    >
      {/* Clicking the dark area around the photo closes the viewer. */}
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-4 p-4 sm:p-10"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
        />
        <p className="max-w-2xl text-center text-sm text-white sm:text-base">
          {photo.caption && <span className="block">{photo.caption}</span>}
          <span className="text-white/70 tabular-nums">
            {index + 1} / {count}
          </span>
        </p>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className={`${navButton} left-3 sm:left-6`}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className={`${navButton} right-3 sm:right-6`}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}

        <button
          type="button"
          onClick={close}
          aria-label="Close photo viewer"
          className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-lg transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:top-6 sm:right-6"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
}

export default function GalleryPage() {
  // undefined while the photos load for the first time.
  const photos = useGalleryPhotos();
  const [openIndex, setOpenIndex] = useState(null);
  const viewing =
    photos && openIndex !== null && openIndex < photos.length
      ? openIndex
      : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = `Gallery | ${config.company.name}`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      <main>
        <header className="border-b border-slate-200 bg-blue-50/60 dark:border-gray-800 dark:bg-gray-900">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase dark:text-blue-400">
              Gallery
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance text-slate-900 sm:text-5xl dark:text-white">
              Our work in pictures
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-slate-600 dark:text-gray-300">
              A look at our team and the homes and offices we care for across{" "}
              {config.company.location}.
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          {photos === undefined ? (
            <div
              className="columns-1 gap-4 sm:columns-2 lg:columns-3"
              aria-busy="true"
              aria-label="Loading photos"
            >
              {SKELETON_HEIGHTS.map((height, index) => (
                <div
                  key={index}
                  className={`mb-4 break-inside-avoid rounded-2xl bg-slate-100 motion-safe:animate-pulse dark:bg-gray-800 ${height}`}
                />
              ))}
            </div>
          ) : photos.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-slate-300 px-6 py-14 text-center dark:border-gray-700">
              <Images
                className="mx-auto h-10 w-10 text-blue-600 dark:text-blue-400"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">
                Photos coming soon
              </h2>
              <p className="mt-2 text-slate-600 dark:text-gray-300">
                We are adding photos of our team at work. Want to know more in
                the meantime? We are happy to help.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Contact us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {photos.map((photo, index) => (
                <li key={photo.id} className="mb-4 break-inside-avoid">
                  <figure>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(index)}
                      aria-label={`Open photo: ${photo.alt}`}
                      className="group block w-full overflow-hidden rounded-2xl bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-gray-800"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading={index < 3 ? "eager" : "lazy"}
                        decoding="async"
                        className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </button>
                    {photo.caption && (
                      <figcaption className="mt-2 px-1 text-sm text-slate-600 dark:text-gray-400">
                        {photo.caption}
                      </figcaption>
                    )}
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>

      {viewing !== null && (
        <Lightbox
          photos={photos}
          index={viewing}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}
