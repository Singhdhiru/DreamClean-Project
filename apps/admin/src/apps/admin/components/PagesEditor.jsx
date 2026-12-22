import { useCallback, useEffect, useId, useRef, useState } from "react";

import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Info,
  Loader2,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";

import { pagesAPI } from "../../../shared/api/endpoints";
import { LoadingSpinner } from "../../../shared/components";
import { errorMessage } from "../../../shared/utils/image";
import AdminPageShell from "./AdminPageShell";
import {
  iconButton,
  inputClass,
  labelClass,
  primaryButton,
  secondaryButton,
} from "./adminStyles";

const PAGES = [
  { slug: "privacy-policy", label: "Privacy Policy", path: "/privacy-policy" },
  {
    slug: "terms-and-conditions",
    label: "Terms & Conditions",
    path: "/terms-and-conditions",
  },
];

let nextKey = 0;
const withKeys = (page) => ({
  title: page.title ?? "",
  summary: page.summary ?? "",
  sections: (page.sections ?? []).map((section) => ({
    key: nextKey++,
    heading: section.heading ?? "",
    body: section.body ?? "",
  })),
});
const toPayload = (draft) => ({
  title: draft.title,
  summary: draft.summary,
  sections: draft.sections.map(({ heading, body }) => ({ heading, body })),
});

function SectionEditor({
  section,
  position,
  total,
  onChange,
  onMove,
  onRemove,
}) {
  const headingId = useId();
  const bodyId = useId();
  return (
    <li className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5 dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-sm font-semibold text-blue-700 tabular-nums dark:text-blue-300">
          Section {position + 1}
        </span>
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => onMove(position, -1)}
            disabled={position === 0}
            aria-label={`Move section ${position + 1} up`}
            title="Move up"
            className={iconButton}
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onMove(position, 1)}
            disabled={position === total - 1}
            aria-label={`Move section ${position + 1} down`}
            title="Move down"
            className={iconButton}
          >
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onRemove(position)}
            disabled={total === 1}
            aria-label={`Delete section ${position + 1}`}
            title="Delete section"
            className={`${iconButton} hover:text-red-600 dark:hover:text-red-400`}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <label htmlFor={headingId} className={labelClass}>
        Heading
      </label>
      <input
        id={headingId}
        value={section.heading}
        maxLength={120}
        onChange={(event) =>
          onChange(position, { heading: event.target.value })
        }
        className={`${inputClass} font-semibold`}
      />
      <label htmlFor={bodyId} className={`${labelClass} mt-4`}>
        Text
      </label>
      <textarea
        id={bodyId}
        value={section.body}
        maxLength={5000}
        rows={Math.min(14, Math.max(4, section.body.split("\n").length + 1))}
        onChange={(event) => onChange(position, { body: event.target.value })}
        className={`${inputClass} leading-relaxed`}
      />
    </li>
  );
}

export default function PagesEditor() {
  const [slug, setSlug] = useState(PAGES[0].slug);
  const [draft, setDraft] = useState(null);
  const [isEdited, setIsEdited] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null); // { ok, text }
  const titleId = useId();
  const summaryId = useId();
  const statusRef = useRef(null);
  const page = PAGES.find((item) => item.slug === slug);
  const siteUrl = import.meta.env.VITE_CLIENT_URL;

  // The edited text if there is one, otherwise the original text.
  const loadPage = useCallback(
    (pageSlug, isCurrent = () => true) =>
      pagesAPI
        .get(pageSlug)
        .then(async (response) => {
          const edited = response.status === 200;
          const source = edited
            ? response.data
            : (await pagesAPI.getDefault(pageSlug)).data;
          if (!isCurrent()) return;
          setDraft(withKeys(source));
          setIsEdited(edited);
          setDirty(false);
          setLoadError(null);
        })
        .catch((error) => {
          if (isCurrent()) {
            setLoadError(errorMessage(error, "Could not load the page"));
          }
        })
        .finally(() => {
          if (isCurrent()) setLoading(false);
        }),
    []
  );

  useEffect(() => {
    let current = true;
    loadPage(slug, () => current);
    return () => {
      current = false;
    };
  }, [slug, loadPage]);

  // Warn before closing the tab with unsaved changes.
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (event) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const update = (change) => {
    setDraft((current) => ({ ...current, ...change(current) }));
    setDirty(true);
    setStatus(null);
  };

  const switchPage = (nextSlug) => {
    if (nextSlug === slug) return;
    if (
      dirty &&
      !window.confirm("You have unsaved changes. Leave without saving?")
    ) {
      return;
    }
    setLoading(true);
    setStatus(null);
    setDraft(null);
    setSlug(nextSlug);
  };

  const changeSection = (position, change) =>
    update((current) => ({
      sections: current.sections.map((section, index) =>
        index === position ? { ...section, ...change } : section
      ),
    }));

  const moveSection = (position, delta) =>
    update((current) => {
      const sections = [...current.sections];
      const target = position + delta;
      [sections[position], sections[target]] = [
        sections[target],
        sections[position],
      ];
      return { sections };
    });

  const removeSection = (position) => {
    const heading =
      draft.sections[position].heading || `Section ${position + 1}`;
    if (!window.confirm(`Delete the section "${heading}"?`)) return;
    update((current) => ({
      sections: current.sections.filter((_, index) => index !== position),
    }));
  };

  const addSection = () =>
    update((current) => ({
      sections: [
        ...current.sections,
        { key: nextKey++, heading: "", body: "" },
      ],
    }));

  const showStatus = (next) => {
    setStatus(next);
    // Bring the message into view: the save bar is at the bottom.
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const save = async () => {
    const empty = draft.sections.findIndex(
      (section) => !section.heading.trim() || !section.body.trim()
    );
    if (!draft.title.trim()) {
      showStatus({ ok: false, text: "Please give the page a title." });
      return;
    }
    if (empty !== -1) {
      showStatus({
        ok: false,
        text: `Section ${empty + 1} needs both a heading and some text.`,
      });
      return;
    }

    setSaving(true);
    try {
      const { data } = await pagesAPI.save(slug, toPayload(draft));
      setDraft(withKeys(data));
      setIsEdited(true);
      setDirty(false);
      showStatus({ ok: true, text: "Saved. The website now shows this text." });
    } catch (error) {
      showStatus({
        ok: false,
        text: errorMessage(error, "Could not save. Please try again."),
      });
    } finally {
      setSaving(false);
    }
  };

  const restoreOriginal = async () => {
    if (
      !window.confirm(
        `Remove your edits and show the original ${page.label} on the website?`
      )
    ) {
      return;
    }
    setSaving(true);
    try {
      await pagesAPI.reset(slug);
      await loadPage(slug);
      showStatus({
        ok: true,
        text: "The website now shows the original text.",
      });
    } catch (error) {
      showStatus({
        ok: false,
        text: errorMessage(error, "Could not restore the original text."),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminPageShell
      title="Privacy & Terms"
      description="Edit the legal pages shown on the website."
      actions={
        <div
          role="tablist"
          aria-label="Page to edit"
          className="flex rounded-xl bg-gray-100 p-1 dark:bg-gray-700"
        >
          {PAGES.map((item) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={item.slug === slug}
              onClick={() => switchPage(item.slug)}
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                item.slug === slug
                  ? "bg-white text-gray-900 shadow-sm dark:bg-gray-900 dark:text-white"
                  : "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      }
    >
      {loading || (!draft && !loadError) ? (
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
              loadPage(slug);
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
                ? "Your edited text is live on the website."
                : "The website shows the original text. Edit it below and save to publish your version."}
              {siteUrl && (
                <>
                  {" "}
                  <a
                    href={`${siteUrl.replace(/\/$/, "")}${page.path}`}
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
                Restore original text
              </button>
            )}
          </div>

          <details className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
            <summary className="flex cursor-pointer items-center gap-2 font-semibold text-gray-900 dark:text-white">
              <Info className="h-4 w-4 text-blue-600" aria-hidden="true" />
              How to format the text
            </summary>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Leave an empty line to start a new paragraph.</li>
              <li>
                Start a line with{" "}
                <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">
                  -{" "}
                </code>{" "}
                to make a bullet point.
              </li>
              <li>
                Put{" "}
                <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">
                  **two stars**
                </code>{" "}
                around words to make them <strong>bold</strong>.
              </li>
              <li>
                Links:{" "}
                <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">
                  [Contact page](/contact)
                </code>{" "}
                or{" "}
                <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">
                  [email us](mailto:name@example.com)
                </code>
              </li>
              <li>
                The company’s email, phone and address are added at the end of
                the page automatically.
              </li>
            </ul>
          </details>

          <div className="mb-6 grid gap-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5 dark:border-gray-700 dark:bg-gray-800">
            <div>
              <label htmlFor={titleId} className={labelClass}>
                Page title
              </label>
              <input
                id={titleId}
                value={draft.title}
                maxLength={80}
                onChange={(event) =>
                  update(() => ({ title: event.target.value }))
                }
                className={`${inputClass} text-base font-semibold`}
              />
            </div>
            <div>
              <label htmlFor={summaryId} className={labelClass}>
                Short summary (shown under the title)
              </label>
              <textarea
                id={summaryId}
                value={draft.summary}
                maxLength={300}
                rows={2}
                onChange={(event) =>
                  update(() => ({ summary: event.target.value }))
                }
                className={inputClass}
              />
            </div>
          </div>

          <ol className="space-y-4">
            {draft.sections.map((section, position) => (
              <SectionEditor
                key={section.key}
                section={section}
                position={position}
                total={draft.sections.length}
                onChange={changeSection}
                onMove={moveSection}
                onRemove={removeSection}
              />
            ))}
          </ol>

          <button
            type="button"
            onClick={addSection}
            disabled={draft.sections.length >= 40}
            className={`${secondaryButton} mt-4 w-full border-dashed`}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add a section
          </button>

          {/* Save bar stays in view while scrolling through the sections. */}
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
              disabled={!dirty || saving}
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
