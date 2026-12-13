import { site } from "./site";

type DataLayerWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

/** Build a wa.me link with a pre-filled message. */
export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const defaultMessage =
  "Hi Crest Academy! I found you on your website and would like to know more about your classes.";

export function programMessage(program: string, classes: string) {
  return `Hi Crest Academy! I'm interested in the *${program}* programme (${classes}). Please share batch timings, fees and a free demo class slot.`;
}

/**
 * Fire a lead event to whatever analytics is installed (GA4 / GTM / Meta Pixel).
 * Safe to call when none are installed.
 */
export function trackLead(source: string, extra: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  const payload = { event: "whatsapp_lead", lead_source: source, ...extra };
  w.dataLayer?.push(payload);
  w.gtag?.("event", "generate_lead", { lead_source: source, ...extra });
  w.fbq?.("track", "Lead", { content_name: source });
}

export function telLink(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
