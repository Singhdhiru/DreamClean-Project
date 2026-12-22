/**
 * Website content the client manages from the admin panel: services,
 * gallery photos, the editable legal pages and page sections (Our Story).
 *
 * Each item is fetched once per page load and also kept in localStorage, so
 * a returning visitor sees the last known content at once. Until the server
 * answers (or if it cannot be reached), the built-in content is shown.
 */
import { useEffect, useMemo, useState } from "react";

import config from "../config/env.js";
import { servicesData } from "../data/servicesData.js";

const STORAGE_PREFIX = "dc-content:";
const memory = new Map();
const requests = new Map();

export const apiUrl = (path) => `${config.api.baseUrl}${path}`;

/** URL of an image uploaded from the admin panel. */
export const mediaUrl = (id) => (id ? apiUrl(`/api/media/${id}`) : null);

function readStored(key) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}

function writeStored(key, value) {
  try {
    if (value === null) localStorage.removeItem(STORAGE_PREFIX + key);
    else localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage full or blocked: the content still shows, just isn't cached.
  }
}

/** Resolves to the data, or null when the server says there is none (404). */
function load(key, path) {
  if (!requests.has(key)) {
    const request = fetch(apiUrl(path))
      .then((response) => {
        if (response.status === 404) return null;
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => {
        memory.set(key, data);
        writeStored(key, data);
        return data;
      })
      .catch((error) => {
        requests.delete(key); // try again on the next page that needs it
        throw error;
      });
    requests.set(key, request);
  }
  return requests.get(key);
}

/**
 * undefined = not known yet (show the built-in content),
 * null = nothing saved on the server, otherwise the server's data.
 */
function useContent(key, path) {
  const [data, setData] = useState(() =>
    memory.has(key) ? memory.get(key) : readStored(key)
  );

  useEffect(() => {
    let active = true;
    load(key, path)
      .then((fresh) => {
        if (active) setData(fresh);
      })
      .catch(() => {
        // Keep showing what we have; the built-in content is the fallback.
      });
    return () => {
      active = false;
    };
  }, [key, path]);

  return data;
}

const fromApiService = (service) => ({
  id: service._id,
  title: service.title,
  tagline: service.tagline,
  description: service.description,
  responsibilities: service.responsibilities ?? [],
  category: service.category,
  icon: service.icon,
  image: mediaUrl(service.image),
  imageAlt: service.imageAlt || service.title,
});

/** Services from the admin panel, or the built-in list until there are any. */
export function useServices() {
  const data = useContent("services", "/api/services");
  return useMemo(
    () =>
      Array.isArray(data) && data.length > 0
        ? data.map(fromApiService)
        : servicesData,
    [data]
  );
}

/** Gallery photos; undefined while loading for the first time. */
export function useGalleryPhotos() {
  const data = useContent("gallery", "/api/gallery");
  return useMemo(() => {
    if (data === undefined) return undefined;
    if (!Array.isArray(data)) return [];
    return data.map((photo) => ({
      id: photo._id,
      src: mediaUrl(photo.image),
      width: photo.width || 4,
      height: photo.height || 3,
      caption: photo.caption,
      alt: photo.alt || photo.caption || "Photo from our work",
    }));
  }, [data]);
}

/**
 * The admin's edited text of a legal page, or null/undefined to show the
 * built-in text.
 */
export function useEditedPage(slug) {
  const data = useContent(`page:${slug}`, `/api/pages/${slug}`);
  return data && Array.isArray(data.sections) && data.sections.length > 0
    ? data
    : null;
}

/**
 * The admin's edited version of a page section such as "our-story", or null
 * to show the built-in text. `image` is a URL, or null to keep the original
 * photo.
 */
export function useEditedSection(slug) {
  const data = useContent(`section:${slug}`, `/api/sections/${slug}`);
  return useMemo(
    () =>
      data && typeof data.heading === "string" && typeof data.body === "string"
        ? { ...data, image: mediaUrl(data.image) }
        : null,
    [data]
  );
}
