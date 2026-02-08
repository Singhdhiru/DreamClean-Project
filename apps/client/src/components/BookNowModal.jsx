import { useEffect, useMemo, useRef, useState } from "react";

import config from "../config/env.js";
import { LOCALITIES } from "../config/location.js";

// Get data from environment configuration
const SERVICES = config.services.availableServices;
const TIMINGS = config.services.timings;

// Salary options based on timing from environment
const SALARY_OPTIONS = config.pricing;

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
    setSelectedServices((prev) => {
      const newServices = prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service];

      // Clear error when at least one service is selected
      if (newServices.length > 0 && errors.services) {
        setErrors({ ...errors, services: "" });
      }

      return newServices;
    });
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
        className="animate-in fade-in zoom-in-95 relative mx-auto my-8 flex max-h-[95vh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-2xl duration-200 sm:my-auto sm:max-h-[90vh] sm:max-w-lg dark:bg-gray-900"
      >
        {/* Header */}
        <div className="flex flex-shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 py-3 sm:px-5 sm:py-4 dark:border-gray-800 dark:bg-gray-900">
          <h3 className="text-base font-semibold text-gray-900 sm:text-lg dark:text-white">
            Book Now
          </h3>
          <button
            onClick={handleClose}
            className="touch-manipulation rounded-full p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Steps indicator */}
        <div className="flex flex-shrink-0 items-center justify-between bg-gray-50 px-4 py-2 text-xs sm:px-5 sm:py-3 sm:text-sm dark:bg-gray-800">
          <div
            className={`flex-1 text-center ${step === 1 ? "font-bold text-blue-600" : "text-gray-500"}`}
          >
            Service
          </div>
          <div className="mx-1 h-[2px] w-6 bg-gray-200 sm:mx-2 sm:w-8 dark:bg-gray-700" />
          <div
            className={`flex-1 text-center ${step === 2 ? "font-bold text-blue-600" : "text-gray-500"}`}
          >
            Details
          </div>
          <div className="mx-1 h-[2px] w-6 bg-gray-200 sm:mx-2 sm:w-8 dark:bg-gray-700" />
          <div
            className={`flex-1 text-center ${step === 3 ? "font-bold text-blue-600" : "text-gray-500"}`}
          >
            Timing & Salary
          </div>
        </div>

        {/* Body - Scrollable */}
        <div className="min-h-0 flex-1 overflow-y-auto bg-white px-4 py-4 sm:px-5 sm:py-5 dark:bg-gray-900">
          {step === 1 && (
            <div>
              <h4 className="mb-3 text-sm font-semibold text-gray-800 sm:text-base dark:text-gray-100">
                Select services (you can choose multiple)
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {SERVICES.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleServiceToggle(s)}
                    className={`relative min-h-[52px] touch-manipulation rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all ${
                      selectedServices.includes(s)
                        ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/30"
                        : "border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{s}</span>
                      {selectedServices.includes(s) && (
                        <svg
                          className="h-5 w-5 text-blue-600"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </div>
                  </button>
                ))}
              </div>
              {selectedServices.length > 0 && (
                <div className="mt-3 rounded-lg bg-blue-50 p-3 dark:bg-blue-900/20">
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Selected {selectedServices.length} service
                    {selectedServices.length > 1 ? "s" : ""}:{" "}
                    {selectedServices.join(", ")}
                  </p>
                </div>
              )}
              {errors.services && (
                <p className="mt-3 text-sm text-red-600">{errors.services}</p>
              )}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={nextFromService}
                  className="min-h-[44px] touch-manipulation rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3 sm:space-y-4">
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
            <div className="space-y-3 sm:space-y-4">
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
