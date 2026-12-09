/**
 * Shared hero spacing. Every page header uses these values so the first
 * headline sits just below the sticky navbar instead of being vertically
 * centred in a tall hero.
 *
 * Heights are minimums: the content can still grow on very small screens,
 * but it is never clipped on larger ones. The legal page reuses the base
 * section without the taller inner/home minimums.
 */
export const HERO_SECTION_CLASSES =
  "relative overflow-hidden rounded-b-2xl bg-green-main text-white";

export const HERO_SECTION_INNER_CLASSES =
  "min-h-[360px] sm:min-h-[424px] lg:min-h-[492px]";

// Home hero: keeps its original balanced height; cropping shows the sofas.
export const HERO_SECTION_HOME_CLASSES =
  "min-h-[424px] sm:min-h-[488px] lg:min-h-[546px]";

export const HERO_CONTENT_CLASSES =
  "relative z-10 w-full pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-14";

// One step less padding than inner, to match the shorter home hero.
// On mobile the top padding grows so the copy sits lower. At 360px+ the
// bottom padding is irrelevant (the section keeps its fixed height); at 320px
// the top padding is trimmed slightly so the CTA never crowds the bottom edge.
export const HERO_CONTENT_HOME_CLASSES =
  "relative z-10 w-full pt-[5.5rem] pb-6 min-[360px]:pt-24 min-[360px]:pb-10 sm:pt-24 sm:pb-10 lg:pt-28 lg:pb-12";

// Legal pages keep their compact header: they have no photo or CTA and are
// not part of the rounded image-hero cards.
export const HERO_CONTENT_LEGAL_CLASSES =
  "relative z-10 w-full pt-20 pb-9 sm:pt-24 sm:pb-10 lg:pt-28 lg:pb-12";

export const HERO_TITLE_CLASSES =
  "mt-4 max-w-3xl text-balance font-heading text-[length:var(--text-h1)] font-bold leading-[1.15] tracking-[-0.02em]";

export const HERO_TITLE_HOME_CLASSES =
  "mt-4 max-w-3xl text-balance font-heading text-[length:var(--text-h1)] font-bold leading-[1.15] tracking-[-0.02em]";
