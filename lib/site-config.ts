// Public, build-time settings. The site is a static export, so every value
// here is read at build time and ends up in the browser bundle: put only
// public values here (no secrets).

export const CONTACT_EMAIL = "miansofficial@gmail.com";

// Web3Forms access key (https://web3forms.com). It is designed to be public.
// When missing, the contact form falls back to opening the visitor's email app.
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

// Calendly / Cal.com link for a free scoping call. The "Book a call" button
// is hidden while this is empty.
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL ?? "";

// WhatsApp number in international format, digits only.
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "8801761867763";

// Google Analytics 4 measurement ID (G-XXXXXXX). Analytics is off while empty.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", name, params);
}
