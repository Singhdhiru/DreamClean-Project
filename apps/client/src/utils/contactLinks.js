/**
 * Links for calling, WhatsApp and Google Maps, built from the contact
 * details in config/env.js so every button on the site stays in sync.
 */
import config from "../config/env.js";

// "+91 88791 84339" or "8879184339" -> "918879184339"
const toInternational = (phone) => {
  const digits = String(phone ?? "").replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
};

export const telHref = (phone = config.contact.phone.primary) =>
  `tel:+${toInternational(phone)}`;

export const DEFAULT_WHATSAPP_MESSAGE = `Hi ${config.company.name}, I would like to know more about your services.`;

export const whatsappHref = (
  message = DEFAULT_WHATSAPP_MESSAGE,
  phone = config.contact.whatsapp
) => {
  const base = `https://wa.me/${toInternational(phone)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const mapEmbedSrc = (query = config.contact.mapQuery) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

export const mapDirectionsHref = (query = config.contact.mapQuery) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
