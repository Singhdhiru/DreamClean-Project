import { MapPin, Navigation } from "lucide-react";

import config from "../config/env.js";
import { mapDirectionsHref, mapEmbedSrc } from "../utils/contactLinks.js";

export default function LocationMap() {
  const { address } = config.contact;

  return (
    <div className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-xl dark:bg-gray-800">
      <div className="relative min-h-72 flex-1 bg-gray-100 dark:bg-gray-700">
        <iframe
          title={`${config.company.name} location on Google Maps`}
          src={mapEmbedSrc()}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <MapPin
            className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
            aria-hidden="true"
          />
          <address className="text-sm leading-relaxed text-gray-600 not-italic dark:text-gray-300">
            <span className="font-semibold text-gray-900 dark:text-white">
              {config.company.name}
            </span>
            <br />
            {address.line1}, {address.line2}
            <br />
            {address.city}, {address.state} {address.postalCode}
          </address>
        </div>
        <a
          href={mapDirectionsHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-blue-950"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          Get Directions
        </a>
      </div>
    </div>
  );
}
