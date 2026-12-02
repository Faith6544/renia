import { FALLBACK_MEDIA } from "@/lib/media";

export function useGalleryMedia(limit = 24) {
  // Supabase is not configured, so the bundled fallback is the source of
  // truth. Nothing is fetched, so the hook has no loading state to update.
  const media = limit > 0 ? FALLBACK_MEDIA.slice(0, limit) : FALLBACK_MEDIA;

  return { media, loading: false, error: null };
}
