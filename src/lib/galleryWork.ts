import type { Language } from "@/data/dictionary";

export type GalleryWorkCategory = "home" | "pro";
export type GalleryWorkMediaKind = "image" | "video";

export type GalleryWorkItem = {
  /**
   * Media type. Defaults to "image" when omitted so existing photo entries
   * keep working unchanged.
   */
  kind?: GalleryWorkMediaKind;
  /**
   * Main ("after") photo, or the video file.
   * Photos: /public/images/gallery/
   * Videos: /public/videos/
   */
  src: string;
  alt: Record<Language, string>;
  title: Record<Language, string>;
  category: GalleryWorkCategory;
  /** Still frame shown before a video starts playing. /public/images/gallery/. */
  poster?: string;
  /** Optional "before" photo, shown next to the main photo as a pair. */
  before?: string;
  beforeAlt?: Record<Language, string>;
};

/**
 * Real RENIA SERVICES work media only.
 *
 * How to add a completed job:
 * 1. Photos: save the file in /public/images/gallery/ (for example job-001.jpg).
 *    Videos: save the file in /public/videos/ (for example job-001.mp4) and add
 *    a poster frame in /public/images/gallery/ if you have one.
 * 2. Add one entry below with a bilingual title, alt text and the matching
 *    category ("home" for RENIA HOME, "pro" for RENIA PRO).
 * 3. Set `kind: "video"` for clips. The grid and lightbox then render a video
 *    player with native controls, including on mobile.
 * 4. If a before photo exists, set `before` and `beforeAlt` to create a
 *    before/after pair in the grid.
 *
 * Never add stock or AI-generated images here: visitors must only see real
 * work carried out by RENIA SERVICES teams. The gallery shows a clear
 * "photos on their way" panel while this list is empty.
 */
export const GALLERY_WORK: GalleryWorkItem[] = [];
