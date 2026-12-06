export const CONTACT_EMAIL = "contact@reniaservices.fr";
export const CONTACT_PHONE = "+33614383656";
export const CONTACT_PHONE_DISPLAY = "+336 14 38 36 56";
export const WHATSAPP_NUMBER = "33614383656";
export const WEBSITE_URL = "https://reniaservices.fr";
export const WEBSITE_DISPLAY = "reniaservices.fr";
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps";

// Renia Home hero SAP badge (set false to hide if status is not confirmed).
export const SHOW_SAP_BADGE = true;

export function buildWhatsAppUrl(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;

  if (!message?.trim()) {
    return base;
  }

  return `${base}?text=${encodeURIComponent(message.trim())}`;
}
