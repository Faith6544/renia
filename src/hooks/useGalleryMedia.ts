import { GALLERY_WORK } from "@/lib/galleryWork";
import type { MediaItem } from "@/lib/media";

/**
 * Gallery media now comes from the real-work manifest in
 * `src/lib/galleryWork.ts`. The site never falls back to stock photos for
 * completed jobs, so this hook only returns the photos RENIA has supplied.
 */
export function useGalleryMedia(limit = 24) {
  const works = limit > 0 ? GALLERY_WORK.slice(0, limit) : GALLERY_WORK;
  const media: MediaItem[] = works.map((work) => ({
    name: work.src,
    path: work.src,
    url: work.src,
    kind: work.kind === "video" ? "video" : "image",
    createdAt: null,
    size: null,
    mimeType: work.kind === "video" ? "video/mp4" : null,
  }));

  return { media, loading: false, error: null };
}
