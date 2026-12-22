import { Phone } from "lucide-react";

import config from "../config/env.js";
import { telHref, whatsappHref } from "../utils/contactLinks.js";
import WhatsAppIcon from "./icons/WhatsAppIcon";

const labelClass =
  "pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 rounded-lg bg-gray-900 px-3 py-1.5 text-sm font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 pointer-coarse:hidden";

// Always-visible WhatsApp and Call buttons, shown on every page of the site.
export default function FloatingContactButtons() {
  return (
    <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6">
      <a
        href={telHref()}
        aria-label={`Call us on ${config.contact.phone.primary}`}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 transition-transform duration-200 hover:scale-105 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-95"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        <span className={labelClass}>Call {config.contact.phone.primary}</span>
      </a>

      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-600/30 transition-transform duration-200 hover:scale-105 hover:bg-[#1ebe5b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 active:scale-95"
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className={labelClass}>Chat on WhatsApp</span>
      </a>
    </div>
  );
}
