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
  "min-h-[340px] sm:min-h-[400px] lg:min-h-[460px]";

export const HERO_SECTION_HOME_CLASSES =
  "min-h-[460px] sm:min-h-[540px] lg:min-h-[600px]";

export const HERO_CONTENT_CLASSES =
  "relative z-10 w-full pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-14";

export const HERO_CONTENT_HOME_CLASSES =
  "relative z-10 w-full pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-14";

// Legal pages keep their compact header: they have no photo or CTA and are
// not part of the rounded image-hero cards.
export const HERO_CONTENT_LEGAL_CLASSES =
  "relative z-10 w-full pt-20 pb-9 sm:pt-24 sm:pb-10 lg:pt-28 lg:pb-12";

export const HERO_TITLE_CLASSES =
  "mt-4 max-w-3xl text-balance font-serif text-[clamp(1.85rem,3.9vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.02em]";

export const HERO_TITLE_HOME_CLASSES =
  "mt-4 max-w-3xl text-balance font-serif text-[clamp(2.05rem,4.4vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.02em]";
