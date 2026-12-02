/**
 * Shared hero spacing. Every page header uses these values so the first
 * headline sits just below the sticky navbar instead of being vertically
 * centred in a tall hero.
 *
 * The header is sticky (in flow), so no viewport-height sizing is needed:
 * the height is content-driven. Mobile padding keeps the eyebrow just under
 * the ~72px navbar; desktop keeps the same compact rhythm.
 */
export const HERO_SECTION_CLASSES =
  "relative overflow-hidden rounded-b-xl bg-green-main text-white";

export const HERO_CONTENT_CLASSES =
  "relative z-10 w-full pt-7 pb-7 sm:pt-9 sm:pb-9 lg:pt-11 lg:pb-10";

export const HERO_CONTENT_HOME_CLASSES =
  "relative z-10 w-full pt-8 pb-9 sm:pt-10 sm:pb-11 lg:pt-12 lg:pb-12";

export const HERO_TITLE_CLASSES =
  "mt-4 max-w-3xl text-balance font-serif text-[clamp(1.85rem,3.9vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.02em]";

export const HERO_TITLE_HOME_CLASSES =
  "mt-4 max-w-3xl text-balance font-serif text-[clamp(2.05rem,4.4vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.02em]";
