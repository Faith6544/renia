import type { Language } from "@/data/dictionary";

export type GalleryWorkCategory = "home" | "pro";

export type GalleryWorkItem = {
  /** Main ("after") photo. Store the file under /public/images/gallery/. */
  src: string;
  alt: Record<Language, string>;
  title: Record<Language, string>;
  category: GalleryWorkCategory;
  /** Optional "before" photo, shown next to the main photo as a pair. */
  before?: string;
  beforeAlt?: Record<Language, string>;
};

/**
 * Real RENIA SERVICES work photos only.
 *
 * How to add a completed job:
 * 1. Save the photo(s) in /public/images/gallery/ (for example job-001.jpg).
 * 2. Add one entry below with a bilingual caption and the matching category.
 * 3. If a before photo exists, set `before` and `beforeAlt` to create a
 *    before/after pair in the grid.
 *
 * Never add stock or AI-generated images here: visitors must only see real
 * work carried out by RENIA SERVICES teams. The gallery shows a clear
 * "photos on their way" panel while this list is empty.
 */
export const GALLERY_WORK: GalleryWorkItem[] = [];
