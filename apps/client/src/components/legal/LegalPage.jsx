import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { Mail, MapPin, Phone } from "lucide-react";

import config from "../../config/env.js";
import { telHref } from "../../utils/contactLinks.js";
import Navbar from "../Navbar";
import { legalInfo } from "./legalInfo.js";
import { RichText, TextLink } from "./LegalText";

export { Bullets, Lead, TextLink } from "./LegalText";

export function LegalContactCard({ heading }) {
  const { entityName, email, phone, gstin, udyam } = legalInfo;
  const linkClass =
    "text-blue-700 underline-offset-2 hover:underline dark:text-blue-300";

  return (
    <address className="rounded-2xl border border-slate-200 bg-slate-50 p-6 not-italic dark:border-gray-700 dark:bg-gray-800">
      <p className="font-semibold text-slate-900 dark:text-white">{heading}</p>
      {entityName !== heading && <p className="mt-1">{entityName}</p>}
      <ul className="mt-4 space-y-3">
        <li className="flex items-start gap-3">
          <Mail
            className="mt-1 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
            aria-hidden="true"
          />
          <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
            {email}
          </a>
        </li>
        <li className="flex items-start gap-3">
          <Phone
            className="mt-1 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
            aria-hidden="true"
          />
          <a href={telHref(phone)} className={linkClass}>
            {phone}
          </a>
        </li>
        <li className="flex items-start gap-3">
          <MapPin
            className="mt-1 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
            aria-hidden="true"
          />
          <span>
            {legalInfo.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </span>
        </li>
      </ul>
      {(gstin || udyam) && (
        <dl className="mt-4 grid gap-1 border-t border-slate-200 pt-4 text-sm dark:border-gray-700">
          {gstin && (
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-medium text-slate-900 dark:text-white">
                GSTIN:
              </dt>
              <dd>{gstin}</dd>
            </div>
          )}
          {udyam && (
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-medium text-slate-900 dark:text-white">
                Udyam Registration No.:
              </dt>
              <dd>{udyam}</dd>
            </div>
          )}
        </dl>
      )}
    </address>
  );
}

/**
 * Shared layout for the Privacy Policy and Terms & Conditions pages:
 * a header, an "On this page" list that links to each numbered section,
 * and the sections themselves.
 */
/** Section ids from headings: "Your rights" -> "your-rights", kept unique. */
function editedSections(sections) {
  const used = new Set();
  return sections.map((section, index) => {
    const base =
      section.heading
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || `section-${index + 1}`;
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return {
      id,
      title: section.heading,
      body: <RichText text={section.body} />,
    };
  });
}

export default function LegalPage({
  title: builtInTitle,
  summary: builtInSummary,
  sections: builtInSections,
  related,
  edited,
  contactHeading,
}) {
  // Text edited in the admin panel replaces the built-in text. Contact
  // details are always added from the site settings.
  const title = edited?.title || builtInTitle;
  const summary = edited ? edited.summary : builtInSummary;
  const sections = edited ? editedSections(edited.sections) : builtInSections;
  const { hash } = useLocation();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | ${config.company.name}`;
    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  // Open at the top, or at the linked section when the URL has a #hash.
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      {/* Navbar already reserves its own space, so no top padding here. */}
      <main>
        <header className="border-b border-slate-200 bg-blue-50/60 dark:border-gray-800 dark:bg-gray-900">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <p className="text-sm font-semibold tracking-wide text-blue-700 uppercase dark:text-blue-400">
              Legal
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance text-slate-900 sm:text-5xl dark:text-white">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-slate-600 dark:text-gray-300">
              {summary}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 lg:px-8">
          <nav aria-labelledby="legal-toc-title" className="mb-10 lg:mb-0">
            <div className="lg:sticky lg:top-28">
              <h2
                id="legal-toc-title"
                className="text-sm font-semibold text-slate-900 dark:text-white"
              >
                On this page
              </h2>
              <ol className="mt-3 gap-x-8 text-sm sm:columns-2 lg:columns-1">
                {sections.map((section, index) => (
                  <li key={section.id} className="break-inside-avoid">
                    <a
                      href={`#${section.id}`}
                      className="flex gap-2 border-l-2 border-slate-200 py-1.5 pl-3 text-slate-600 transition-colors hover:border-blue-600 hover:text-blue-700 dark:border-gray-700 dark:text-gray-400 dark:hover:border-blue-400 dark:hover:text-blue-300"
                    >
                      <span className="text-slate-400 tabular-nums dark:text-gray-500">
                        {index + 1}.
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="max-w-3xl">
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="scroll-mt-28 border-t border-slate-200 py-8 first:border-t-0 first:pt-0 dark:border-gray-800"
              >
                <h2
                  id={`${section.id}-title`}
                  className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
                >
                  <span className="mr-2 text-blue-600 tabular-nums dark:text-blue-400">
                    {index + 1}.
                  </span>
                  {section.title}
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed text-slate-700 dark:text-gray-300">
                  {section.body}
                </div>
              </section>
            ))}

            {edited && contactHeading && (
              <div className="pt-2 leading-relaxed text-slate-700 dark:text-gray-300">
                <LegalContactCard heading={contactHeading} />
              </div>
            )}

            {related && (
              <p className="mt-4 rounded-xl bg-blue-50 px-5 py-4 text-blue-950 dark:bg-blue-950/50 dark:text-blue-100">
                Also read our{" "}
                <TextLink to={related.to}>{related.label}</TextLink>.
              </p>
            )}
          </article>
        </div>
      </main>
    </div>
  );
}
