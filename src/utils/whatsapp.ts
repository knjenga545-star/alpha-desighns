import { CONTACT } from "../data";

/**
 * One place that knows how to reach us on WhatsApp.
 * Accepts a local Kenyan number (0739813474), a 9-digit national number
 * or an international one, and always returns E.164 digits: 254739813474.
 */
export const WA_NUMBER: string = (() => {
  const digits = (CONTACT.whatsapp || CONTACT.phoneDisplay).replace(/\D/g, "");
  if (digits.startsWith("0")) return `254${digits.slice(1)}`;
  if (digits.length === 9) return `254${digits}`;
  if (digits.startsWith("254")) return digits;
  if (digits.length === 10 && digits.startsWith("1")) return digits; // non-KE fallback
  return digits;
})();

const encode = (m?: string) => (m ? encodeURIComponent(m) : "");

/** Official WhatsApp short link — opens the app on mobile, WhatsApp Web on desktop. */
export const waHref = (message?: string) =>
  message
    ? `https://wa.me/${WA_NUMBER}?text=${encode(message)}`
    : `https://wa.me/${WA_NUMBER}`;

/** WhatsApp's send endpoint — used as the recovery link if the short link is blocked. */
export const waApiHref = (message?: string) =>
  message
    ? `https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encode(message)}`
    : `https://api.whatsapp.com/send?phone=${WA_NUMBER}`;

/** Native app deep link, for devices that have WhatsApp installed. */
export const waAppHref = (message?: string) =>
  message
    ? `whatsapp://send?phone=${WA_NUMBER}&text=${encode(message)}`
    : `whatsapp://send?phone=${WA_NUMBER}`;

export const DEFAULT_WA_MESSAGE =
  "Hi WD, I'd like to talk about a website for my business.";
