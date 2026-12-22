import { useEffect, useMemo, useRef, useState } from "react";

import {
  ArrowRight,
  Baby,
  CarFront,
  Check,
  ChefHat,
  Clock,
  HandHeart,
  HeartHandshake,
  House,
  Sparkles,
  X,
} from "lucide-react";

import config from "../config/env.js";
import { LOCALITIES } from "../config/location.js";
import { cn } from "../lib/utils.js";
import ConsentNote from "./legal/ConsentNote";

// Get data from environment configuration
const SERVICES = config.services.availableServices;
const TIMINGS = config.services.timings;

// Salary options based on timing from environment
const SALARY_OPTIONS = config.pricing;

const STEPS = ["Service", "Details", "Timing & Salary"];

// Delay before a picked service moves on to Details, so the selection is seen.
const AUTO_ADVANCE_MS = 450;

// Services come from config, so match icons by name with a safe fallback.
function serviceIcon(name) {
  const n = name.toLowerCase();
  if (n.includes("part")) return Clock;
  if (n.includes("japa")) return HandHeart;
  if (n.includes("maid")) return House;
  if (n.includes("cook")) return ChefHat;
  if (n.includes("baby") || n.includes("nanny")) return Baby;
  if (n.includes("elder") || n.includes("patient")) return HeartHandshake;
  if (n.includes("driver")) return CarFront;
  return Sparkles;
}

export default function BookNowModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState([]);
  const [details, setDetails] = useState({
    name: "",
    phone: "",
    email: "",
    city: config.company.location,
    locality: "",
  });
  const [selection, setSelection] = useState({ timing: "", minSalary: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localitySearch, setLocalitySearch] = useState("");
  const [showLocalityDropdown, setShowLocalityDropdown] = useState(false);
  const localityDropdownRef = useRef(null);
  const modalRef = useRef(null);
  const advanceTimer = useRef(null);
  const [isAdvancing, setIsAdvancing] = useState(false);

  const cancelAutoAdvance = () => {
    clearTimeout(advanceTimer.current);
    setIsAdvancing(false);
  };

  // Never let a pending auto-advance fire after the modal is gone.
  useEffect(() => () => clearTimeout(advanceTimer.current), []);

  const canClose = useMemo(() => true, []);

  // Scroll to top when modal opens
  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.scrollTop = 0;
    }
  }, [isOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        localityDropdownRef.current &&
        !localityDropdownRef.current.contains(event.target)
      ) {
        setShowLocalityDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Filter localities based on search
  const filteredLocalities = useMemo(() => {
    if (!localitySearch.trim()) {
      return LOCALITIES;
    }
    return LOCALITIES.filter((locality) =>
      locality.toLowerCase().includes(localitySearch.toLowerCase())
    );
  }, [localitySearch]);

  const resetAll = () => {
    cancelAutoAdvance();
    setStep(1);
    setSelectedServices([]);
    setDetails({
      name: "",
      phone: "",
      email: "",
      city: config.company.location,
      locality: "",
    });
    setSelection({ timing: "", minSalary: "" });
    setErrors({});
    setLocalitySearch("");
    setShowLocalityDropdown(false);
  };

  const handleServiceToggle = (service) => {
    const isSelected = selectedServices.includes(service);
    const newServices = isSelected
      ? selectedServices.filter((s) => s !== service)
      : [...selectedServices, service];
    setSelectedServices(newServices);

    // Clear error when at least one service is selected
    if (newServices.length > 0 && errors.services) {
      setErrors({ ...errors, services: "" });
    }

    // Picking a service moves straight on to Details; un-picking stays here.
    cancelAutoAdvance();
    if (!isSelected) {
      setIsAdvancing(true);
      advanceTimer.current = setTimeout(() => {
        setIsAdvancing(false);
        setErrors({});
        setStep(2);
      }, AUTO_ADVANCE_MS);
    }
  };

  const handleLocalitySelect = (locality) => {
    setDetails({ ...details, locality });
    setLocalitySearch(locality);
    setShowLocalityDropdown(false);
    if (errors.locality) {
      setErrors({ ...errors, locality: "" });
    }
  };

  const handleClose = () => {
    if (canClose) {
      resetAll();
      onClose?.();
    }
  };

  const nextFromService = () => {
    if (!selectedServices || selectedServices.length === 0) {
      setErrors({ services: "Please select at least one service" });
      return;
    }
    setErrors({});
    setStep(2);
  };

  const nextFromDetails = () => {
    const nextErrors = {};
    if (!details.name.trim()) nextErrors.name = "Name is required";
    if (!/^\d{10}$/.test(details.phone))
      nextErrors.phone = "Valid 10-digit phone required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email))
      nextErrors.email = "Valid email required";
    if (details.city !== config.company.location)
      nextErrors.city = `Only ${config.company.location} is available right now`;
    if (!details.locality) nextErrors.locality = "Select a locality";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStep(3);
  };

  const submitSelection = async () => {
    const nextErrors = {};
    if (!selection.timing) nextErrors.timing = "Select a timing";
    if (!selection.minSalary || Number(selection.minSalary) <= 0)
      nextErrors.minSalary = "Enter minimum salary";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      const bookingData = {
        services: selectedServices,
        customerDetails: {
          name: details.name,
          phone: details.phone,
          email: details.email,
          city: details.city,
          locality: details.locality,
        },
        preferences: {
          timing: selection.timing,
          minSalary: Number(selection.minSalary),
        },
      };

      const response = await fetch(`${config.api.baseUrl}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors({ submit: data.message || "Booking failed" });
        return;
      }

      // Success
      alert(
        "Booking request submitted successfully! Our team will contact you soon."
      );
      handleClose();
    } catch (error) {
      console.error("Booking error:", error);
      setErrors({ submit: "Network error. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto p-3 sm:flex sm:items-center sm:justify-center sm:p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-now-title"
        className="animate-in fade-in zoom-in-95 relative mx-auto my-8 flex max-h-[95vh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-2xl duration-200 sm:my-auto sm:max-h-[90vh] sm:max-w-lg dark:bg-gray-900"
      >
        {/* Header */}
        <div className="flex flex-shrink-0 items-start justify-between gap-4 bg-white px-5 pt-5 pb-4 sm:px-6 dark:bg-gray-900">
          <div>
            <h3
              id="book-now-title"
              className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl dark:text-white"
            >
              Book Now
            </h3>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-gray-400">
              Step {step} of {STEPS.length} · {STEPS[step - 1]}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="-mt-1 -mr-2 touch-manipulation rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Steps indicator */}
        <ol className="flex flex-shrink-0 items-center gap-2 border-b border-slate-100 bg-white px-5 pb-4 sm:px-6 dark:border-white/10 dark:bg-gray-900">
          {STEPS.map((label, i) => {
            const n = i + 1;
            const isDone = step > n;
            const isCurrent = step === n;
            return (
              <li
                key={label}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "flex items-center gap-2",
                  i < STEPS.length - 1 && "flex-1"
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-300",
                    isDone && "bg-blue-600 text-white",
                    isCurrent &&
                      "bg-blue-600 text-white ring-4 ring-blue-100 dark:ring-blue-500/25",
                    !isDone &&
                      !isCurrent &&
                      "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-gray-400"
                  )}
                >
                  {isDone ? (
                    <Check
                      className="h-3.5 w-3.5"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  ) : (
                    n
                  )}
                </span>
                <span
                  className={cn(
                    "text-sm font-medium whitespace-nowrap",
                    isCurrent
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-500 max-sm:sr-only dark:text-gray-400"
                  )}
                >
                  {label}
                </span>
                {i < STEPS.length - 1 && (
                  <span
                    className={cn(
                      "h-0.5 min-w-4 flex-1 rounded-full transition-colors duration-300",
                      isDone ? "bg-blue-600" : "bg-slate-200 dark:bg-white/10"
                    )}
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>

        {/* Body - Scrollable */}
        <div className="min-h-0 flex-1 overflow-y-auto bg-white px-4 py-4 sm:px-5 sm:py-5 dark:bg-gray-900">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-left-2 duration-300 motion-reduce:animate-none">
              <h4 className="text-base font-semibold text-slate-900 sm:text-lg dark:text-white">
                Which service do you need?
              </h4>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
                Tap a service to continue. You can add more later.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
                {SERVICES.map((s, i) => {
                  const Icon = serviceIcon(s);
                  const isSelected = selectedServices.includes(s);
                  const isLastOdd =
                    SERVICES.length % 2 === 1 && i === SERVICES.length - 1;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleServiceToggle(s)}
                      aria-pressed={isSelected}
                      className={cn(
                        "group relative flex min-h-[64px] touch-manipulation items-center gap-3 rounded-xl px-3 py-3 text-left ring-1 transition duration-200 ease-out motion-reduce:transition-none sm:px-4",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
                        isSelected
                          ? "bg-blue-50 ring-2 ring-blue-600 dark:bg-blue-500/15 dark:ring-blue-400"
                          : "bg-white ring-slate-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgb(37_99_235/0.5)] hover:ring-blue-300 dark:bg-gray-800 dark:ring-white/10 dark:hover:ring-blue-400/50",
                        isLastOdd && "col-span-2"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-200",
                          isSelected
                            ? "bg-blue-600 text-white"
                            : "bg-blue-50 text-blue-600 group-hover:bg-blue-100 dark:bg-blue-500/15 dark:text-blue-300"
                        )}
                      >
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </span>
                      <span
                        className={cn(
                          "min-w-0 text-sm leading-snug font-semibold",
                          isSelected
                            ? "text-blue-800 dark:text-blue-100"
                            : "text-slate-800 dark:text-gray-100"
                        )}
                      >
                        {s}
                      </span>
                      {isSelected && (
                        <span className="animate-in zoom-in-50 absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white ring-2 ring-white duration-200 dark:ring-gray-900">
                          <Check
                            className="h-3 w-3"
                            strokeWidth={3}
                            aria-hidden="true"
                          />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {errors.services && (
                <p className="mt-3 text-sm text-red-600">{errors.services}</p>
              )}
              {selectedServices.length > 0 && !isAdvancing && (
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                  <p className="text-sm text-slate-600 dark:text-gray-300">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {selectedServices.length}
                    </span>{" "}
                    selected
                  </p>
                  <button
                    type="button"
                    onClick={nextFromService}
                    className="inline-flex min-h-[44px] touch-manipulation items-center gap-1.5 rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-2 space-y-3 duration-300 motion-reduce:animate-none sm:space-y-4">
              <div className="flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 ring-1 ring-slate-200/70 dark:bg-white/5 dark:ring-white/10">
                <span className="text-xs font-medium text-slate-500 dark:text-gray-400">
                  {selectedServices.length > 1 ? "Services:" : "Service:"}
                </span>
                {selectedServices.map((service) => (
                  <span
                    key={service}
                    className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-blue-200 dark:ring-blue-400/30"
                  >
                    {service}
                  </span>
                ))}
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="ml-auto rounded text-xs font-semibold text-blue-700 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-300 dark:hover:text-blue-200"
                >
                  Change
                </button>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Full Name
                </label>
                <input
                  type="text"
                  value={details.name}
                  onChange={(e) =>
                    setDetails({ ...details, name: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-base focus:border-transparent focus:ring-2 focus:ring-blue-500 sm:px-4 dark:border-gray-700 dark:bg-gray-800"
                  placeholder="Enter your full name"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Phone Number
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={details.phone}
                  onChange={(e) =>
                    setDetails({
                      ...details,
                      phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                    })
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-base focus:border-transparent focus:ring-2 focus:ring-blue-500 sm:px-4 dark:border-gray-700 dark:bg-gray-800"
                  placeholder="10-digit phone number"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Email</label>
                <input
                  type="email"
                  value={details.email}
                  onChange={(e) =>
                    setDetails({ ...details, email: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-base focus:border-transparent focus:ring-2 focus:ring-blue-500 sm:px-4 dark:border-gray-700 dark:bg-gray-800"
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3">
                <div>
                  <label className="mb-2 block text-sm font-medium">City</label>
                  <select
                    value={details.city}
                    onChange={(e) =>
                      setDetails({
                        ...details,
                        city: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-base focus:border-transparent focus:ring-2 focus:ring-blue-500 sm:px-4 dark:border-gray-700 dark:bg-gray-800"
                  >
                    <option value={config.company.location}>
                      {config.company.location}
                    </option>
                  </select>
                  {errors.city && (
                    <p className="mt-1 text-sm text-red-600">{errors.city}</p>
                  )}
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Locality
                  </label>
                  <div className="relative" ref={localityDropdownRef}>
                    <input
                      type="text"
                      value={localitySearch}
                      onChange={(e) => {
                        setLocalitySearch(e.target.value);
                        setShowLocalityDropdown(true);
                        if (e.target.value.trim() === "") {
                          setDetails({ ...details, locality: "" });
                        }
                      }}
                      onFocus={() => setShowLocalityDropdown(true)}
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-base focus:border-transparent focus:ring-2 focus:ring-blue-500 sm:px-4 dark:border-gray-700 dark:bg-gray-800"
                      placeholder="Search locality or pincode..."
                    />
                    {showLocalityDropdown && filteredLocalities.length > 0 && (
                      <div className="absolute z-50 mt-1 max-h-40 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg sm:max-h-48 dark:border-gray-700 dark:bg-gray-800">
                        {filteredLocalities.slice(0, 50).map((locality) => (
                          <button
                            key={locality}
                            type="button"
                            onClick={() => handleLocalitySelect(locality)}
                            className="w-full touch-manipulation px-3 py-2.5 text-left text-sm hover:bg-gray-50 focus:bg-gray-50 focus:outline-none sm:px-4 dark:hover:bg-gray-700 dark:focus:bg-gray-700"
                          >
                            {locality}
                          </button>
                        ))}
                        {filteredLocalities.length > 50 && (
                          <div className="border-t border-gray-200 px-3 py-2 text-xs text-gray-500 sm:px-4 dark:border-gray-700">
                            Showing first 50 results. Continue typing to narrow
                            down.
                          </div>
                        )}
                      </div>
                    )}
                    {showLocalityDropdown &&
                      filteredLocalities.length === 0 &&
                      localitySearch.trim() && (
                        <div className="absolute z-50 mt-1 w-full rounded-lg border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
                          <div className="px-3 py-3 text-sm text-gray-500 sm:px-4">
                            No localities found matching "{localitySearch}"
                          </div>
                        </div>
                      )}
                  </div>
                  {errors.locality && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.locality}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">
                    We serve {LOCALITIES.length} locations across Mumbai
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-3 sm:mt-5 sm:flex-row sm:gap-0">
                <button
                  onClick={() => setStep(1)}
                  className="order-2 min-h-[44px] touch-manipulation rounded-lg border border-gray-200 px-4 py-2.5 sm:order-1 dark:border-gray-700"
                >
                  Back
                </button>
                <button
                  onClick={nextFromDetails}
                  className="order-1 min-h-[44px] touch-manipulation rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700 sm:order-2 sm:px-5"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-2 space-y-3 duration-300 motion-reduce:animate-none sm:space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Select timing
                </label>
                <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
                  {TIMINGS.map((t) => (
                    <button
                      key={t}
                      onClick={() =>
                        setSelection({
                          ...selection,
                          timing: t,
                          minSalary: "",
                        })
                      }
                      className={`min-h-[44px] touch-manipulation rounded-xl border px-3 py-2.5 text-sm font-medium transition-all sm:px-4 ${
                        selection.timing === t
                          ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/30"
                          : "border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600"
                      }`}
                    >
                      {t} hours
                    </button>
                  ))}
                </div>
                {errors.timing && (
                  <p className="mt-2 text-sm text-red-600">{errors.timing}</p>
                )}
              </div>

              {selection.timing && (
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Select salary range (₹/month)
                  </label>
                  <select
                    value={selection.minSalary}
                    onChange={(e) =>
                      setSelection({
                        ...selection,
                        minSalary: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-base focus:border-transparent focus:ring-2 focus:ring-blue-500 sm:px-4 dark:border-gray-700 dark:bg-gray-800"
                  >
                    <option value="">Select salary range</option>
                    {SALARY_OPTIONS[selection.timing]?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.minSalary && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.minSalary}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">
                    Salary ranges for {selection.timing} hours of work
                  </p>
                </div>
              )}

              {errors.submit && (
                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-800 dark:bg-red-900/20">
                  <p className="text-sm text-red-600 dark:text-red-400">
                    {errors.submit}
                  </p>
                </div>
              )}
              <ConsentNote className="mt-4 text-xs text-gray-500 dark:text-gray-400" />
              <div className="mt-4 flex flex-col justify-between gap-3 sm:mt-5 sm:flex-row sm:gap-0">
                <button
                  onClick={() => setStep(2)}
                  className="order-2 min-h-[44px] touch-manipulation rounded-lg border border-gray-200 px-4 py-2.5 sm:order-1 dark:border-gray-700"
                >
                  Back
                </button>
                <button
                  onClick={submitSelection}
                  disabled={isSubmitting}
                  className="order-1 min-h-[44px] touch-manipulation rounded-lg bg-emerald-600 px-4 py-2.5 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50 sm:order-2 sm:px-5"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
