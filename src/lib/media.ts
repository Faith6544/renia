export type MediaKind = "image" | "video";

export type MediaItem = {
  name: string;
  path: string;
  url: string;
  kind: MediaKind;
  createdAt: string | null;
  size: number | null;
  mimeType: string | null;
};

const IMAGE_EXTENSION = /\.(jpe?g|png|webp|avif|gif)$/i;
const VIDEO_EXTENSION = /\.(mp4|webm|mov|m4v|ogv)$/i;

export function getMediaKind(
  name: string,
  mimeType?: string | null,
): MediaKind | null {
  if (mimeType?.startsWith("video/") || VIDEO_EXTENSION.test(name)) {
    return "video";
  }

  if (mimeType?.startsWith("image/") || IMAGE_EXTENSION.test(name)) {
    return "image";
  }

  return null;
}

/**
 * Legacy list of bundled site images. It is not the gallery source: completed
 * work photos must come from `src/lib/galleryWork.ts`, never from this list.
 */
export const FALLBACK_MEDIA: MediaItem[] = [
  { name: "hero-home", path: "/images/hero-home.jpg", url: "/images/hero-home.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "hero-pro", path: "/images/hero-pro.webp", url: "/images/hero-pro.webp", kind: "image", createdAt: null, size: null, mimeType: "image/png" },
  { name: "home-card", path: "/images/home-card.webp", url: "/images/home-card.webp", kind: "image", createdAt: null, size: null, mimeType: "image/png" },
  { name: "pro-card", path: "/images/pro-card.jpg", url: "/images/pro-card.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "include-kitchen", path: "/images/include-kitchen.webp", url: "/images/include-kitchen.webp", kind: "image", createdAt: null, size: null, mimeType: "image/png" },
  { name: "include-bathroom", path: "/images/include-bathroom.jpg", url: "/images/include-bathroom.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "include-living", path: "/images/include-living.webp", url: "/images/include-living.webp", kind: "image", createdAt: null, size: null, mimeType: "image/png" },
  { name: "include-bedroom", path: "/images/include-bedroom.webp", url: "/images/include-bedroom.webp", kind: "image", createdAt: null, size: null, mimeType: "image/png" },
  { name: "include-floors", path: "/images/include-floors.jpg", url: "/images/include-floors.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "include-ironing", path: "/images/include-ironing.webp", url: "/images/include-ironing.webp", kind: "image", createdAt: null, size: null, mimeType: "image/png" },
  { name: "deep-clean", path: "/images/deep-clean.jpg", url: "/images/deep-clean.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "bin", path: "/images/bin.jpg", url: "/images/bin.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "pro-offices", path: "/images/pro-offices.webp", url: "/images/pro-offices.webp", kind: "image", createdAt: null, size: null, mimeType: "image/png" },
  { name: "pro-practices", path: "/images/pro-practices.webp", url: "/images/pro-practices.webp", kind: "image", createdAt: null, size: null, mimeType: "image/png" },
  { name: "pro-shops", path: "/images/pro-shops.jpg", url: "/images/pro-shops.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "pro-property-managers", path: "/images/pro-property-managers.webp", url: "/images/pro-property-managers.webp", kind: "image", createdAt: null, size: null, mimeType: "image/png" },
  { name: "pro-airbnb", path: "/images/pro-airbnb.jpg", url: "/images/pro-airbnb.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "pro-tailor-made", path: "/images/pro-tailor-made.jpg", url: "/images/pro-tailor-made.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "method-1-assessment", path: "/images/method-1-assessment.jpg", url: "/images/method-1-assessment.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "method-2-proposal", path: "/images/method-2-proposal.jpg", url: "/images/method-2-proposal.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "method-3-service", path: "/images/method-3-service.jpg", url: "/images/method-3-service.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "method-4-followup", path: "/images/method-4-followup.jpg", url: "/images/method-4-followup.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "airbnb-hero", path: "/images/airbnb-hero.jpg", url: "/images/airbnb-hero.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "airbnb-host-spotless", path: "/images/airbnb-host-spotless.jpg", url: "/images/airbnb-host-spotless.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "airbnb-host-timeslots", path: "/images/airbnb-host-timeslots.jpg", url: "/images/airbnb-host-timeslots.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "airbnb-host-team", path: "/images/airbnb-host-team.jpg", url: "/images/airbnb-host-team.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "why-team", path: "/images/why-team.jpg", url: "/images/why-team.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "how-1-request", path: "/images/how-1-request.jpg", url: "/images/how-1-request.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "how-2-proposal", path: "/images/how-2-proposal.jpg", url: "/images/how-2-proposal.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "how-3-confirm", path: "/images/how-3-confirm.jpg", url: "/images/how-3-confirm.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "how-4-enjoy", path: "/images/how-4-enjoy.jpg", url: "/images/how-4-enjoy.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "about-hero", path: "/images/about-hero.jpg", url: "/images/about-hero.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "about-mission", path: "/images/about-mission.jpg", url: "/images/about-mission.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "about-vision", path: "/images/about-vision.jpg", url: "/images/about-vision.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "about-story", path: "/images/about-story.jpg", url: "/images/about-story.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "contact-hero", path: "/images/contact-hero.jpg", url: "/images/contact-hero.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
  { name: "contact-whatsapp", path: "/images/contact-whatsapp.jpg", url: "/images/contact-whatsapp.jpg", kind: "image", createdAt: null, size: null, mimeType: "image/jpeg" },
];
