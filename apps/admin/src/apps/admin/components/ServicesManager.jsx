import {
  createElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import {
  ArrowDown,
  ArrowUp,
  Baby,
  Building2,
  CarFront,
  ChefHat,
  Download,
  HandHeart,
  HeartHandshake,
  House,
  ImagePlus,
  Loader2,
  Pencil,
  Plus,
  Shirt,
  Sparkles,
  SprayCan,
  Stethoscope,
  Trash2,
  X,
} from "lucide-react";

import { mediaUrl, servicesAPI } from "../../../shared/api/endpoints";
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

// Same names as the website's SERVICE_ICONS (client Services.jsx).
const ICONS = [
  { value: "sparkles", label: "Sparkles (general)", Icon: Sparkles },
  { value: "house", label: "House", Icon: House },
  { value: "spray-can", label: "Spray bottle (cleaning)", Icon: SprayCan },
  { value: "shirt", label: "Shirt (laundry)", Icon: Shirt },
  { value: "building", label: "Building (office)", Icon: Building2 },
  { value: "chef-hat", label: "Chef hat (cooking)", Icon: ChefHat },
  { value: "car-front", label: "Car (driver)", Icon: CarFront },
  { value: "baby", label: "Baby", Icon: Baby },
  { value: "heart-handshake", label: "Caring hands", Icon: HeartHandshake },
  { value: "hand-heart", label: "Hand with heart", Icon: HandHeart },
  { value: "stethoscope", label: "Stethoscope (medical)", Icon: Stethoscope },
];
function ServiceIcon({ name, ...props }) {
  const icon = ICONS.find((item) => item.value === name)?.Icon ?? Sparkles;
  return createElement(icon, props);
}

const CATEGORIES = [
  { value: "home", label: "Household help" },
  { value: "care", label: "Care at home" },
];
const categoryLabel = (value) =>
  CATEGORIES.find((category) => category.value === value)?.label ?? value;

const toForm = (service) => ({
  title: service?.title ?? "",
  tagline: service?.tagline ?? "",
  category: service?.category ?? "home",
  icon: service?.icon ?? "sparkles",
  description: service?.description ?? "",
  responsibilities: (service?.responsibilities ?? []).join("\n"),
  imageAlt: service?.imageAlt ?? "",
  published: service?.published ?? true,
});

function ServiceEditor({ service, onClose, onSaved }) {
  const dialogRef = useRef(null);
  const fileInput = useRef(null);
  const ids = {
    title: useId(),
    tagline: useId(),
    icon: useId(),
    description: useId(),
    tasks: useId(),
    alt: useId(),
  };
  // After the first save of a new service, further saves edit it.
  const [current, setCurrent] = useState(service);
  const [form, setForm] = useState(() => toForm(service));
  const [photo, setPhoto] = useState({
    image: null,
    preview: null,
    remove: false,
  });
  const [preparing, setPreparing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  // Free the preview of a chosen photo when it is replaced or the editor closes.
  useEffect(
    () => () => {
      if (photo.preview) URL.revokeObjectURL(photo.preview);
    },
    [photo.preview]
  );

  const set = (field) => (event) =>
    setForm((values) => ({
      ...values,
      [field]:
        event.target.type === "checkbox"
          ? event.target.checked
          : event.target.value,
    }));

  const choosePhoto = async (file) => {
    if (!file) return;
    setPreparing(true);
    setError(null);
    try {
      const image = await prepareImage(file);
      setPhoto({
        image,
        preview: URL.createObjectURL(image.blob),
        remove: false,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setPreparing(false);
    }
  };

  const shownPhoto =
    photo.preview ??
    (!photo.remove && current?.image ? mediaUrl(current.image) : null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (form.title.trim().length < 2) {
      setError("Please enter the service name.");
      return;
    }
    if (!form.description.trim()) {
      setError("Please enter a short description.");
      return;
    }

    setSaving(true);
    setError(null);
    let saved = current;
    try {
      saved = current
        ? (await servicesAPI.update(current._id, form)).data
        : (await servicesAPI.create(form)).data;
      setCurrent(saved);
      onSaved(saved);

      if (photo.image) {
        saved = (await servicesAPI.uploadImage(saved._id, photo.image)).data;
      } else if (photo.remove && saved.image) {
        saved = (await servicesAPI.removeImage(saved._id)).data;
      }
      onSaved(saved);
      dialogRef.current?.close();
    } catch (err) {
      setError(
        saved && saved !== current
          ? `The service was saved, but the photo was not: ${errorMessage(err, "please try again.")}`
          : errorMessage(err, "Could not save the service. Please try again.")
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby={`${ids.title}-heading`}
      className="m-auto w-[min(42rem,calc(100%-2rem))] max-w-none rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-gray-900/60 dark:bg-gray-800"
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-700">
          <h3
            id={`${ids.title}-heading`}
            className="text-lg font-semibold text-gray-900 dark:text-white"
          >
            {service ? "Edit service" : "Add a service"}
          </h3>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
            className={iconButton}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[70vh] space-y-5 overflow-y-auto px-6 py-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={ids.title} className={labelClass}>
                Service name <span className="text-red-600">*</span>
              </label>
              <input
                id={ids.title}
                value={form.title}
                onChange={set("title")}
                maxLength={60}
                required
                placeholder="e.g. Deep Cleaning"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor={ids.tagline} className={labelClass}>
                Tagline
              </label>
              <input
                id={ids.tagline}
                value={form.tagline}
                onChange={set("tagline")}
                maxLength={100}
                placeholder="Shown on the homepage slideshow"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <fieldset>
              <legend className={labelClass}>Group on the website</legend>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => (
                  <label
                    key={category.value}
                    className={`cursor-pointer rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue-600 ${
                      form.category === category.value
                        ? "border-blue-600 bg-blue-50 text-blue-800 dark:bg-blue-950/50 dark:text-blue-200"
                        : "border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="category"
                      value={category.value}
                      checked={form.category === category.value}
                      onChange={set("category")}
                      className="sr-only"
                    />
                    {category.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor={ids.icon} className={labelClass}>
                Icon
              </label>
              <div className="flex items-center gap-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
                  <ServiceIcon
                    name={form.icon}
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </span>
                <select
                  id={ids.icon}
                  value={form.icon}
                  onChange={set("icon")}
                  className={inputClass}
                >
                  {ICONS.map((icon) => (
                    <option key={icon.value} value={icon.value}>
                      {icon.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor={ids.description} className={labelClass}>
              Description <span className="text-red-600">*</span>
            </label>
            <textarea
              id={ids.description}
              value={form.description}
              onChange={set("description")}
              maxLength={1000}
              rows={4}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor={ids.tasks} className={labelClass}>
              Tasks the staff do
            </label>
            <textarea
              id={ids.tasks}
              value={form.responsibilities}
              onChange={set("responsibilities")}
              rows={5}
              placeholder={
                "Sweeping & mopping\nWashing utensils\nBathroom cleaning"
              }
              aria-describedby={`${ids.tasks}-hint`}
              className={inputClass}
            />
            <p
              id={`${ids.tasks}-hint`}
              className="mt-1 text-xs text-gray-500 dark:text-gray-400"
            >
              One task per line, up to 15. The first 3 show on the card.
            </p>
          </div>

          <div>
            <p className={labelClass}>Photo</p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex aspect-[4/3] w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 sm:w-48 dark:bg-gray-700">
                {preparing ? (
                  <Loader2
                    className="h-6 w-6 animate-spin text-blue-600"
                    aria-hidden="true"
                  />
                ) : shownPhoto ? (
                  <img
                    src={shownPhoto}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ServiceIcon
                    name={form.icon}
                    className="h-10 w-10 text-gray-400"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => fileInput.current?.click()}
                    disabled={preparing}
                    className={secondaryButton}
                  >
                    <ImagePlus className="h-4 w-4" aria-hidden="true" />
                    {shownPhoto ? "Change photo" : "Choose photo"}
                  </button>
                  {shownPhoto && (
                    <button
                      type="button"
                      onClick={() =>
                        setPhoto({ image: null, preview: null, remove: true })
                      }
                      className={`${secondaryButton} text-red-700 dark:text-red-300`}
                    >
                      Remove photo
                    </button>
                  )}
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
                    value={form.imageAlt}
                    onChange={set("imageAlt")}
                    maxLength={160}
                    placeholder="e.g. Cook preparing a meal in the kitchen"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </div>

          <label className="flex items-center gap-3 text-sm font-medium text-gray-800 dark:text-gray-200">
            <input
              type="checkbox"
              checked={form.published}
              onChange={set("published")}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            Show this service on the website
          </label>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-gray-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-end dark:border-gray-700">
          {error && (
            <p
              role="alert"
              className="text-sm text-red-600 sm:mr-auto dark:text-red-400"
            >
              {error}
            </p>
          )}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className={secondaryButton}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving || preparing}
            className={primaryButton}
          >
            {saving && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            Save service
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default function ServicesManager() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [importing, setImporting] = useState(false);
  // null = closed, "new" = adding, otherwise the service being edited.
  const [editing, setEditing] = useState(null);

  const loadServices = useCallback(
    (isCurrent = () => true) =>
      servicesAPI
        .getAll()
        .then(({ data }) => {
          if (!isCurrent()) return;
          setServices(Array.isArray(data) ? data : []);
          setLoadError(null);
        })
        .catch((error) => {
          if (isCurrent()) {
            setLoadError(errorMessage(error, "Could not load services"));
          }
        })
        .finally(() => {
          if (isCurrent()) setLoading(false);
        }),
    []
  );

  useEffect(() => {
    let current = true;
    loadServices(() => current);
    return () => {
      current = false;
    };
  }, [loadServices]);

  const importDefaults = async () => {
    setImporting(true);
    try {
      const { data } = await servicesAPI.importDefaults();
      setServices(data);
    } catch (error) {
      alert(errorMessage(error, "Could not import the services"));
      loadServices();
    } finally {
      setImporting(false);
    }
  };

  const handleSaved = (saved) =>
    setServices((current) =>
      current.some((service) => service._id === saved._id)
        ? current.map((service) =>
            service._id === saved._id ? saved : service
          )
        : [...current, saved]
    );

  const moveService = async (position, delta) => {
    const target = position + delta;
    if (target < 0 || target >= services.length) return;
    const previous = services;
    const next = [...services];
    [next[position], next[target]] = [next[target], next[position]];
    setServices(next);
    try {
      await servicesAPI.reorder(next.map((service) => service._id));
    } catch (error) {
      setServices(previous);
      alert(errorMessage(error, "Could not change the order"));
    }
  };

  const deleteService = async (service) => {
    if (
      !window.confirm(
        `Delete "${service.title}"? It will be removed from the website.`
      )
    ) {
      return;
    }
    try {
      await servicesAPI.delete(service._id);
      setServices((current) =>
        current.filter((item) => item._id !== service._id)
      );
    } catch (error) {
      alert(errorMessage(error, "Could not delete the service"));
    }
  };

  return (
    <AdminPageShell
      title="Services"
      description="Shown on the website's Services section and homepage slideshow, in this order."
      actions={
        services.length > 0 && (
          <button
            type="button"
            onClick={() => setEditing("new")}
            className={primaryButton}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add service
          </button>
        )
      }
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
              loadServices();
            }}
            className={`${secondaryButton} mt-4`}
          >
            Try again
          </button>
        </div>
      ) : services.length === 0 ? (
        <div className="mx-auto max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 dark:border-gray-700 dark:bg-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            The website is showing its original 7 services
          </h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Import them to change their text and photos here. You can then add,
            hide or remove services whenever you like.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={importDefaults}
              disabled={importing}
              className={primaryButton}
            >
              {importing ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="h-4 w-4" aria-hidden="true" />
              )}
              Import the 7 services
            </button>
            <button
              type="button"
              onClick={() => setEditing("new")}
              className={secondaryButton}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Start with a new service
            </button>
          </div>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            If you start with a new service instead, the website will show only
            the services you add here.
          </p>
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {services.map((service, position) => {
              return (
                <li
                  key={service._id}
                  className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center dark:border-gray-700 dark:bg-gray-800"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <div className="flex h-18 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-700">
                      {service.image ? (
                        <img
                          src={mediaUrl(service.image)}
                          alt=""
                          loading="lazy"
                          className={`h-full w-full object-cover ${service.published ? "" : "opacity-50 grayscale"}`}
                        />
                      ) : (
                        <ServiceIcon
                          name={service.icon}
                          className="h-7 w-7 text-gray-400"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {service.title}
                        </span>
                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-200">
                          {categoryLabel(service.category)}
                        </span>
                        {!service.published && (
                          <span className="rounded-full bg-gray-900 px-2 py-0.5 text-xs font-medium text-white dark:bg-gray-200 dark:text-gray-900">
                            Hidden
                          </span>
                        )}
                        {!service.image && (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
                            No photo
                          </span>
                        )}
                      </p>
                      {service.tagline && (
                        <p className="mt-0.5 truncate text-sm text-gray-600 dark:text-gray-400">
                          {service.tagline}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 self-end sm:self-auto">
                    <button
                      type="button"
                      onClick={() => moveService(position, -1)}
                      disabled={position === 0}
                      aria-label={`Move ${service.title} up`}
                      title="Move up"
                      className={iconButton}
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveService(position, 1)}
                      disabled={position === services.length - 1}
                      aria-label={`Move ${service.title} down`}
                      title="Move down"
                      className={iconButton}
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(service)}
                      className={`${secondaryButton} ml-2 px-3 py-2`}
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteService(service)}
                      aria-label={`Delete ${service.title}`}
                      title="Delete"
                      className={`${iconButton} hover:text-red-600 dark:hover:text-red-400`}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            If you delete every service, the website shows its original services
            again.
          </p>
        </>
      )}

      {editing && (
        <ServiceEditor
          key={editing === "new" ? "new" : editing._id}
          service={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={handleSaved}
        />
      )}
    </AdminPageShell>
  );
}
