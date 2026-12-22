import { useEffect, useId, useMemo, useRef, useState } from "react";

import { CheckCircle2, Loader2, Phone, Send } from "lucide-react";

import config from "../config/env.js";
import { localities } from "../config/location.js";
import { useServices } from "../hooks/useSiteContent.js";
import { telHref, whatsappHref } from "../utils/contactLinks.js";
import WhatsAppIcon from "./icons/WhatsAppIcon";
import ConsentNote from "./legal/ConsentNote";

// Offered after the services shown on the site: the ones from the client's
// brief that may not have a service card yet.
const EXTRA_SERVICE_OPTIONS = [
  "Housekeeping",
  "Nursing Staff (Male / Female)",
  "Residential / Commercial Cleaning",
  "Other",
];
const AREA_OPTIONS = [...new Set(localities)];

const EMPTY_VALUES = {
  name: "",
  phone: "",
  service: "",
  locality: "",
  message: "",
  website: "", // honeypot, hidden from people
};

// Same rules as the server: accept +91 / leading 0 / spaces, keep 10 digits.
const normalizePhone = (value) => {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
};

const validate = (values) => {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (!/^[6-9]\d{9}$/.test(normalizePhone(values.phone))) {
    errors.phone = "Please enter a valid 10-digit mobile number.";
  }
  return errors;
};

const fieldClass = (hasError) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-gray-900 transition-colors placeholder:text-gray-400 focus:ring-2 focus:outline-none dark:bg-gray-900 dark:text-white ${
    hasError
      ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
      : "border-gray-300 focus:border-blue-500 focus:ring-blue-500/30 dark:border-gray-600"
  }`;

const labelClass =
  "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-200";

export default function EnquiryForm() {
  const id = useId();
  const [values, setValues] = useState(EMPTY_VALUES);
  const services = useServices();
  const serviceOptions = useMemo(
    () => [
      ...new Set([
        ...services.map((service) => service.title),
        ...EXTRA_SERVICE_OPTIONS,
      ]),
    ],
    [services]
  );
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverMessage, setServerMessage] = useState("");
  const resultRef = useRef(null);

  // Move focus to the result so screen readers announce it.
  useEffect(() => {
    if (status === "success" || status === "error") {
      resultRef.current?.focus();
    }
  }, [status]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // WhatsApp message pre-filled with whatever the visitor typed.
  const detailsOnWhatsApp = () =>
    whatsappHref(
      [
        `Hi ${config.company.name}, I would like to make an enquiry.`,
        values.name.trim() && `Name: ${values.name.trim()}`,
        values.phone.trim() && `Phone: ${values.phone.trim()}`,
        values.service && `Service: ${values.service}`,
        values.locality.trim() && `Area: ${values.locality.trim()}`,
        values.message.trim() && `Message: ${values.message.trim()}`,
      ]
        .filter(Boolean)
        .join("\n")
    );

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(`${id}-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch(`${config.api.baseUrl}/api/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          name: values.name.trim(),
          phone: normalizePhone(values.phone),
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setServerMessage(data.message || "");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setValues(EMPTY_VALUES);
    setErrors({});
    setServerMessage("");
    setStatus("idle");
  };

  if (status === "success") {
    const firstName = values.name.trim().split(/\s+/)[0];
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl bg-white p-8 text-center shadow-xl sm:p-10 dark:bg-gray-800">
        <CheckCircle2
          className="mb-4 h-14 w-14 text-green-500"
          aria-hidden="true"
        />
        <h3
          ref={resultRef}
          tabIndex={-1}
          className="mb-2 text-2xl font-bold text-gray-900 outline-none dark:text-white"
        >
          Thank you, {firstName}!
        </h3>
        <p className="mb-8 max-w-sm text-gray-600 dark:text-gray-300">
          We have received your enquiry and will call you on{" "}
          <span className="font-semibold whitespace-nowrap">
            {normalizePhone(values.phone)}
          </span>{" "}
          shortly.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href={detailsOnWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#1ebe5b]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Chat on WhatsApp now
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="rounded-full border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${id}-title`}
      className="relative rounded-3xl bg-white p-6 shadow-xl sm:p-8 dark:bg-gray-800"
    >
      <h3
        id={`${id}-title`}
        className="mb-2 text-2xl font-bold text-gray-900 dark:text-white"
      >
        Request a Call Back
      </h3>
      <p className="mb-6 text-gray-600 dark:text-gray-300">
        Share your name and number, and our team will call you back shortly.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>
            Your name <span className="text-red-500">*</span>
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={60}
            value={values.name}
            onChange={handleChange}
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            className={fieldClass(errors.name)}
            placeholder="e.g. Priya Sharma"
          />
          {errors.name && (
            <p
              id={`${id}-name-error`}
              className="mt-1.5 text-sm text-red-600 dark:text-red-400"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-phone`} className={labelClass}>
            Mobile number <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span
              className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gray-500 dark:text-gray-400"
              aria-hidden="true"
            >
              +91
            </span>
            <input
              id={`${id}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              maxLength={16}
              value={values.phone}
              onChange={handleChange}
              aria-required="true"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
              className={`${fieldClass(errors.phone)} pl-13`}
              placeholder="98765 43210"
            />
          </div>
          {errors.phone && (
            <p
              id={`${id}-phone-error`}
              className="mt-1.5 text-sm text-red-600 dark:text-red-400"
            >
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-service`} className={labelClass}>
            Service needed
          </label>
          <select
            id={`${id}-service`}
            name="service"
            value={values.service}
            onChange={handleChange}
            className={fieldClass(false)}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-locality`} className={labelClass}>
            Your area
          </label>
          <input
            id={`${id}-locality`}
            name="locality"
            type="text"
            list={`${id}-areas`}
            autoComplete="address-level3"
            maxLength={80}
            value={values.locality}
            onChange={handleChange}
            className={fieldClass(false)}
            placeholder="e.g. Santacruz West"
          />
          <datalist id={`${id}-areas`}>
            {AREA_OPTIONS.map((area) => (
              <option key={area} value={area} />
            ))}
          </datalist>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className={labelClass}>
            Message
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={3}
            maxLength={500}
            value={values.message}
            onChange={handleChange}
            className={`${fieldClass(false)} resize-y`}
            placeholder="Timings, number of family members, any special needs…"
          />
        </div>
      </div>

      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      {status === "error" && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 outline-none dark:border-red-900/50 dark:bg-red-950/40"
        >
          <p className="font-semibold text-red-800 dark:text-red-300">
            Sorry, your enquiry could not be sent.
          </p>
          <p className="mt-1 text-sm text-red-700 dark:text-red-300/90">
            {serverMessage ? `${serverMessage} ` : ""}You can reach us directly
            instead:
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={telHref()}
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {config.contact.phone.primary}
            </a>
            <a
              href={detailsOnWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1ebe5b]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Send on WhatsApp
            </a>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-5 w-5" aria-hidden="true" />
            Request a Call Back
          </>
        )}
      </button>
      <ConsentNote
        action="sending it"
        className="mt-3 text-center text-xs text-gray-500 dark:text-gray-400"
      >
        We only use your details to respond to this enquiry.
      </ConsentNote>
    </form>
  );
}
